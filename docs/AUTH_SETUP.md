# Auth Setup — Integrasi Supabase Auth

Dokumen ini mencatat perubahan yang dilakukan untuk menghubungkan form Sign Up dan Sign In (template TailAdmin) ke Supabase Auth. Struktur UI dan className Tailwind bawaan **tidak diubah** — hanya logika React (state, handler, binding) yang ditambahkan.

## Ringkasan

- `src/components/auth/SignUpForm.tsx` → terhubung ke `supabase.auth.signUp()`.
- `src/components/auth/SignInForm.tsx` → terhubung ke `supabase.auth.signInWithPassword()`.
- `src/components/form/input/InputField.tsx` → ditambahkan prop `value` opsional agar komponen `Input` bisa dipakai sebagai controlled input (sebelumnya hanya mendukung `defaultValue`). Perubahan ini backward-compatible, tidak memengaruhi pemakaian `Input` di tempat lain.

## `SignUpForm.tsx`

1. **Import** — menambahkan `createClient` dari `@/utils/supabase/client` dan `useRouter` dari `next/navigation`.
2. **State baru**:
   - `email`, `password` — nilai input terkontrol.
   - `loading` — status proses sign up untuk menonaktifkan tombol.
   - `message: { type: "error" | "success"; text: string } | null` — pesan hasil submit.
3. **Binding input** — field Email dan Password bawaan diberi `value`/`onChange` yang mengarah ke state di atas.
4. **Validasi password (`getPasswordError`)** — dijalankan sebelum memanggil Supabase, mensyaratkan: minimal 8 karakter, ada huruf besar, huruf kecil, dan angka. Jika gagal, form tidak mengirim request ke Supabase dan langsung menampilkan pesan error. Hint aturan password ditampilkan sebagai teks kecil di bawah field password.
5. **Handler `handleSignUp`**:
   - `preventDefault()`, reset `message`.
   - Validasi password → jika invalid, set `message` error dan `return` (tidak memanggil Supabase).
   - `loading(true)`, lalu memanggil `supabase.auth.signUp({ email, password })`.
   - Jika `error` → tampilkan pesan error (warna merah, `text-error-500`), `loading(false)`.
   - Jika sukses → tampilkan pesan sukses (warna hijau, `text-success-500`) yang eksplisit meminta user mengecek email dan mengklik link konfirmasi sebelum login, lalu setelah 3 detik redirect ke `/signin` via `router.push`.
6. **Form** — atribut `<form>` diberi `onSubmit={handleSignUp}`.
7. **Tombol submit** — diberi `type="submit"` dan `disabled={loading}`, teks berubah menjadi "Signing Up..." saat proses berlangsung.
8. **Pesan status** — `<div>` baru tepat di atas tombol submit menampilkan `message.text` jika ada, dengan warna sesuai `message.type`.
9. **Tombol "Sign up with X" dihapus** — hanya menyisakan tombol "Sign up with Google"; container tombol diubah dari grid 2 kolom (`sm:grid-cols-2`) menjadi 1 kolom agar tombol Google tampil penuh.

## `SignInForm.tsx`

1. **Import** — sama seperti di atas: `createClient`, `useRouter`.
2. **State baru** — `email`, `password`, `loading`, `message` (struktur identik dengan SignUpForm).
3. **Binding input** — field Email dan Password diberi `value`/`onChange`.
4. **Handler `handleSignIn`**:
   - `preventDefault()`, reset `message`, set `loading(true)`.
   - Memanggil `supabase.auth.signInWithPassword({ email, password })`.
   - Jika `error` → tampilkan pesan error, `loading(false)`.
   - Jika sukses → panggil `router.refresh()` lalu `router.push("/")` untuk masuk ke dashboard utama.
5. **Form** — `<form onSubmit={handleSignIn}>`.
6. **Tombol submit** (`Button` komponen custom) — diberi `disabled={loading}`, teks berubah menjadi "Signing In..." saat proses berlangsung. Karena elemen `<button>` di dalam `Button` tidak diberi atribut `type` eksplisit, browser memakai default HTML `type="submit"`, sehingga tombol tetap memicu `onSubmit` form.
7. **Pesan status** — `<div>` baru tepat di atas tombol submit, format sama seperti SignUpForm.
8. **Tombol "Sign in with X" dihapus** — sama seperti SignUpForm, hanya menyisakan tombol Google, container jadi grid 1 kolom.

Catatan: kalau user mencoba sign in sebelum mengonfirmasi email, Supabase akan mengembalikan error (`Email not confirmed`) yang otomatis tertangkap oleh error handling yang sudah ada — tidak perlu logic tambahan di file ini.

## Konfirmasi Email & Template Kustom

Project ini sudah mengaktifkan **email confirmation** secara default di Supabase Auth — user baru wajib mengklik link konfirmasi di email sebelum bisa sign in.

Karena Supabase **free tier tidak mengizinkan kustomisasi template email** selama masih memakai email provider bawaan, langkah yang diambil:

1. **Custom SMTP** diaktifkan di Supabase (Project Settings → Authentication → SMTP Settings) menggunakan [Resend](https://resend.com) (gratis, 3.000 email/bulan).
2. Template email konfirmasi baru dibuat di `supabase/templates/confirmation.html` — desain modern bertema warna brand Kasin (`#465fff`), berisi tombol CTA konfirmasi (`{{ .ConfirmationURL }}`) dan fallback link teks.
3. Template diterapkan ke project via **Supabase Management API** (`PATCH /v1/projects/{ref}/config/auth`, field `mailer_templates_confirmation_content` dan `mailer_subjects_confirmation`) — dipilih daripada `supabase config push` karena hanya mengubah field template & subjek email tanpa menyentuh pengaturan lain (provider, JWT, dsb).
4. Request PATCH dijalankan lewat script sekali-pakai `apply-email-template.mjs` menggunakan Personal Access Token (PAT) yang di-set sebagai environment variable `SUPABASE_ACCESS_TOKEN` di terminal user — token tidak pernah masuk ke riwayat percakapan atau tersimpan di repo.

## Catatan

- Tidak ada `className` Tailwind yang diubah atau dihapus pada kedua file form.
- Field First Name / Last Name pada Sign Up tidak dihubungkan ke state karena Supabase Auth dasar (email + password) tidak memerlukannya; bisa dikembangkan lebih lanjut sebagai user metadata (`options.data`) bila diperlukan.
- "Keep me logged in" checkbox dan tombol OAuth (Google/X) belum memiliki logika — di luar scope perubahan ini.
