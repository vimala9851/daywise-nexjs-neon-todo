import { redirect } from "next/navigation";
import Navigation from "@/components/Navigation";
import { requireUser } from "@/lib/auth";

export default async function AdminLayout({children}:{children:React.ReactNode}) {
  const user=await requireUser();
  if(user.role!=="ADMIN") redirect("/dashboard");
  return <div className="shell"><Navigation user={user} admin/>{children}</div>;
}
