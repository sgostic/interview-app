-- Seed predefined questions and segments. Safe to re-run.

insert into public.questions (text, "order") values
  ('Lorem ipsum dolor sit amet, consectetur adipiscing elit?', 1),
  ('Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?', 2),
  ('Ut enim ad minim veniam, quis nostrud exercitation ullamco?', 3),
  ('Duis aute irure dolor in reprehenderit in voluptate velit esse?', 4),
  ('Excepteur sint occaecat cupidatat non proident, sunt in culpa?', 5),
  ('Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit?', 6)
on conflict do nothing;

insert into public.segments (label, "order") values
  ('Lorem ipsum primus', 1),
  ('Dolor sit secundus', 2),
  ('Consectetur tertius', 3),
  ('Adipiscing quartus', 4),
  ('Elit quintus', 5),
  ('Tempor sextus', 6),
  ('Labore septimus', 7)
on conflict do nothing;
