"use client";
import { FileText } from "lucide-react";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="empty-state">
      <div>
        <span className="empty-state-icon"><FileText size={17} /></span>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
    </div>
  );
}
