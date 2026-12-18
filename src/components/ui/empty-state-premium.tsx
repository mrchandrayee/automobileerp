import type { ReactNode } from "react";
import { SearchX } from "lucide-react";
export function PremiumEmptyState({title,description,action,icon}:{title:string;description:string;action?:ReactNode;icon?:ReactNode}){
 return <div className="premium-empty-state"><span className="premium-empty-state__icon">{icon??<SearchX size={22}/>}</span><h3>{title}</h3><p>{description}</p>{action&&<div>{action}</div>}</div>;
}
