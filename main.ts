import { mkdirSync, writeFileSync } from "node:fs";

// Jawaban satu baris: apakah semua air sama? Jenaka dan tajam.
const line =
  "Tidak: air minum menghilangkan haus, air mata menghilangkan sesak, air muka jatuh di depan gebetan menghilangkan harga diri selamanya.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
