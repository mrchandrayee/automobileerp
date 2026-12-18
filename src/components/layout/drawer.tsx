"use client";
import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
export function Drawer({open,onClose,title,description,children,side="right",width="480px"}:{open:boolean;onClose:()=>void;title:string;description?:string;children:ReactNode;side?:"left"|"right";width?:string}){
 useEffect(()=>{if(!open)return;const old=document.body.style.overflow;document.body.style.overflow="hidden";const key=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose()};window.addEventListener("keydown",key);return()=>{document.body.style.overflow=old;window.removeEventListener("keydown",key)}},[open,onClose]);
 if(!open)return null;
 return <div className="drawer-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><aside className={`drawer drawer--${side}`} style={{width,maxWidth:"100vw"}} role="dialog" aria-modal="true" aria-label={title}><header><div><h2>{title}</h2>{description&&<p>{description}</p>}</div><button type="button" onClick={onClose} aria-label="Close panel"><X size={18}/></button></header><div className="drawer__content">{children}</div></aside></div>;
}
