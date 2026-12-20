import { sectionMetadata } from "@/lib/metadata";
import { PaintingsIndexPage } from "@/components/PaintingsIndexPage";
import { PAINTINGS } from "@/data/paintings";

export const metadata = sectionMetadata("Paintings", "Oil paintings by Shiyo Ohashi.");

export default function PaintingsPage() {
  return (
    <PaintingsIndexPage
      title="Paintings"
      items={PAINTINGS}
      basePath="/paintings"
    />
  );
}
