import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

interface PaywallPageProps {
  email: string;
  refreshProfile: () => Promise<void>;
  onSignOut: () => void;
  onBack: () => void;
}

const PRICE_LABEL = import.meta.env.VITE_PRICE_LABEL as string | undefined;

export function PaywallPage({ email, refreshProfile, onSignOut, onBack }: PaywallPageProps) {
  const returnedFromCheckout = new URLSearchParams(window.location.search).get('checkout') === 'success';
  const [confirming, setConfirming] = useState(returnedFromCheckout);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState('');

  // Stripe redirects back before the webhook has necessarily landed — poll briefly for the flag.
  // When has_access flips, App stops rendering this page, which ends the polling.
  useEffect(() => {
    if (!returnedFromCheckout) return;
    let tries = 0;
    const id = setInterval(() => {
      tries += 1;
      void refreshProfile();
      if (tries >= 15) { clearInterval(id); setConfirming(false); }
    }, 2000);
    return () => clearInterval(id);
  }, [returnedFromCheckout, refreshProfile]);

  const startCheckout = async () => {
    setStarting(true);
    setError('');
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { Authorization: `Bearer ${session?.access_token ?? ''}` },
      });
      const body = (await res.json()) as { url?: string; error?: string };
      if (res.status === 409) { await refreshProfile(); return; }
      if (!res.ok || !body.url) throw new Error(body.error ?? 'Could not start checkout');
      window.location.href = body.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not start checkout');
      setStarting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="role-card">
        <div className="auth-brand">
          <div className="auth-brand-name">Empower<em>HER</em> Strength</div>
          <div className="auth-brand-tag">Program Builder</div>
        </div>

        {confirming ? (
          <>
            <h2 className="role-question">Confirming your payment…</h2>
            <p className="role-footer-note">
              This usually takes a few seconds. If nothing changes, refresh the page or contact us.
            </p>
          </>
        ) : (
          <>
            <h2 className="role-question">Unlock the<br />Program Builder</h2>
            <p className="role-footer-note">
              {returnedFromCheckout
                ? "We haven't received your payment confirmation yet. Refresh in a minute, or contact us if it persists."
                : 'A one-time purchase gives you lifetime access to build, save, and assign programs.'}
              {PRICE_LABEL ? ` ${PRICE_LABEL}` : ''}
            </p>

            <div className="role-options">
              <button className="role-option" onClick={startCheckout} disabled={starting}>
                <div className="role-option-icon">🔓</div>
                <div className="role-option-body">
                  <div className="role-option-title">{starting ? 'Redirecting to checkout…' : 'Get access'}</div>
                  <div className="role-option-desc">Secure payment powered by Stripe.</div>
                </div>
                <div className="role-option-arrow">→</div>
              </button>
            </div>

            {error && <p className="role-footer-note" role="alert">{error}</p>}
          </>
        )}

        <p className="role-footer-note">
          Signed in as {email} ·{' '}
          <a href="#" onClick={e => { e.preventDefault(); onSignOut(); }}>Sign out</a> ·{' '}
          <a href="#" onClick={e => { e.preventDefault(); onBack(); }}>Back to site</a>
        </p>
      </div>
    </div>
  );
}
