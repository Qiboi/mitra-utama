import { buildWhatsAppLink } from "@/lib/whatsapp";
import storeData from "@/data/store.json";

export default function Footer() {
  const waLink = buildWhatsAppLink(
    storeData.whatsapp,
    "Halo Toko Mitra Utama, saya ingin tanya-tanya stok bahan bangunan."
  );

  return (
    <footer className="bg-arang px-6 pb-10 pt-8 text-krem">
      <PucuakRebuangMotif />

      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-8 sm:flex-row sm:justify-between">
        <div className="flex items-start gap-3">
          <img
            src="/images/logo-mitra-utama.png"
            alt="Logo Toko Mitra Utama"
            className="h-12 w-12 shrink-0"
          />
          <div>
            <p className="font-display text-2xl font-extrabold uppercase tracking-wide">
              Toko Mitra Utama
            </p>
            <p className="mt-2 max-w-sm text-sm text-krem/70">{storeData.address}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="font-medium text-oranye hover:underline">
            WhatsApp: {storeData.whatsappDisplay}
          </a>
          <p className="text-krem/60">Jln Raya Mangga Dua, Ternate (depan Kantor Taspen)</p>
          <p className="text-krem/60">Maluku Utara</p>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-6xl border-t border-krem/10 pt-6 text-xs text-krem/50">
        &copy; {new Date().getFullYear()} Toko Mitra Utama. Toko bahan bangunan Ternate, Maluku Utara.
      </p>
    </footer>
  );
}

function PucuakRebuangMotif() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      className="h-4 w-full"
    >
      <defs>
        <pattern id="pucuak" width="48" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M0,24 L12,4 L24,24 L36,4 L48,24"
            fill="none"
            stroke="var(--color-emas)"
            strokeWidth="1.2"
          />
        </pattern>
      </defs>
      <rect width="1200" height="24" fill="url(#pucuak)" />
    </svg>
  );
}