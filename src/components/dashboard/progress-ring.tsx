type Props={value:number;size?:number;stroke?:number;label?:string;caption?:string};
export function ProgressRing({value,size=92,stroke=8,label,caption}:Props){
 const safe=Math.max(0,Math.min(100,value)),radius=(size-stroke)/2,circumference=2*Math.PI*radius;
 return <div className="progress-ring" style={{width:size,height:size}}><svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${label??"Progress"}: ${safe}%`}><circle className="progress-ring__track" cx={size/2} cy={size/2} r={radius} strokeWidth={stroke}/><circle className="progress-ring__value" cx={size/2} cy={size/2} r={radius} strokeWidth={stroke} strokeDasharray={circumference} strokeDashoffset={circumference*(1-safe/100)}/></svg><span className="progress-ring__center"><b>{safe}%</b>{caption&&<small>{caption}</small>}</span></div>;
}
