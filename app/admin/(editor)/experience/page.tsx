import { ExperienceEditor } from "@/components/admin/ExperienceEditor";
import { getPortfolioContent } from "@/lib/content/get";

export default async function AdminExperiencePage() {
  const content = await getPortfolioContent();
  return <ExperienceEditor initial={content.experience} />;
}
