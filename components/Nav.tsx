import { buildWhatsAppLink } from "@/lib/whatsapp";
import storeData from "@/data/store.json";

export default function Nav() {
  const waLink = buildWhatsAppLink(
    storeData.whatsapp,
    "Halo Toko Mitra Utama, saya ingin tanya-tanya stok bahan bangunan."
  );

  return (
    <header className="fixed top-0 z-50 w-full border-b border-arang/10 bg-krem/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-xl font-extrabold uppercase tracking-wide text-arang">
          Mitra Utama
        </a>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm bg-oranye px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-krem transition-colors hover:bg-arang"
        >
          WhatsApp
        </a>
      </nav>
    </header>
  );
}
