"use client";
import { Search, X } from "lucide-react";
import type { InputHTMLAttributes } from "react";
export function SearchInput({value,onChange,placeholder="Search…",...props}:InputHTMLAttributes<HTMLInputElement>){
 return <label className="ui-search"><Search size={16}/><input {...props} value={value} onChange={onChange} placeholder={placeholder}/>{value ? <button type="button" aria-label="Clear search" onClick={()=>onChange?.({target:{value:""}} as never)}><X size={14}/></button>:null}</label>;
}
