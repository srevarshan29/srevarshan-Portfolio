import { FocusEditor } from "@/components/admin/FocusEditor";
import { getPortfolioContent } from "@/lib/content/get";

export default async function AdminFocusPage() {
  const content = await getPortfolioContent();
  return <FocusEditor initial={content.currentFocus} />;
}
