import type { HTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
type Props = HTMLAttributes<HTMLElement> & { eyebrow?: string; title?: string; description?: string; action?: ReactNode; accent?: "teal"|"blue"|"amber"|"rose"; interactive?: boolean };
export function PremiumCard({eyebrow,title,description,action,accent="teal",interactive=false,className="",children,...props}:Props){
 return <section className={`premium-card premium-card--${accent} ${interactive?"is-interactive":""} ${className}`.trim()} {...props}>
  {(eyebrow||title||description||action)&&<header className="premium-card__header"><div>{eyebrow&&<span className="premium-card__eyebrow">{eyebrow}</span>}{title&&<h3 className="premium-card__title">{title}</h3>}{description&&<p className="premium-card__description">{description}</p>}</div>{action}</header>}
  <div className="premium-card__body">{children}</div>
 </section>;
}
