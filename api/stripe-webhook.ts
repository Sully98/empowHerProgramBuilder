import { createClient } from '@supabase/supabase-js';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import Stripe from 'stripe';

// Stripe signs the raw request body, so Vercel's JSON body parsing must be off.
export const config = { api: { bodyParser: false } };

async function readRawBody(req: VercelRequest): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  return Buffer.concat(chunks);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!stripeKey || !webhookSecret || !supabaseUrl || !serviceKey) {
    console.error('Missing STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
    res.status(500).json({ error: 'Webhook is not configured' });
    return;
  }

  const stripe = new Stripe(stripeKey);
  const signature = req.headers['stripe-signature'];
  if (typeof signature !== 'string') {
    res.status(400).json({ error: 'Missing signature' });
    return;
  }

  let event: Stripe.Event;
  try {
    const raw = await readRawBody(req);
    event = stripe.webhooks.constructEvent(raw, signature, webhookSecret);
  } catch (err) {
    console.error('Stripe signature verification failed:', err);
    res.status(400).json({ error: 'Invalid signature' });
    return;
  }

  // checkout.session.completed fires immediately for cards; for delayed payment methods
  // payment_status is still 'unpaid' until async_payment_succeeded arrives.
  if (
    event.type === 'checkout.session.completed' ||
    event.type === 'checkout.session.async_payment_succeeded'
  ) {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.client_reference_id;

    if (session.payment_status === 'paid' && userId) {
      const supabase = createClient(supabaseUrl, serviceKey);
      const { error } = await supabase
        .from('profiles')
        .update({
          has_access: true,
          access_source: 'stripe',
          access_granted_at: new Date().toISOString(),
          stripe_customer_id: typeof session.customer === 'string' ? session.customer : null,
        })
        .eq('id', userId);

      if (error) {
        console.error('Failed to grant access:', error);
        res.status(500).json({ error: 'Failed to update profile' }); // non-2xx → Stripe retries
        return;
      }
    }
  }

  res.status(200).json({ received: true });
}
