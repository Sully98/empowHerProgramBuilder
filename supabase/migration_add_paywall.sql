-- ════════════════════════════════════════════
-- Paywall: one-time purchase + manual override
-- Run this in: Supabase Dashboard → SQL Editor
-- ════════════════════════════════════════════

alter table public.profiles
  add column if not exists has_access         boolean     not null default false,
  add column if not exists access_source      text,         -- 'stripe' | 'manual' | null
  add column if not exists access_granted_at  timestamptz,
  add column if not exists stripe_customer_id text;

-- ─── Protect the access columns ───────────────────────────────────────────────
-- The existing "update own profile" policy lets a user update ANY column on their
-- own row, which would let them grant themselves access from the browser console.
-- This trigger rejects changes to the paywall columns unless the caller is NOT an
-- end user: the Stripe webhook (service-role key) and the SQL editor / dashboard
-- both run without a user JWT, so auth.uid() is null for them.
create or replace function public.protect_access_columns()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then
    return new;  -- service role / SQL editor / dashboard
  end if;

  if tg_op = 'INSERT' then
    new.has_access         := false;
    new.access_source      := null;
    new.access_granted_at  := null;
    new.stripe_customer_id := null;
  else
    new.has_access         := old.has_access;
    new.access_source      := old.access_source;
    new.access_granted_at  := old.access_granted_at;
    new.stripe_customer_id := old.stripe_customer_id;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_access_columns on public.profiles;
create trigger protect_access_columns
  before insert or update on public.profiles
  for each row execute procedure public.protect_access_columns();


-- ─── Manually granting / revoking access ──────────────────────────────────────
-- Run these in the SQL editor (the user must have created an account first):
--
--   update public.profiles
--   set has_access = true, access_source = 'manual', access_granted_at = now()
--   where email = 'friend@example.com';
--
--   -- revoke:
--   update public.profiles
--   set has_access = false, access_source = null, access_granted_at = null
--   where email = 'friend@example.com';
--
-- Or in the Table Editor: open `profiles`, find the row, tick `has_access`.
-- (Set access_source to 'manual' so you can tell comped users from paying ones.)
