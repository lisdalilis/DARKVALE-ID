# DARKVALE ID Chat

Buat UI desain aplikasi chatting mobile premium bernama DARKVALE ID, terinspirasi WhatsApp dan MiChat. Tema hitam pekat dengan neon ungu futuristik. Desain satu halaman utama inbox chat yang elegan, berisi logo, pencarian, banner cari teman, status online, daftar chat dengan foto profil, pesan terakhir, dan bottom navigation Beranda, Temukan, Chat, Notifikasi, Profil. Fokus visual UI/UX, gunakan mock data, jangan buat backend, database, API, atau fitur kompleks. Desain profesional, modern, responsif, dan mudah dikembangkan di Google AI Studio nanti.

Sekarang buatkan Aplikasi nya

## Locked

- Scope (user's words): "satu halaman utama inbox chat", "gunakan mock data, jangan buat backend, database, API, atau fitur kompleks", "mudah dikembangkan di Google AI Studio nanti". So: frontend only, mock data in a separate clean data file, simple well-organized React components, no Lovable Cloud, no auth.
- Visual reference: the attached reference image (second phone, top row = inbox) and the attached approved inbox mockup (HTML + PNG). The mockup is the design to build, drawn at mobile 393×764.
- Palette: background #050508 (ink), cards #121218, borders #1e1e28, neon purple #8B3DFF (primary), neon light purple #B44CFF (accent, times, active tab, "ID"), muted text #8a8a99, online green #22c55e, white text.
- Type: Barlow Condensed (Google Fonts) italic 800 for the wordmark, 700 for banner title; Inter 400/500/600 for UI text.
- Layout top to bottom:
  1. Header: wordmark "DARKVALE ID" (ID in #B44CFF), tagline "Chat • Temukan Teman • Lebih Dekat"; search and more (⋮) icons on the right.
  2. Pill search field "Cari chat atau teman..." (card bg, border).
  3. Banner, 20px radius, gradient 120deg #5a1fd1 → #8B3DFF → #B44CFF with purple glow: "Temukan Teman Baru" / "Perluas pertemananmu di DARKVALE ID" / black pill button "Cari Teman"; line illustration of two people with a white plus circle on the right.
  4. Horizontal scrolling online status row: "Statusmu" (dashed neon ring with +), then Rara, Dika, Maya, Rizky, Indah with glowing purple ring and green online dot.
  5. Filter chips: Semua (active, filled neon with glow), Chat, Grup, Aktif.
  6. Chat list: Rara Ayu (verified purple badge) "Oke, nanti aku kabarin ya 😊" 21.45 unread 2; Dika Santuy "Sip, mantap 👍" 21.30 unread 1; Sahabat Sejati (group icon avatar) "Ketemu besok ya?" 20.15; Maya Fitri "Terima kasih ya 🙏" 18.20; Rizky Gaming "Gas malam ini?" 17.45; Indah Permata "Iya, siap 😊" 16.30. Unread times in #B44CFF, read times muted.
  7. Floating capsule bottom nav (card bg, border, soft purple glow), sticky: Beranda (active), Temukan, Chat, Notifikasi (badge 8), Profil.

## Open

- Light interactions that need no backend: search filters the mock chat list live, filter chips switch the list (Grup shows groups, Aktif shows online contacts), tab bar highlights the active tab (other tabs can show a simple placeholder screen in the same style), tap feedback/hover states.
- Responsive: phone-first; on larger screens center the app in a phone-width column on the black background.
- Accessibility, component structure, small craft fixes.
- Avatars: the mockup photos are placeholders; generate new avatar images (people who don't exist) for each contact, don't reuse the mockup photo URLs.

Build a real working app, not a clickable prototype; the screen and kit files show layout, content and look and are never code to copy. The attached mockup HTML is the working reference for look; port it into proper React components rather than pasting the page in whole.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d57c5501-1570-434e-a949-a4caba47cb4b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
