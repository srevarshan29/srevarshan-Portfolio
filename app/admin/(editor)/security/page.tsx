import { SecurityEditor } from "@/components/admin/SecurityEditor";
import { getPortfolioContent } from "@/lib/content/get";

export default async function AdminSecurityPage() {
  const content = await getPortfolioContent();
  return <SecurityEditor initial={content.securityLab} />;
}
