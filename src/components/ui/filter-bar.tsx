"use client";
import { Filter, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
export function FilterBar({children,onReset,activeCount=0,label="Filters"}:{children:ReactNode;onReset?:()=>void;activeCount?:number;label?:string}){
 return <div className="filter-bar"><div className="filter-bar__label"><Filter size={15}/><span>{label}</span>{activeCount>0&&<b>{activeCount}</b>}</div><div className="filter-bar__fields">{children}</div>{onReset&&<button type="button" className="filter-bar__reset" onClick={onReset}><RotateCcw size={13}/> Reset</button>}</div>;
}
