import { PortfolioCategoryPage } from "@/components/PortfolioCategoryPage";
import { MAIN_PROJECT_SLUGS, PROJECTS, SMALLER_PROJECTS } from "@/data/projects";
import { sectionMetadata } from "@/lib/metadata";

export const metadata = sectionMetadata(
  "Product design",
  "Sites, apps and tools Shiyo Ohashi designed and built.",
);

const MAIN = PROJECTS.filter((work) => MAIN_PROJECT_SLUGS.includes(work.slug));

export default function ProjectsPage() {
  return (
    <PortfolioCategoryPage
      title="Product design"
      intro="Sites, apps and tools I designed and built."
      items={MAIN}
      basePath="/projects"
      more={{
        title: "Smaller things",
        intro: "Experiments, hackathon builds and earlier projects.",
        items: SMALLER_PROJECTS,
      }}
    />
  );
}
