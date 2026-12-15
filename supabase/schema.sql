-- Manuale di Claude: tabella delle recensioni
-- Da incollare UNA volta in Supabase → SQL Editor → New query → Run.

create table if not exists public.recensioni (
  id         bigint generated always as identity primary key,
  creata_il  timestamptz not null default now(),
  pagina     text not null check (char_length(pagina) between 1 and 120),
  nome       text check (char_length(nome) <= 40),
  voto       smallint check (voto between 1 and 5),
  testo      text not null check (char_length(testo) between 3 and 1500),
  tipo       text not null default 'recensione' check (tipo in ('recensione', 'privato')),
  approvata  boolean not null default false,
  check (tipo = 'privato' or voto is not null)
);

comment on table public.recensioni is
  'Recensioni dei lettori. Spunta "approvata" per pubblicarle. I messaggi di tipo privato non sono mai pubblici.';

alter table public.recensioni enable row level security;

-- I visitatori (ruolo anon) possono solo: inviare una recensione non approvata, e leggere quelle approvate.
revoke all on public.recensioni from anon, authenticated;
grant select, insert on public.recensioni to anon;

drop policy if exists "chiunque invia" on public.recensioni;
create policy "chiunque invia" on public.recensioni
  for insert to anon
  with check (approvata = false);

drop policy if exists "si leggono solo le approvate" on public.recensioni;
create policy "si leggono solo le approvate" on public.recensioni
  for select to anon
  using (approvata = true and tipo = 'recensione');

-- Freno anti-spam: al massimo 30 invii all'ora da tutto il sito.
create or replace function public.limita_recensioni() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.recensioni where creata_il > now() - interval '1 hour') >= 30 then
    raise exception 'Troppi invii, riprova più tardi';
  end if;
  return new;
end $$;

drop trigger if exists limita_recensioni on public.recensioni;
create trigger limita_recensioni before insert on public.recensioni
  for each row execute function public.limita_recensioni();

create index if not exists recensioni_pagina on public.recensioni (pagina, creata_il desc) where approvata;
