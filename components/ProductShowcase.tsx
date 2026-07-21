import CategoryIcon from "./CategoryIcon";
import categories from "@/data/products.json";

type Item = { name: string; unit: string };
type Category = {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  items: Item[];
};

export default function ProductShowcase() {
  return (
    <section className="bg-krem px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-oranye">
          Produk Pilihan
        </p>
        <h2 className="font-display mt-2 text-4xl font-extrabold uppercase leading-tight text-arang sm:text-5xl">
          Yang paling dicari
        </h2>

        <div className="mt-10 flex flex-col gap-14">
          {(categories as Category[]).map((cat) => (
            <div key={cat.slug} id={`produk-${cat.slug}`} className="scroll-mt-24">
              <div className="flex items-center gap-3 border-b-2 border-arang/15 pb-3">
                <span className="text-oranye">
                  <CategoryIcon icon={cat.icon} className="h-6 w-6" />
                </span>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-arang">
                  {cat.name}
                </h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-3 bg-abu-card px-4 py-3"
                  >
                    <span className="text-sm font-medium text-arang">{item.name}</span>
                    <span className="whitespace-nowrap font-display text-xs font-bold uppercase tracking-wide text-oranye">
                      {item.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
