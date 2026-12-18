"use client";
import { useEffect } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
export type ToastItem={id:string;title?:string;message:string;tone?:"success"|"error"|"info"};
export function ToastStack({items,onDismiss}:{items:ToastItem[];onDismiss:(id:string)=>void}){
 useEffect(()=>{const timers=items.map(item=>window.setTimeout(()=>onDismiss(item.id),5000));return()=>timers.forEach(window.clearTimeout)},[items,onDismiss]);
 return <div className="toast-stack" aria-live="polite" aria-relevant="additions removals">{items.map(item=>{const Icon=item.tone==="error"?AlertCircle:item.tone==="success"?CheckCircle2:Info;return <article className={`toast-item toast-item--${item.tone??"info"}`} key={item.id}><Icon size={18}/><div><strong>{item.title??(item.tone==="error"?"Something went wrong":item.tone==="success"?"Saved successfully":"Notice")}</strong><p>{item.message}</p></div><button type="button" onClick={()=>onDismiss(item.id)} aria-label="Dismiss notification"><X size={15}/></button></article>})}</div>;
}
