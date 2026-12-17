import { requireEmployee } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import TaskFilters from "@/components/TaskFilters";
import Navigation from "@/components/Navigation";

export const metadata = { title: "My tasks" };

export default async function TasksPage() {
  const user = await requireEmployee();
  const tasks = await prisma.task.findMany({where:{ownerId:user.id},orderBy:[{dueDate:"asc"},{createdAt:"desc"}]});
  const serial = tasks.map(t=>({...t,dueDate:t.dueDate.toISOString().slice(0,10)}));
  return <div><Navigation user={user}/><main className="page"><div className="page-head"><div><div className="eyebrow">Task workspace</div><h1>My tasks</h1><p className="muted">Search, filter and manage your learning tasks.</p></div><a className="btn" href="/tasks/new">+ Add task</a></div><section className="card"><TaskFilters tasks={serial}/></section></main></div>;
}
