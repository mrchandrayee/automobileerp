"use client";
import { useState, type FormEvent } from "react";
import { ArrowRight, ContactRound, Gauge, ShieldCheck, UsersRound, Wrench, CircleDollarSign, type LucideIcon } from "lucide-react";
import { Role } from "@/lib/demo-data";

export function LoginScreen({
  onChooseRole,
}: {
  onChooseRole: (role: Role) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("Sign-in is not connected in this frontend demo. Choose a local demo role below.");
  };
  const roles: { name: Role; icon: LucideIcon }[] = [
    { name: "Admin", icon: ShieldCheck },
    { name: "Manager", icon: UsersRound },
    { name: "Sales", icon: ContactRound },
    { name: "Technician", icon: Wrench },
    { name: "Bank Agent", icon: CircleDollarSign },
    { name: "Insurance Agent", icon: ShieldCheck },
  ];

  return (
    <main className="login-wrap">
      <section className="login-card">
        <div className="login-brand">
          <span className="brand-mark"><Gauge size={19} /></span>
          <div>
            <div className="brand-name">IAPFSAI</div>
            <span className="brand-caption">Business operations platform</span>
          </div>
        </div>
        <div className="login-heading">
          <h1>Welcome back</h1>
          <p>Sign in to your operations workspace</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <button className="button" type="submit"><ArrowRight size={15} />Sign in</button>
          {message ? <p className="login-error" role="status">{message}</p> : null}
        </form>
        <div className="login-divider">Open local demo</div>
        <div className="role-grid">
          {roles.map(({ name, icon: Icon }) => (
            <button className="role-option" type="button" key={name} onClick={() => onChooseRole(name)}>
              <Icon size={15} strokeWidth={1.9} />{name}
            </button>
          ))}
        </div>
        <p className="login-footnote">
          Choose a demo workspace to preview the relevant dealership, bank or insurance workflow. This is a local prototype; no real authentication or server-side permissions are enabled.
        </p>
      </section>
    </main>
  );
}
