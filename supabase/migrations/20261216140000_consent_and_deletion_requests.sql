begin;

-- Legal launch (16 Dec 2026): timestamped consent records and account
-- deletion requests. Both tables are private: no direct access for anon or
-- authenticated; writes go through security-definer RPCs that take the
-- user from auth.uid(), never from a client-supplied id.
--
-- Deletion is a recorded request processed manually (within 30 days as
-- announced in the UI): there is no service-role key in the application,
-- so nothing here deletes an auth user. Processing (revoking access,
-- anonymizing or retaining clinical records per legal obligations, then
-- removing the account) is an operator action recorded by setting
-- status/processed_at.

create table private.consent_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  consent_type text not null check (consent_type in (
    'child_record', 'qr_share', 'guardian_link', 'terms',
    'clinician_attestation'
  )),
  text_version text not null check (length(text_version) between 1 and 64),
  context jsonb not null default '{}'::jsonb
    check (jsonb_typeof(context) = 'object'),
  accepted_at timestamptz not null default now()
);
create index consent_records_by_user
  on private.consent_records(user_id, accepted_at desc);
alter table private.consent_records enable row level security;
revoke all on private.consent_records from public, anon, authenticated;

create table private.account_deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  role text not null check (role in ('parent', 'clinician')),
  status text not null default 'pending'
    check (status in ('pending', 'processed', 'rejected')),
  requested_at timestamptz not null default now(),
  processed_at timestamptz
);
create index account_deletion_requests_by_user
  on private.account_deletion_requests(user_id, requested_at desc);
-- One open request per account; a processed/rejected request does not
-- block a later one.
create unique index account_deletion_requests_one_pending
  on private.account_deletion_requests(user_id) where status = 'pending';
alter table private.account_deletion_requests enable row level security;
revoke all on private.account_deletion_requests
  from public, anon, authenticated;

create function public.record_consent(
  p_type text, p_version text, p_context jsonb default '{}'::jsonb
)
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  record_id uuid;
begin
  if actor is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_type is null or p_type not in (
      'child_record', 'qr_share', 'guardian_link', 'terms',
      'clinician_attestation')
    or p_version is null or length(trim(p_version)) not between 1 and 64
    or p_context is null or jsonb_typeof(p_context) <> 'object'
    or length(p_context::text) > 4096 then
    raise exception 'Invalid consent record' using errcode = '22023';
  end if;
  insert into private.consent_records (user_id, consent_type, text_version, context)
  values (actor, p_type, trim(p_version), p_context)
  returning id into record_id;
  return record_id;
end;
$$;

create function public.request_account_deletion(p_role text)
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  request_id uuid;
begin
  if actor is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_role is null or p_role not in ('parent', 'clinician') then
    raise exception 'Invalid deletion request' using errcode = '22023';
  end if;
  insert into private.account_deletion_requests (user_id, role)
  values (actor, p_role)
  on conflict (user_id) where status = 'pending' do nothing
  returning id into request_id;
  if request_id is null then
    -- A pending request already exists: return it instead of duplicating.
    select id into request_id
    from private.account_deletion_requests
    where user_id = actor and status = 'pending';
  end if;
  return request_id;
end;
$$;

revoke all on function
  public.record_consent(text, text, jsonb),
  public.request_account_deletion(text)
from public, anon;
grant execute on function
  public.record_consent(text, text, jsonb),
  public.request_account_deletion(text)
to authenticated;

commit;
