import { buildWhatsAppLink } from "@/lib/whatsapp";
import storeData from "@/data/store.json";

export default function Hero() {
  const waLink = buildWhatsAppLink(
    storeData.whatsapp,
    "Halo Toko Mitra Utama, saya ingin tanya-tanya stok bahan bangunan."
  );

  return (
    <section className="relative overflow-hidden bg-krem pt-28 pb-16 sm:pt-32 sm:pb-24">
      {/* tekstur bata halus di background */}
      <BrickTexture />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-oranye">
            Ternate &middot; Maluku Utara
          </p>
          <h1 className="font-display mt-3 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-arang sm:text-6xl">
            Bahan bangunan
            <br />
            <span className="text-oranye">lengkap &amp; siap</span>
            <br />
            angkut hari ini
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-arang/80 sm:text-lg">
            Toko Mitra Utama menyediakan semen, besi, cat, pipa, atap, hingga
            alat listrik untuk kebutuhan rumah dan proyek Anda di Mangga Dua,
            Ternate tepat di depan Kantor Taspen.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-oranye px-6 py-3.5 font-display text-base font-bold uppercase tracking-wide text-krem transition-transform hover:scale-[1.02] hover:bg-oranye/90"
            >
              Tanya Stok via WhatsApp
            </a>
            <a
              href="#kategori"
              className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-arang px-6 py-3.5 font-display text-base font-bold uppercase tracking-wide text-arang transition-colors hover:bg-arang hover:text-krem"
            >
              Lihat Katalog
            </a>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md overflow-hidden border-4 border-arang shadow-xl">
            <img
              src="/images/toko-mitra-utama.png"
              alt="Tampak depan Toko Mitra Utama, Jln Raya Mangga Dua, Ternate"
              className="h-72 w-full object-cover sm:h-80 lg:h-96"
            />
            <div className="absolute inset-x-0 bottom-0 bg-arang/85 px-4 py-2.5">
              <p className="font-display text-xs font-bold uppercase tracking-wide text-krem">
                Jln Raya Mangga Dua &middot; depan Kantor Taspen
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BrickTexture() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="brick" width="80" height="40" patternUnits="userSpaceOnUse">
          <rect width="80" height="40" fill="none" />
          <path
            d="M0 0 H80 M0 20 H80 M0 40 H80 M20 0 V20 M60 0 V20 M0 20 V40 M40 20 V40 M80 20 V40"
            stroke="#2B2B2B"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#brick)" />
    </svg>
  );
}