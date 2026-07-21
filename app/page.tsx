import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import GonjongDivider from "@/components/GonjongDivider";
import CategoryGrid from "@/components/CategoryGrid";
import ProductShowcase from "@/components/ProductShowcase";
import WhyUs from "@/components/WhyUs";
import LocationHours from "@/components/LocationHours";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex flex-1 flex-col">
        <Hero />
        <GonjongDivider tone="krem" />
        <CategoryGrid />
        <GonjongDivider tone="krem" />
        <ProductShowcase />
        <GonjongDivider tone="abu" />
        <WhyUs />
        <GonjongDivider tone="krem" />
        <LocationHours />
      </main>
      <Footer />
    </>
  );
}
