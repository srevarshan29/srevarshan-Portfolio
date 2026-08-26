import { HeroEditor } from "@/components/admin/HeroEditor";
import { getPortfolioContent } from "@/lib/content/get";

export default async function AdminHeroPage() {
  const content = await getPortfolioContent();
  return <HeroEditor initial={content.hero} />;
}
