import { CertificationsEditor } from "@/components/admin/CertificationsEditor";
import { getPortfolioContent } from "@/lib/content/get";

export default async function AdminCertificationsPage() {
  const content = await getPortfolioContent();
  return <CertificationsEditor initial={content.certifications} />;
}
