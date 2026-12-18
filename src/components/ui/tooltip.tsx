import type { ReactNode } from "react";
export function Tooltip({label,children,side="top"}:{label:string;children:ReactNode;side?:"top"|"bottom"|"left"|"right"}){return <span className={`ui-tooltip ui-tooltip--${side}`}><span className="ui-tooltip__trigger">{children}</span><span role="tooltip" className="ui-tooltip__content">{label}</span></span>}
