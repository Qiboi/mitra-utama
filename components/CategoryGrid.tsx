import CategoryIcon from "./CategoryIcon";
import categories from "@/data/products.json";

type Category = {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
};

export default function CategoryGrid() {
  return (
    <section id="kategori" className="bg-krem px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-oranye">
            Katalog
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold uppercase leading-tight text-arang sm:text-5xl">
            Enam kategori, satu toko
          </h2>
          <p className="mt-4 text-arang/75">
            Dari fondasi sampai sentuhan akhir, semua tersedia di satu tempat.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(categories as Category[]).map((cat) => (
            <a
              key={cat.slug}
              href={`#produk-${cat.slug}`}
              className="category-card group relative flex flex-col gap-4 bg-abu-card p-6 transition-colors hover:bg-arang"
            >
              <div className="text-arang transition-colors group-hover:text-oranye">
                <CategoryIcon icon={cat.icon} />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-arang transition-colors group-hover:text-krem">
                  {cat.name}
                </h3>
                <p className="mt-1 text-sm text-arang/70 transition-colors group-hover:text-krem/70">
                  {cat.tagline}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
