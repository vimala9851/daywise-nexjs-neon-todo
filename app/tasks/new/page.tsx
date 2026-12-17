import { requireEmployee } from "@/lib/auth";
import Navigation from "@/components/Navigation";
import TaskForm from "@/components/TaskForm";

export const metadata = { title: "Add task" };
export default async function NewTaskPage() {
  const user = await requireEmployee();
  return <div><Navigation user={user}/><main className="page"><div className="page-head"><div><div className="eyebrow">Task workspace</div><h1>Create a task</h1><p className="muted">Add a clear goal and schedule time to work on it.</p></div></div><TaskForm/></main></div>;
}
