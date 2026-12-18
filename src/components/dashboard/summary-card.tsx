"use client";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function SummaryCard({
  label,
  value,
  note,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  note: ReactNode;
  icon: LucideIcon;
  tone?: "gold" | "blue" | "red";
}) {
  return (
    <article className="summary-card">
      <div className="summary-top">
        <span className="summary-label">{label}</span>
        <span className={`summary-icon ${tone ?? ""}`}>
          <Icon size={16} strokeWidth={1.8} />
        </span>
      </div>
      <div className="summary-value">{value}</div>
      <div className="summary-foot">{note}</div>
    </article>
  );
}
