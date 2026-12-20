import { sectionMetadata } from "@/lib/metadata";
import { PortfolioCategoryPage } from "@/components/PortfolioCategoryPage";
import { JOURNALISM } from "@/data/journalism";

export const metadata = sectionMetadata("Journalism", "Editorial cartoons, feature art and commissions by Shiyo Ohashi, high school to now.");

export default function JournalismPage() {
  return (
    <PortfolioCategoryPage
      title="Journalism"
      intro="High school – present: editorial cartoons, feature art, and commissions."
      items={JOURNALISM}
      basePath="/journalism"
    />
  );
}
