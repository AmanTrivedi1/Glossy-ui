import { Features } from "./components/marketing/features";
import { Footer } from "./components/marketing/footer";
import { GettingStarted } from "./components/marketing/getting-started";
import { Hero } from "./components/marketing/hero";
import { Showcase } from "./components/marketing/showcase";
import { SiteHeader } from "./components/shared/site-header";

export default function Home() {
  return (
    <div className="marketing-page min-h-screen bg-glossy-background font-glossy-sans text-glossy-foreground">
      <SiteHeader />
      <main id="top">
        <div className="mx-auto max-w-6xl px-glossy-4 sm:px-glossy-6 lg:px-glossy-8">
          <Hero />
          <Showcase />
          <Features />
          <GettingStarted />
          <Footer />
        </div>
      </main>
    </div>
  );
}
