import Image from "next/image";
import { ProductsGrid } from "./products-grid";

export default function HomePage() {
  return (
    <div>
      <section className="relative w-full">
        <div className="hidden md:block">
          <Image
            src="/images/banner.png"
            alt="nmirapureparfume"
            width={1920}
            height={800}
            className="w-full h-auto object-cover"
            priority
          />
        </div>
        <div className="md:hidden">
          <Image
            src="/images/banner-mb.png"
            alt="nmirapureparfume"
            width={750}
            height={1000}
            className="w-full h-auto object-cover"
            priority
          />
        </div>
      </section>
      <ProductsGrid />
    </div>
  );
}
