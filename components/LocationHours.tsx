import storeData from "@/data/store.json";

export default function LocationHours() {
  const mapsSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    storeData.mapsEmbedQuery
  )}&output=embed`;

  return (
    <section className="bg-krem px-6 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="overflow-hidden">
          <iframe
            title="Lokasi Toko Mitra Utama"
            src={mapsSrc}
            className="h-72 w-full border-2 border-arang/10 lg:h-full lg:min-h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-oranye">
            Lokasi &amp; Jam Buka
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase leading-tight text-arang sm:text-5xl">
            Kunjungi toko kami
          </h2>

          <p className="mt-5 text-arang/80">{storeData.address}</p>

          <div className="mt-6 flex flex-col gap-2">
            {storeData.hours.map((h) => (
              <div
                key={h.day}
                className="flex items-center justify-between border-b border-arang/10 py-2"
              >
                <span className="font-medium text-arang">{h.day}</span>
                <span className="font-display font-bold text-oranye">{h.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
