-- OPSIONAL — baca dulu sebelum dijalankan di Supabase SQL Editor.
-- Melengkapi supabase/setup.sql (yang asli dari project lama).
--
-- Masalah di setup.sql:
--  1) Hanya ada policy untuk role "authenticated" (policy "using (true)"). Artinya SIAPA PUN yang
--     punya akun login di project Supabase ini bisa mengubah/menghapus notes, projects, messages
--     dan file media. Jika "Allow new users to sign up" aktif, itu berarti publik.
--  2) Tidak ada policy baca publik untuk konten yang published. Situs publik membaca dengan anon key,
--     jadi tanpa policy select untuk anon, daftar notes/projects akan kosong
--     (kecuali Anda sudah menambahkannya manual lewat dashboard).

-- Ganti dengan email akun admin Anda:
-- (jalankan: select set_config('app.admin_email', ...) tidak diperlukan; cukup ganti teks di bawah)

-- 1) Baca publik hanya untuk konten published
drop policy if exists "public read published notes" on public.notes;
create policy "public read published notes" on public.notes
  for select to anon, authenticated using (status = 'published');

drop policy if exists "public read published projects" on public.projects;
create policy "public read published projects" on public.projects
  for select to anon, authenticated using (status = 'published');

-- 2) Hanya akun admin yang boleh menulis
drop policy if exists "authenticated manage notes" on public.notes;
drop policy if exists "admin manage notes" on public.notes;
create policy "admin manage notes" on public.notes for all to authenticated
  using ((auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN')
  with check ((auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN');

drop policy if exists "authenticated manage projects" on public.projects;
drop policy if exists "admin manage projects" on public.projects;
create policy "admin manage projects" on public.projects for all to authenticated
  using ((auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN')
  with check ((auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN');

drop policy if exists "authenticated manage messages" on public.messages;
drop policy if exists "admin manage messages" on public.messages;
create policy "admin manage messages" on public.messages for all to authenticated
  using ((auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN')
  with check ((auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN');

drop policy if exists "authenticated manage media" on storage.objects;
drop policy if exists "admin manage media" on storage.objects;
create policy "admin manage media" on storage.objects for all to authenticated
  using (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN')
  with check (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN');

-- Bucket "media" bersifat public (file bisa dibaca lewat URL) — itu memang dibutuhkan untuk gambar artikel.
-- Tambahan yang disarankan di dashboard: Authentication > Providers > Email > matikan "Allow new users to sign up".
