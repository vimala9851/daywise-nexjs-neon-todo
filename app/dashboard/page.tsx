export default function DashboardPage() {
  return <main className="page-head" style={{maxWidth:1180,margin:"28px auto 0",padding:"0 24px"}}>
    <div><div className="eyebrow">Your workspace</div><h1>Good to see you.</h1><p className="muted">Plan your learning, stay consistent and track your progress.</p></div>
    <a className="btn" href="/tasks/new">+ Add a task</a>
  </main>;
}
