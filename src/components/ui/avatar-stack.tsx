export type AvatarItem={name:string;image?:string;initials?:string;color?:string};
export function AvatarStack({people,max=4,size="md",label="Team members"}:{people:AvatarItem[];max?:number;size?:"sm"|"md"|"lg";label?:string}){
 const shown=people.slice(0,max),remaining=Math.max(0,people.length-shown.length);
 return <div className={`avatar-stack avatar-stack--${size}`} aria-label={label}>{shown.map((p,i)=><span key={p.name} className="avatar-stack__avatar" title={p.name} style={{zIndex:shown.length-i,background:p.color}}>{p.image?<span aria-hidden="true" style={{width:"100%",height:"100%",backgroundImage:`url(${p.image})`,backgroundSize:"cover",backgroundPosition:"center"}}/>:p.initials??p.name.split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase()}</span>)}{remaining>0&&<span className="avatar-stack__more">+{remaining}</span>}</div>;
}
