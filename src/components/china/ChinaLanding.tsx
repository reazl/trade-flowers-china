import { ChinaPrototypeProvider } from "./prototype-context";
import { PrototypeBar } from "./PrototypeBar";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Conditions } from "./Conditions";
import { Collections } from "./Collections";
import { SampleBatch } from "./SampleBatch";
import { Audience } from "./Audience";
import { Schedule } from "./Schedule";
import { Steps } from "./Steps";
import { Quality } from "./Quality";
import { Faq } from "./Faq";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";
import { ConsultDialog } from "./ConsultDialog";

export function ChinaLanding({ onOpenCatalog }: { onOpenCatalog: (slug?: string) => void }) {
  return (
    <ChinaPrototypeProvider onOpenCatalog={onOpenCatalog}>
      <PrototypeBar />
      <Header />
      <main>
        <Hero />
        <Conditions />
        <Collections />
        <SampleBatch />
        <Audience />
        <Schedule />
        <Steps />
        <Quality />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <ConsultDialog />
    </ChinaPrototypeProvider>
  );
}
