"use client";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowDown, Check, ChevronDown, X } from "lucide-react";
import { DemoRecord, emptyRecord, FormField, formatDate, formatMoney, statusOptionsFor, ModuleDefinition } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function RecordDialog({
  record,
  definition,
  onClose,
  onSave,
}: {
  record: DemoRecord | null;
  definition: ModuleDefinition;
  onClose: () => void;
  onSave: (values: Omit<DemoRecord, "id">) => void;
}) {
  const [values, setValues] = useState<Omit<DemoRecord, "id">>(() => {
    if (!record) {
      const draft = emptyRecord();
      const firstStatus = definition.fields?.find((field) => field.key === "status")?.options?.[0];
      if (firstStatus) draft.status = firstStatus;
      return draft;
    }
    if (!record.id) return emptyRecord();
    const { id, ...draft } = record;
    if (!id) return emptyRecord();
    return draft;
  });

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const formFields = definition.fields ?? [];
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(values);
  };

  return (
    <div className="dialog-backdrop">
      <section
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="record-dialog-title"
      >
        <div className="dialog-header">
          <div>
            <h2 id="record-dialog-title">{record ? "Edit" : "Add"} {definition.singular}</h2>
            <p>Changes are kept in this browser only.</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close dialog">
            <X size={17} />
          </button>
        </div>
        <form className="dialog-form" onSubmit={submit}>
          <div className="form-grid">
            {formFields.map((field) => (
              <FormInput
                field={field}
                key={field.key}
                value={values[field.key]}
                onChange={(value) =>
                  setValues((current) => ({ ...current, [field.key]: value }))
                }
              />
            ))}
          </div>
          <div className="dialog-actions">
            <button className="button secondary" type="button" onClick={onClose}>Cancel</button>
            <button className="button" type="submit">
              <Check size={14} />
              {record ? "Save changes" : `Add ${definition.singular}`}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export function FormInput({
  field,
  value,
  onChange,
}: {
  field: FormField;
  value: string | number;
  onChange: (value: string | number) => void;
}) {
  const className = field.type === "textarea" ? "form-field full" : "form-field";
  const inputValue = String(value ?? "");

  return (
    <div className={className}>
      <label htmlFor={`field-${field.key}`}>{field.label}{field.required ? " *" : ""}</label>
      {field.type === "select" ? (
        <select
          id={`field-${field.key}`}
          value={inputValue}
          onChange={(event) => onChange(event.target.value)}
          required={field.required}
        >
          <option value="" disabled>Select {field.label.toLowerCase()}</option>
          {statusOptionsFor(field).map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : field.type === "textarea" ? (
        <textarea
          id={`field-${field.key}`}
          value={inputValue}
          onChange={(event) => onChange(event.target.value)}
          required={field.required}
        />
      ) : (
        <input
          id={`field-${field.key}`}
          type={field.type}
          value={inputValue}
          min={field.type === "number" ? "0" : undefined}
          step={field.type === "number" ? "0.01" : undefined}
          onChange={(event) =>
            onChange(field.type === "number" ? Number(event.target.value) || 0 : event.target.value)
          }
          required={field.required}
        />
      )}
    </div>
  );
}
