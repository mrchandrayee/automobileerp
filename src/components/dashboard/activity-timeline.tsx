import type { ReactNode } from "react";
import { Check, Circle, Clock3 } from "lucide-react";
export type TimelineItem={id:string;title:string;description?:string;time:string;status?:"done"|"current"|"upcoming";icon?:ReactNode};
export function ActivityTimeline({items,emptyLabel="No recent activity"}:{items:TimelineItem[];emptyLabel?:string}){
 if(!items.length)return <div className="timeline-empty"><Clock3 size={18}/>{emptyLabel}</div>;
 return <ol className="activity-timeline">{items.map((item,index)=><li key={item.id} className={`activity-timeline__item is-${item.status??"done"}`}><span className="activity-timeline__marker">{item.icon??(item.status==="upcoming"?<Circle size={12}/>:item.status==="current"?<Clock3 size={13}/>:<Check size={13}/>)}</span><div className="activity-timeline__content"><strong>{item.title}</strong>{item.description&&<p>{item.description}</p>}</div><time>{item.time}</time></li>)}</ol>;
}
