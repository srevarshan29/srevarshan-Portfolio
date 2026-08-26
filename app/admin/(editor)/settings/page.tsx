import { SettingsEditor } from "@/components/admin/SettingsEditor";
import { getPortfolioContent } from "@/lib/content/get";

export default async function AdminSettingsPage() {
  const content = await getPortfolioContent();
  return <SettingsEditor site={content.site} contact={content.contact} />;
}
