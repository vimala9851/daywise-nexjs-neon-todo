import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export default async function UpcomingSlot() {
  const user = await requireUser();
  const today = new Date();
  today.setUTCHours(0,0,0,0);
  const tasks = await prisma.task.findMany({
    where:{ownerId:user.id,status:{not:"COMPLETED"},dueDate:{gte:today}},
    orderBy:{dueDate:"asc"},take:6
  });
  return <section className="card"><h2 className="section-title">Upcoming tasks</h2>
    {tasks.length ? tasks.map(t=><div className="task-row" key={t.id}><div><div className="task-title">{t.title}</div><div className="task-meta">{t.subject} · {t.dueDate.toISOString().slice(0,10)}</div></div><span className="pill">{t.status.replace("_"," ")}</span></div>) : <div className="empty">No upcoming tasks. Enjoy your free time!</div>}
  </section>;
}
