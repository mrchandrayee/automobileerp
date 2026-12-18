import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
export function QuickActionCard({title,description,icon:Icon,onClick,tone="teal",badge}:{title:string;description:string;icon:LucideIcon;onClick:()=>void;tone?:"teal"|"blue"|"amber"|"rose";badge?:string}){
 return <button type="button" className={`quick-action-card quick-action-card--${tone}`} onClick={onClick}><span className="quick-action-card__icon"><Icon size={19}/></span><span className="quick-action-card__copy"><strong>{title}</strong><small>{description}</small>{badge&&<em>{badge}</em>}</span><ArrowUpRight className="quick-action-card__arrow" size={16}/></button>;
}
