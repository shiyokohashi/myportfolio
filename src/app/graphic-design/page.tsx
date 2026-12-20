import { sectionMetadata } from "@/lib/metadata";
import { PortfolioCategoryPage } from "@/components/PortfolioCategoryPage";
import { GRAPHIC_DESIGN } from "@/data/graphic-design";

export const metadata = sectionMetadata("Branding", "Identities and campaigns by Shiyo Ohashi: Triton Finance Group, Scot Scoop, AEON, Brisbane 2032 and more.");

export default function GraphicDesignPage() {
  return (
    <PortfolioCategoryPage
      title="Branding"
      intro="Identities and campaigns — Triton Finance Group, Scot Scoop, AEON, Brisbane 2032, and more."
      items={GRAPHIC_DESIGN}
      basePath="/graphic-design"
    />
  );
}
