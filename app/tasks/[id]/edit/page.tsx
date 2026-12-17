import { notFound } from "next/navigation";
import { requireEmployee } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Navigation from "@/components/Navigation";
import TaskForm from "@/components/TaskForm";
import { DeleteTaskForm, TaskStatusForm } from "@/components/TaskControls";

export const metadata = { title: "Edit task" };

export default async function EditTaskPage({params}:{params:Promise<{id:string}>}) {
  const user = await requireEmployee();
  const {id} = await params;
  const task = await prisma.task.findFirst({where:{id,ownerId:user.id}});
  if(!task) notFound();
  return <div><Navigation user={user}/><main className="page"><div className="page-head"><div><div className="eyebrow">Task workspace</div><h1>Edit task</h1></div><div className="actions"><TaskStatusForm id={task.id} status={task.status}/><DeleteTaskForm id={task.id}/></div></div><TaskForm mode="edit" initial={{...task,dueDate:task.dueDate.toISOString().slice(0,10)}}/></main></div>;
}
