import Link from "next/link";
import { logoutAction } from "@/lib/actions/auth";

export default function Navigation({ user, admin = false }: { user: { name: string; role: string }; admin?: boolean }) {
  return (
    <header className="topbar">
      <Link className="brand" href={admin ? "/admin" : "/dashboard"}>DAY<span>WISE</span></Link>
      <nav className="navlinks">
        {admin ? <Link href="/admin">Progress overview</Link> : <>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/tasks">My tasks</Link>
          <Link href="/tasks/new">Add task</Link>
        </>}
        <span className="userline">{user.name} <span className="role-tag">{user.role}</span></span>
        <form action={logoutAction}><button className="btn secondary small">Sign out</button></form>
      </nav>
    </header>
  );
}
