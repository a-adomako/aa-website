-- Every question asked through "See if we're a fit" on aarontabi.com, with the answer given.
-- Only the fit-chat Edge Function (service role) reads or writes this table.
create table public.fit_chat_logs (
    id bigint generated always as identity primary key,
    created_at timestamptz not null default now(),
    conversation_id uuid not null,
    turn smallint not null default 1,
    question text not null,
    answer text,
    answered boolean,
    links text[] not null default '{}',
    model text,
    input_tokens integer,
    output_tokens integer,
    latency_ms integer,
    page text,
    referrer text,
    country text,
    ip_hash text,
    error text
);

comment on table public.fit_chat_logs is 'Questions asked through the "See if we''re a fit" box on aarontabi.com. answered = false means the assistant had no information for it.';

create index fit_chat_logs_created_at_idx on public.fit_chat_logs (created_at desc);
create index fit_chat_logs_ip_hash_created_at_idx on public.fit_chat_logs (ip_hash, created_at desc);

-- No public access: RLS on with no policies, and Data API roles get no privileges.
alter table public.fit_chat_logs enable row level security;
revoke all on public.fit_chat_logs from anon, authenticated;
