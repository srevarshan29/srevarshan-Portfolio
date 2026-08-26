import { ProjectsEditor } from "@/components/admin/ProjectsEditor";
import { getPortfolioContent } from "@/lib/content/get";

export default async function AdminProjectsPage() {
  const content = await getPortfolioContent();
  return <ProjectsEditor initial={content.projects} />;
}
