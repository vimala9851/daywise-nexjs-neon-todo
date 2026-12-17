import { redirect } from "next/navigation";
import Navigation from "@/components/Navigation";
import { requireUser } from "@/lib/auth";

export default async function DashboardLayout({ children, summary, recent, upcoming, progress }: {
  children: React.ReactNode; summary: React.ReactNode; recent: React.ReactNode; upcoming: React.ReactNode; progress: React.ReactNode;
}) {
  const user = await requireUser();
  if (user.role === "ADMIN") redirect("/admin");
  return <div className="shell"><Navigation user={user}/>{children}<div className="page"><div className="grid">{summary}</div><div className="two-col">{recent}{upcoming}</div><div style={{marginTop:18}}>{progress}</div></div></div>;
}
