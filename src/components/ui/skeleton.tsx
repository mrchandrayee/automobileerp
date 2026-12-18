type Props={width?:string|number;height?:string|number;radius?:string;className?:string};
export function Skeleton({width="100%",height=14,radius="8px",className=""}:Props){return <span aria-hidden="true" className={`ui-skeleton ${className}`.trim()} style={{width,height,borderRadius:radius}}/>;}
export function MetricCardSkeleton(){return <div className="metric-card metric-card--skeleton"><Skeleton width="42%" height={11}/><Skeleton width="58%" height={30}/><Skeleton width="70%" height={10}/></div>;}
