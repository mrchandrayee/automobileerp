import type { ReactNode } from "react";
export interface DataColumn<Row>{key:string;label:string;render?:(row:Row)=>ReactNode}
export function DataTable<Row extends {id:string}>({columns,rows,empty="No records found"}:{columns:DataColumn<Row>[];rows:Row[];empty?:string}){
 return <div className="ui-table-wrap"><table className="ui-table"><thead><tr>{columns.map(c=><th key={c.key}>{c.label}</th>)}</tr></thead><tbody>{rows.length?rows.map(row=><tr key={row.id}>{columns.map(c=><td key={c.key}>{c.render?c.render(row):(row as Record<string,unknown>)[c.key] as ReactNode}</td>)}</tr>):<tr><td colSpan={columns.length} className="ui-table-empty">{empty}</td></tr>}</tbody></table></div>;
}
