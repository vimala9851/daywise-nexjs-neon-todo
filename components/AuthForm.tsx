"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction, signUpAction, type AuthState } from "@/lib/actions/auth";
import SubmitButton from "@/components/SubmitButton";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const action = mode === "login" ? loginAction : signUpAction;
  const [state, formAction] = useActionState<AuthState, FormData>(action, {});
  return (
    <div className="auth-wrap">
      <aside className="auth-side">
        <div className="brand">DAY<span>WISE</span></div>
        <h1>Make every day count.</h1>
        <p>Plan focused work, track learning progress and build consistent habits with one clear workspace.</p>
      </aside>
      <main className="auth-main">
        <form action={formAction} className="auth-box">
          <div className="eyebrow">Daywise workspace</div>
          <h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2>
          <p className="muted">{mode === "login" ? "Sign in to continue to your workspace." : "Register to start managing your tasks."}</p>
          {mode === "signup" && <div className="field"><label>Full name</label><input name="name" required minLength={2} placeholder="Your name"/></div>}
          <div className="field"><label>Email address</label><input name="email" type="email" required placeholder="you@example.com"/></div>
          <div className="field"><label>Password</label><input name="password" type="password" required minLength={8} placeholder="At least 8 characters"/></div>
          {state.error && <p className="error">{state.error}</p>}
          <SubmitButton>{mode === "login" ? "Sign in" : "Create account"}</SubmitButton>
          <p className="muted" style={{fontSize:13,marginTop:20}}>
            {mode === "login" ? "New here? " : "Already registered? "}
            <Link href={mode === "login" ? "/signup" : "/login"} style={{color:"#8c682e",fontWeight:700}}>{mode === "login" ? "Create an account" : "Sign in"}</Link>
          </p>
        </form>
      </main>
    </div>
  );
}
