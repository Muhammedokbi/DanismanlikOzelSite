-- Ek: yorum yazanın telefon/e-posta bilgisi (sadece panelde görünür, sitede asla yayınlanmaz)
-- Supabase > SQL Editor'e yapıştırıp bir kez çalıştırın. Tekrar çalıştırmak güvenlidir.

alter table public.comments add column if not exists contact text;

-- Ziyaretçiler (anon) yayınlanan yorumların sadece herkese açık sütunlarını okuyabilir;
-- iletişim bilgisi sütunu dışarıdan okunamaz.
revoke select on public.comments from anon;
grant select (id, name, role, text, status, created_at) on public.comments to anon;
