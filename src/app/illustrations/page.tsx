import { sectionMetadata } from "@/lib/metadata";
import { PortfolioCategoryPage } from "@/components/PortfolioCategoryPage";
import { ILLUSTRATIONS } from "@/data/illustrations";

export const metadata = sectionMetadata("Illustrations", "Sketches and illustrations by Shiyo Ohashi: Procreate, ink, charcoal and mixed media.");

export default function IllustrationsPage() {
  return (
    <PortfolioCategoryPage
      title="Illustrations"
      items={ILLUSTRATIONS}
      basePath="/illustrations"
      intro="Sketches and illustrations — Procreate, ink, charcoal, and mixed media."
    />
  );
}
