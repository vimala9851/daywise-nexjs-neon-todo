import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export default async function ProgressSlot() {
  const user = await requireUser();
  const groups = await prisma.task.groupBy({by:["subject"],where:{ownerId:user.id},_count:{_all:true}});
  const completed = await prisma.task.groupBy({by:["subject"],where:{ownerId:user.id,status:"COMPLETED"},_count:{_all:true}});
  const done = new Map(completed.map(x=>[x.subject,x._count._all]));
  return <section className="card"><h2 className="section-title">Subject-wise progress</h2>
    {groups.length ? groups.map(g=>{const count=done.get(g.subject)??0;const pct=Math.round(count/g._count._all*100);return <div key={g.subject}><div style={{display:"flex",justifyContent:"space-between",fontSize:13}}><strong>{g.subject}</strong><span className="muted">{count}/{g._count._all} · {pct}%</span></div><div className="progress-track"><div className="progress-fill" style={{width:`${pct}%`}}/></div></div>}) : <div className="empty">Add tasks to see your learning progress.</div>}
  </section>;
}
