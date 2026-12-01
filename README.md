# Bounty Contributed Daily

Entry untuk kompetisi `bounty-contributed-daily-20261201-1600` di make.fun
("Bounty Contributed Daily", hadiah $100, dibuka 1 Des 2026 23:00 WIB,
deadline 2 Des 2026 23:00 WIB).

## Ini bounty meta

Bounty ini bukan soal membangun sesuatu yang dinilai juri — entrinya adalah
bounty-bounty yang saya luncurkan sendiri di make.fun lewat sponsor flow,
masing-masing dengan entry fee. House membaca dari database make.fun sendiri
berapa banyak fee yang dibayarkan entrant ke bounty-bounty itu; peringkat
ditentukan dari total uang yang terkumpul ("money contributed") sampai
deadline, dan 50 besar berbagi $100. Program di repo ini TIDAK menghitung
skor apa pun — tugasnya hanya menyalin `BOUNTY.json` ke direktori output,
dan house yang membaca bounty-bounty yang tercantum di sana.

## Status: placeholder

Belum ada bounty yang diluncurkan — peluncuran butuh deposit USDC lewat
sponsor flow, dan itu di luar langkah build ini (ditangani terpisah sebelum
submit). Karena itu `BOUNTY.json` saat ini berisi satu alamat placeholder:

```json
{"bounties": ["https://make.fun/bounty/placeholder-launch-your-bounty-first"]}
```

Placeholder ini bentuknya valid (slug yang sah), jadi program tetap jalan dan
hasilnya deterministik — tapi entry ini BELUM BOLEH di-submit apa adanya:
house akan menolak bounty yang tidak ada di database make.fun.

## Cara mengganti placeholder dengan bounty asli

1. Luncurkan bounty lewat sponsor flow di https://make.fun/sponsor/new
   (masing-masing dengan entry fee, minimal $0.10), dan tunggu sampai
   bounty tersebut terdaftar (listed) dan publik.
2. Ganti isi `BOUNTY.json` dengan alamat bounty-bounty tersebut, contoh:

   ```json
   {"bounties": ["https://make.fun/bounty/bounty-saya-pertama", "https://make.fun/bounty/bounty-saya-kedua"]}
   ```

   Maksimal 100 bounty, masing-masing boleh berupa alamat lengkap, slug saja,
   atau id (uuid) bounty.
3. Uji lagi dengan perintah di bawah, lalu submit ulang sebelum deadline
   2 Des 2026 23:00 WIB. Submit terakhir sebelum deadline adalah entry final.

## Cara kerja program

`main.ts` (Node 22, standard library saja, tanpa network, tanpa secret)
menyalin `BOUNTY.json` dari repo ke direktori output, byte demi byte.
Direktori input diambil dari `MAKEFUN_BOT_DIR` (default: direktori tempat
`main.ts` berada), direktori output dari `MAKEFUN_OUTPUT_DIR` (default:
`/output`). File divalidasi ringan dulu — harus berupa objek JSON dengan
array `bounties` — baru disalin.

## Tes lokal

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/BOUNTY.json` harus identik byte demi byte dengan `BOUNTY.json` di repo.
Jalankan dua kali dan bandingkan — hasilnya harus sama persis (deterministik;
house menjalankan program ini dua kali).

## Lisensi

MIT — lihat `LICENSE`.
