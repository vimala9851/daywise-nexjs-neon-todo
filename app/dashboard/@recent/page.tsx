import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export default async function RecentSlot() {
  const user = await requireUser();
  const tasks = await prisma.task.findMany({where:{ownerId:user.id},orderBy:{updatedAt:"desc"},take:5});
  return <section className="card"><h2 className="section-title">Recently updated tasks</h2>
    {tasks.length ? tasks.map(t=><div className="task-row" key={t.id}><div><div className="task-title">{t.title}</div><div className="task-meta">{t.subject} · {t.topic}</div></div><span className={`pill ${t.status==="COMPLETED"?"green":""}`}>{t.status.replace("_"," ")}</span></div>) : <div className="empty">Your recent tasks will appear here.</div>}
  </section>;
}
