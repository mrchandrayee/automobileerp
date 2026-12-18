import type { ReactNode } from "react";
export function SectionHeading({title,description,eyebrow,action}:{title:string;description?:string;eyebrow?:string;action?:ReactNode}){
 return <div className="section-heading">{<div>{eyebrow&&<span className="section-heading__eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description&&<p>{description}</p>}</div>}{action&&<div className="section-heading__action">{action}</div>}</div>;
}
