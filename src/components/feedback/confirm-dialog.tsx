"use client";
import { useEffect } from "react";
import { AlertTriangle, ArrowDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ConfirmDialog({
  title,
  description,
  confirmLabel = "Delete record",
  onCancel,
  onConfirm,
}: {
  title: string;
  description: string;
  confirmLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onCancel]);

  return (
    <div className="dialog-backdrop">
      <section className="dialog small" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
        <div className="dialog-header">
          <div>
            <h2 id="confirm-title">{title}</h2>
            <p>{description}</p>
          </div>
          <button className="icon-button" type="button" onClick={onCancel} aria-label="Close dialog">
            <X size={17} />
          </button>
        </div>
        <div className="dialog-form">
          <div className="dialog-actions" style={{ marginTop: 0, paddingTop: 0, border: 0 }}>
            <button className="button secondary" type="button" onClick={onCancel}>Cancel</button>
            <button
              className={`button ${confirmLabel === "Delete record" ? "danger" : ""}`}
              type="button"
              onClick={onConfirm}
            >
              {confirmLabel === "Delete record" ? <Trash2 size={14} /> : <ArrowDown size={14} />}
              {confirmLabel}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
