import type { ReactNode } from "react";

export function StatusPill({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const tone =
    ["active", "paid", "completed", "closed won", "qualified", "available", "verified", "approved", "disbursed", "delivered", "issued"].some((value) => normalized.includes(value))
      ? "positive"
      : ["overdue", "expired", "lost", "cancelled", "inactive", "rejected"].some((value) => normalized.includes(value))
        ? "negative"
        : ["pending", "scheduled", "new", "invited", "in progress", "reserved", "negotiation", "review", "required", "submitted"].some((value) => normalized.includes(value))
          ? "warning" : "info";
  return <span className={`status-pill ${tone}`}>{status}</span>;
}
