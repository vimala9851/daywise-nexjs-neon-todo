import { deleteTaskAction, toggleTaskAction } from "@/lib/actions/tasks";

export function TaskStatusForm({ id, status }: { id: string; status: string }) {
  const next = status === "COMPLETED" ? "PENDING" : "COMPLETED";
  return <form action={toggleTaskAction}><input type="hidden" name="id" value={id}/><input type="hidden" name="status" value={next}/><button className="btn secondary small">{status === "COMPLETED" ? "Reopen" : "Complete"}</button></form>;
}

export function DeleteTaskForm({ id }: { id: string }) {
  return <form action={deleteTaskAction}><input type="hidden" name="id" value={id}/><button className="btn danger small">Delete</button></form>;
}
