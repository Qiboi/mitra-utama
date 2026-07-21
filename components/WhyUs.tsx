const points = [
  {
    title: "Stok Lengkap Setiap Hari",
    desc: "Dari bahan dasar hingga finishing, semua tersedia tanpa perlu mampir ke banyak toko.",
  },
  {
    title: "Dilayani Seperti Keluarga",
    desc: "Toko ini dijalankan turun-temurun dengan prinsip kekeluargaan — setiap pelanggan kami layani dan bantu carikan solusi terbaik, bukan sekadar transaksi jual-beli.",
  },
  {
    title: "Respons Cepat via WhatsApp",
    desc: "Tanya harga, cek stok, atau konsultasi kebutuhan proyek langsung dibalas tim kami.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-abu-card px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-oranye">
          Kenapa Pilih Kami
        </p>
        <h2 className="font-display mt-2 text-4xl font-extrabold uppercase leading-tight text-arang sm:text-5xl">
          Toko keluarga, dipercaya warga
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="border-t-4 border-oranye pt-4">
              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-arang">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-arang/75">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
