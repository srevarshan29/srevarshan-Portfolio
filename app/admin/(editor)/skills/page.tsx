import { SkillsEditor } from "@/components/admin/SkillsEditor";
import { getPortfolioContent } from "@/lib/content/get";

export default async function AdminSkillsPage() {
  const content = await getPortfolioContent();
  return <SkillsEditor initial={content.skillGroups} />;
}
