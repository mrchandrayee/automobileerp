"use client";
type Item={label:string;value:string;count?:string|number};
export function SegmentedTabs({items,value,onChange,ariaLabel="View options"}:{items:Item[];value:string;onChange:(value:string)=>void;ariaLabel?:string}){
 return <div className="segmented-tabs" role="tablist" aria-label={ariaLabel}>{items.map(item=><button type="button" role="tab" aria-selected={value===item.value} className={value===item.value?"is-active":""} key={item.value} onClick={()=>onChange(item.value)}>{item.label}{item.count!==undefined&&<span>{item.count}</span>}</button>)}</div>;
}
