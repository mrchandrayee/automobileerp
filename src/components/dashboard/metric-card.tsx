import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
type Props={label:string;value:string;change?:string;trend?:"up"|"down"|"flat";icon:LucideIcon;caption?:string;sparkline?:number[];tone?:"teal"|"blue"|"amber"|"rose";detail?:ReactNode};
export function MetricCard({label,value,change,trend="up",icon:Icon,caption,sparkline,tone="teal",detail}:Props){
 const max=Math.max(...(sparkline??[1]),1);
 return <article className={`metric-card metric-card--${tone}`}><div className="metric-card__top"><span className="metric-card__label">{label}</span><span className="metric-card__icon"><Icon size={17}/></span></div><div className="metric-card__value">{value}</div><div className="metric-card__bottom">{change&&<span className={`metric-card__change is-${trend}`}>{trend==="down"?<ArrowDownRight size={13}/>:trend==="flat"?<Minus size={13}/>:<ArrowUpRight size={13}/>} {change}</span>}{caption&&<span className="metric-card__caption">{caption}</span>}</div>{sparkline&&<div className="metric-card__sparkline" aria-hidden="true">{sparkline.map((n,i)=><i key={i} style={{height:`${Math.max(12,n/max*100)}%`}}/>)}</div>}{detail&&<div className="metric-card__detail">{detail}</div>}</article>;
}
