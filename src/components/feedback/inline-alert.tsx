import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, ShieldAlert, X } from "lucide-react";
type Props={tone?:"info"|"success"|"warning"|"danger";title?:string;children:ReactNode;onDismiss?:()=>void};
export function InlineAlert({tone="info",title,children,onDismiss}:Props){
 const Icon=tone==="success"?CheckCircle2:tone==="warning"?ShieldAlert:tone==="danger"?AlertCircle:Info;
 return <div className={`inline-alert inline-alert--${tone}`} role={tone==="danger"?"alert":"status"}><Icon size={17}/><div className="inline-alert__copy">{title&&<strong>{title}</strong>}<div>{children}</div></div>{onDismiss&&<button type="button" aria-label="Dismiss" onClick={onDismiss}><X size={15}/></button>}</div>;
}
