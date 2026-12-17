import Link from "next/link";
export default function NotFound(){return <main className="page" style={{textAlign:"center",paddingTop:100}}><div className="eyebrow">404 · Not found</div><h1>We couldn't find that page.</h1><p className="muted">The page may have moved or the link may be incorrect.</p><Link className="btn" href="/">Return home</Link></main>;}
