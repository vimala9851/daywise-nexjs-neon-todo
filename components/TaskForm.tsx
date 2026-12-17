"use client";

import { useActionState } from "react";
import { createTaskAction, updateTaskAction, type TaskActionState } from "@/lib/actions/tasks";
import SubmitButton from "@/components/SubmitButton";

type Initial = { id?: string; title?: string; subject?: string; topic?: string; description?: string | null; dueDate?: string; startTime?: string | null; endTime?: string | null };

export default function TaskForm({ initial, mode = "create" }: { initial?: Initial; mode?: "create" | "edit" }) {
  const action = mode === "create" ? createTaskAction : updateTaskAction;
  const [state, formAction] = useActionState<TaskActionState, FormData>(action, {});
  return (
    <form action={formAction} className="card form-card">
      {mode === "edit" && <input type="hidden" name="id" value={initial?.id}/>}
      <div className="form-grid">
        <div className="field"><label>Task title</label><input name="title" required defaultValue={initial?.title} placeholder="e.g. Complete SQL joins"/></div>
        <div className="field"><label>Subject</label><select name="subject" required defaultValue={initial?.subject ?? "SQL"}>{["SQL","Python","Java","JavaScript","React.js","Next.js","Excel","Other"].map(x=><option key={x}>{x}</option>)}</select></div>
        <div className="field"><label>Topic</label><input name="topic" required defaultValue={initial?.topic} placeholder="e.g. Window functions"/></div>
        <div className="field"><label>Due date</label><input name="dueDate" type="date" required defaultValue={initial?.dueDate}/></div>
        <div className="field"><label>Start time</label><input name="startTime" type="time" defaultValue={initial?.startTime ?? ""}/></div>
        <div className="field"><label>End time</label><input name="endTime" type="time" defaultValue={initial?.endTime ?? ""}/></div>
      </div>
      <div className="field"><label>Notes</label><textarea name="description" rows={4} defaultValue={initial?.description ?? ""} placeholder="What do you plan to learn or complete?"/></div>
      {state.error && <p className="error">{state.error}</p>}
      {state.success && <p className="success">{state.success}</p>}
      <SubmitButton>{mode === "create" ? "Create task" : "Save changes"}</SubmitButton>
    </form>
  );
}
