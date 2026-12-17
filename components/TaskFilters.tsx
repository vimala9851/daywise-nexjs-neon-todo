"use client";

import { useMemo, useState } from "react";

type Task = { id: string; title: string; subject: string; topic: string; status: string; dueDate: string; startTime: string | null; endTime: string | null };

export default function TaskFilters({ tasks }: { tasks: Task[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("ALL");
  const filtered = useMemo(() => tasks.filter(t => {
    const matches = `${t.title} ${t.subject} ${t.topic}`.toLowerCase().includes(query.toLowerCase());
    return matches && (status === "ALL" || t.status === status);
  }), [tasks, query, status]);

  return <div>
    <div className="filterbar">
      <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search title, subject or topic..."/>
      <select value={status} onChange={e=>setStatus(e.target.value)}>
        <option value="ALL">All statuses</option><option value="PENDING">Pending</option><option value="IN_PROGRESS">In progress</option><option value="COMPLETED">Completed</option>
      </select>
    </div>
    <div className="table-wrap"><table><thead><tr><th>Task</th><th>Subject</th><th>Due date</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      {filtered.map(t=><tr key={t.id}><td><strong>{t.title}</strong><div className="task-meta">{t.topic}</div></td><td>{t.subject}</td><td>{t.dueDate}</td><td><span className={`pill ${t.status==="COMPLETED"?"green":t.status==="IN_PROGRESS"?"blue":""}`}>{t.status.replace("_"," ")}</span></td><td><a className="btn secondary small" href={`/tasks/${t.id}/edit`}>Edit</a></td></tr>)}
      {!filtered.length && <tr><td colSpan={5}><div className="empty">No matching tasks.</div></td></tr>}
    </tbody></table></div>
  </div>;
}
