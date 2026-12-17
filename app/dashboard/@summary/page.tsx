import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export default async function SummarySlot() {
  const user = await requireUser();
  const [total, completed, pending, today] = await Promise.all([
    prisma.task.count({where:{ownerId:user.id}}),
    prisma.task.count({where:{ownerId:user.id,status:"COMPLETED"}}),
    prisma.task.count({where:{ownerId:user.id,status:{not:"COMPLETED"}}}),
    prisma.task.count({where:{ownerId:user.id,dueDate:{gte:new Date(new Date().toISOString().slice(0,10)+"T00:00:00.000Z"),lt:new Date(new Date(Date.now()+86400000).toISOString().slice(0,10)+"T00:00:00.000Z")}}})
  ]);
  const stats = [{label:"Total tasks",value:total},{label:"Completed",value:completed},{label:"Pending",value:pending},{label:"Due today",value:today}];
  return <>{stats.map(s=><div className="card" key={s.label}><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div><div className="stat-accent"/></div>)}</>;
}
