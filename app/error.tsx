"use client";
export default function ErrorPage({error,reset}:{error:Error&{digest?:string};reset:()=>void}){
  return <main className="page" style={{maxWidth:650}}><div className="card"><div className="eyebrow">Something went wrong</div><h1>We couldn't load this page.</h1><p className="muted">{error.message||"An unexpected error occurred."}</p><button className="btn" onClick={()=>reset()}>Try again</button></div></main>;
}
