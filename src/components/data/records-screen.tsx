"use client";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowUpRight, Download, Edit3, Plus, Search, Trash2 } from "lucide-react";
import { DemoRecord, FormField, formatDate, formatMoney, ModuleDefinition, statusOptionsFor } from "@/lib/demo-data";
import { useEffect } from "react";
import { useEffect } from "react";
import { PageHeading } from "@/components/layout/page-heading";
import { EmptyState } from "@/components/data/empty-state";
import { RecordDialog } from "@/components/data/record-dialog";
import { ConfirmDialog } from "@/components/feedback/confirm-dialog";
import { StatusPill } from "@/components/data/status-pill";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { DataTable } from "@/components/ui/data-table";
import { SummaryCard } from "@/components/dashboard/summary-card";

function formatCell(record: DemoRecord, key: keyof DemoRecord): string {
  const value = record[key];
  if (key === "amount") return formatMoney(Number(value) || 0);
  if (key === "date") return formatDate(String(value ?? ""));
  return String(value ?? "—") || "—";
}

export function RecordsScreen({
  definition,
  records,
  onSave,
  onDelete,
  notify,
}: {
  definition: ModuleDefinition;
  records: DemoRecord[];
  onSave: (record: DemoRecord, isNew: boolean) => void;
  onDelete: (record: DemoRecord) => void;
  notify: (message: ToastMessage) => void;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [category, setCategory] = useState("All types");
  const [serviceTab, setServiceTab] = useState("All");
  const [quickView, setQuickView] = useState("");
  const [page, setPage] = useState(1);
  const [formRecord, setFormRecord] = useState<DemoRecord | null | "new">(null);
  const [deleteRecord, setDeleteRecord] = useState<DemoRecord | null>(null);

  const isService = definition.key === "appointments";
  useEffect(() => {
    const syncQuickView = () => {
      const nextView = new URLSearchParams(window.location.hash.slice(1)).get("view") ?? "";
      setQuickView(nextView);
      setPage(1);
    };
    syncQuickView();
    window.addEventListener("hashchange", syncQuickView);
    return () => window.removeEventListener("hashchange", syncQuickView);
  }, [definition.key]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return records.filter((record) => {
      const matchesQuery =
        !normalizedQuery ||
        Object.values(record).some((value) =>
          String(value).toLowerCase().includes(normalizedQuery),
        );
      const selectedStatus = isService ? serviceTab : status;
      const matchesStatus =
        selectedStatus === "All" ||
        selectedStatus === "All statuses" ||
        record.status === selectedStatus;
      const matchesQuickView =
        definition.key === "leads"
          ? quickView === "new"
            ? record.status === "New"
            : quickView === "hot"
              ? ["Qualified", "Negotiation"].includes(record.status)
              : quickView === "follow-ups"
                ? record.status === "Contacted"
                : true
          : definition.key === "sales"
            ? quickView === "pipeline"
              ? !["Closed won", "Closed lost"].includes(record.status)
              : quickView === "quotations"
                ? record.status === "Proposal"
                : quickView === "bookings"
                  ? record.status === "Closed won"
                  : true
            : definition.key === "appointments" && quickView === "test-drives"
              ? record.category === "Test Drive"
            : true;
      const matchesCategory = category === "All types" || record.category === category;
      return matchesQuery && matchesStatus && matchesQuickView && matchesCategory;
    });
  }, [category, definition.key, isService, query, quickView, records, serviceTab, status]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleRecords = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const startCreate = () => setFormRecord("new");
  const handleSave = (values: Omit<DemoRecord, "id">) => {
    const isNew = formRecord === "new";
    if (!isNew && !formRecord) return;
    const record: DemoRecord =
      formRecord === "new"
        ? { ...values, id: `${definition.key ?? "record"}-${window.crypto.randomUUID()}` }
        : { ...values, id: formRecord.id };
    onSave(record, isNew);
    setFormRecord(null);
    notify({ text: `${definition.singular} ${isNew ? "added" : "updated"} in this browser.` });
  };
  const confirmDelete = () => {
    if (!deleteRecord) return;
    onDelete(deleteRecord);
    setDeleteRecord(null);
    notify({ text: `${definition.singular} removed from this demo.` });
  };
  const columns = definition.columns ?? [];
  const categories = [...new Set(records.map((record) => record.category).filter(Boolean))].sort();
  const serviceCounts = {
    total: records.length,
    scheduled: records.filter((record) => record.status === "Scheduled").length,
    completed: records.filter((record) => record.status === "Completed").length,
  };

  return (
    <>
      <PageHeading
        title={definition.title}
        description={definition.description}
        action={
          <Button className="button" type="button" onClick={startCreate}>
            <Plus size={15} />
            {isService ? "New appointment" : `Add ${definition.singular}`}
          </button>
        }
      />

      {isService ? (
        <div className="service-summary">
          <SummaryCard label="Total appointments" value={String(serviceCounts.total)} note="All visits in this demo" icon={Clock3} />
          <SummaryCard label="Scheduled" value={String(serviceCounts.scheduled)} note="Ready for the workshop" icon={BellRing} tone="blue" />
          <SummaryCard label="Completed" value={String(serviceCounts.completed)} note="Service visits finished" icon={Check} tone="gold" />
        </div>
      ) : null}

      <section className="table-card" aria-label={`${definition.title} records`}>
        <div className="table-toolbar">
          <div className="toolbar-filters">
            <label className="ui-search">
              <Search size={15} />
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
                placeholder={definition.searchPlaceholder ?? `Search ${definition.title.toLowerCase()}...`}
                aria-label={`Search ${definition.title.toLowerCase()}`}
              />
            </label>
            {!isService ? (
              <label>
                <span className="sr-only">Filter by status</span>
                <select
                  className="select-control"
                  value={status}
                  onChange={(event) => {
                    setStatus(event.target.value);
                    setQuickView("");
                    setPage(1);
                  }}
                  aria-label="Filter by status"
                >
                  <option>All statuses</option>
                  {(definition.statuses ?? []).map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
            ) : null}
            <label>
              <span className="sr-only">Filter by type</span>
              <select
                className="select-control"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value);
                  setPage(1);
                }}
                aria-label="Filter by type"
              >
                <option>All types</option>
                {categories.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          </div>
        </div>
        {isService ? (
          <div className="service-tabs" role="tablist" aria-label="Appointment status">
            {["Scheduled", "In Progress", "Completed", "All"].map((tab) => (
              <button
                className={`service-tab ${serviceTab === tab ? "active" : ""}`}
                type="button"
                role="tab"
                aria-selected={serviceTab === tab}
                key={tab}
                onClick={() => {
                  setServiceTab(tab);
                  setPage(1);
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        ) : null}
        <div className="table-scroll">
          {visibleRecords.length ? (
            <table className="data-table">
              <thead>
                <tr>
                  {columns.map((column) => <th key={column}>{columnLabel(column)}</th>)}
                  <th><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {visibleRecords.map((record) => (
                  <tr key={record.id}>
                    {columns.map((column) => (
                      <td key={column}>
                        {column === "status" ? (
                          <StatusPill status={record.status} />
                        ) : column === "name" ? (
                          <>
                            <span className="table-primary">{record.name}</span>
                            <span className="table-secondary">{record.id}</span>
                          </>
                        ) : (
                          formatCell(record, column)
                        )}
                      </td>
                    ))}
                    <td>
                      <div className="row-actions">
                        <button
                          className="row-action"
                          type="button"
                          aria-label={`Edit ${record.name}`}
                          onClick={() => setFormRecord(record)}
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          className="row-action delete"
                          type="button"
                          aria-label={`Delete ${record.name}`}
                          onClick={() => setDeleteRecord(record)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <EmptyState
              title={records.length ? "No matching records" : `No ${definition.title.toLowerCase()} yet`}
              description={
                records.length
                  ? "Try a different search or clear the current status filter."
                  : `Add a ${definition.singular} to start building this list.`
              }
            />
          )}
        </div>
        <div className="table-footer">
          <span>
            {filtered.length
              ? `Showing ${(currentPage - 1) * pageSize + 1}–${Math.min(currentPage * pageSize, filtered.length)} of ${filtered.length}`
              : "No results"}
          </span>
          <div className="pagination" aria-label="Pagination">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              <ChevronLeft size={14} />
            </button>
            <button type="button" className="page-current" aria-current="page">{currentPage}</button>
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage >= pageCount}
              onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {formRecord ? (
        <RecordDialog
          key={formRecord === "new" ? "new-record" : formRecord.id}
          record={formRecord === "new" ? null : formRecord}
          definition={definition}
          onClose={() => setFormRecord(null)}
          onSave={handleSave}
        />
      ) : null}
      {deleteRecord ? (
        <ConfirmDialog
          title={`Delete ${deleteRecord.name}?`}
          description="This removes the record from this browser's demo data. This action cannot be undone."
          onCancel={() => setDeleteRecord(null)}
          onConfirm={confirmDelete}
        />
      ) : null}
    </>
  );
}

function columnLabel(key: keyof DemoRecord): string {
  const labels: Partial<Record<keyof DemoRecord, string>> = {
    name: "Name",
    category: "Type",
    contact: "Contact",
    phone: "Phone",
    status: "Status",
    date: "Date",
    amount: "Amount",
    vehicle: "Vehicle / ID",
    dealer: "Dealer / owner",
    details: "Details",
    id: "ID",
  };
  return labels[key] ?? key;
}
