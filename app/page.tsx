import FeaturedProducts from "@/components/landing-page/featured-products";
import HeroSection from "@/components/landing-page/hero-section";
import RecentlyLaunchedProducts from "@/components/landing-page/recently-launched-products";
import ProductSkeleton from "@/components/products/product-skeleton";
import { Suspense } from "react";


export default function Home() {
  return (
    <div>
      <HeroSection />
        
        <div className="wrapper w-full flex justify-end h-27"> 
          <a href="https://www.aemet.es/es/eltiempo/prediccion/municipios/horas/algemesi-id46029" target="_blank" rel="noopener noreferrer" className="block w-[150px]"  >
              <iframe name="iframe_aemet_id33044" width="100%" height="100%" id="iframe_aemet_id33044" src="https://www.aemet.es/es/eltiempo/prediccion/municipios/mostrarwidget/algemesi-id46029?w=g2p011100001ohmffffffx4f86d9t95b6e9r1s0n1" frameBorder="0" scrolling="no" className="pointer-events-none"></iframe>
          </a>
        </div>

      <FeaturedProducts />

      <Suspense
        fallback={
          /*
          <div className="wrapper flex items-center gap-2">
            Loading Recently Launched Products. . .{" "}
            <LoaderIcon className="size-4 animate-spin"></LoaderIcon>
          </div>
          */
          <ProductSkeleton />
        }
      >
        <RecentlyLaunchedProducts />
      </Suspense>
    </div>
  );
}
