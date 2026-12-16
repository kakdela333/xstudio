# X Studio

PWA для ведения X-аккаунта: посты, ответы, цифры, деньги, чек-лист.

Открыть: https://kakdela333.github.io/xstudio/

Установка на iPhone: Safari → Поделиться → «На экран Домой».

Данные лежат в localStorage браузера. Синхронизация с компьютером — через Supabase,
вкладка «Ещё» → «Синхронизация»: URL проекта и anon-ключ.

Таблица в Supabase:

```sql
create table if not exists xstate (
  id text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
alter table xstate enable row level security;
create policy xstate_all on xstate for all using (true) with check (true);
grant select, insert, update on public.xstate to anon;
```
