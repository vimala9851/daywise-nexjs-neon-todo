import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Admin progress overview" };

export default async function AdminPage() {
  await requireAdmin();
  const [users,total,completed] = await Promise.all([
    prisma.user.findMany({where:{role:"EMPLOYEE"},select:{id:true,name:true,email:true,createdAt:true,tasks:{select:{id:true,status:true,subject:true,title:true,dueDate:true}}},orderBy:{createdAt:"desc"}}),
    prisma.task.count(),
    prisma.task.count({where:{status:"COMPLETED"}})
  ]);
  return <main className="page">
    <div className="page-head"><div><div className="eyebrow">Administration · Read only</div><h1>Employee progress</h1><p className="muted">Monitor learning activity and completion across employee accounts.</p></div></div>
    <div className="grid">
      {[{label:"Employees",value:users.length},{label:"All tasks",value:total},{label:"Completed tasks",value:completed},{label:"Overall completion",value:total?`${Math.round(completed/total*100)}%`:"0%"}].map(s=><div className="card" key={s.label}><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div><div className="stat-accent"/></div>)}
    </div>
    <section className="card" style={{marginTop:20}}><h2 className="section-title">Employee overview</h2>
      <div className="table-wrap"><table><thead><tr><th>Employee</th><th>Email</th><th>Total tasks</th><th>Completed</th><th>Pending / In progress</th><th>Progress</th></tr></thead><tbody>
        {users.map(u=>{const done=u.tasks.filter(t=>t.status==="COMPLETED").length;const pending=u.tasks.length-done;const pct=u.tasks.length?Math.round(done/u.tasks.length*100):0;return <tr key={u.id}><td><strong>{u.name}</strong></td><td>{u.email}</td><td>{u.tasks.length}</td><td>{done}</td><td>{pending}</td><td style={{minWidth:130}}>{pct}%<div className="progress-track"><div className="progress-fill" style={{width:`${pct}%`}}/></div></td></tr>})}
        {!users.length&&<tr><td colSpan={6}>No employee accounts registered yet.</td></tr>}
      </tbody></table></div>
    </section>
    <p className="notice" style={{marginTop:18}}>Admin access is read-only. Task creation, editing, deletion and completion are restricted to the employee who owns the task.</p>
  </main>;
}
