import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminEditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
