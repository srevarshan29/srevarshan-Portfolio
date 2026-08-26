import { AboutEditor } from "@/components/admin/AboutEditor";
import { getPortfolioContent } from "@/lib/content/get";

export default async function AdminAboutPage() {
  const content = await getPortfolioContent();
  return <AboutEditor initial={content.about} />;
}
