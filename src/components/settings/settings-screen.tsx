"use client";
export interface WorkspaceSettings { businessName: string; weeklySummary: boolean; serviceReminders: boolean; }
export type WorkspaceSettings = { businessName: string; weeklySummary: boolean; serviceReminders: boolean };
type ToastMessage = { text: string; kind?: "success" | "error" };
import { useState } from "react";
import { Building2, Check, ChevronDown, Download, RotateCcw, ShieldCheck, ToggleLeft } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";

export function SettingsScreen({
  settings,
  onChange,
  onSave,
  onReset,
  notify,
}: {
  settings: WorkspaceSettings;
  onChange: (settings: WorkspaceSettings) => void;
  onSave: () => void;
  onReset: () => void;
  notify: (message: ToastMessage) => void;
}) {
  const [section, setSection] = useState("Workspace");
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <>
      <PageHeading title="Settings" description="A few local preferences for this browser demo." />
      <div className="settings-layout">
        <aside className="panel settings-menu">
          <h3>Preferences</h3>
          {["Workspace", "Notifications", "Demo data"].map((item) => (
            <button
              className={`settings-menu-item ${section === item ? "active" : ""}`}
              key={item}
              type="button"
              onClick={() => setSection(item)}
            >
              {item === "Workspace" ? <Gauge size={14} /> : item === "Notifications" ? <BellRing size={14} /> : <Download size={14} />}
              {item}
            </button>
          ))}
        </aside>
        <section className="panel settings-panel">
          {section === "Workspace" ? (
            <>
              <h2>Workspace details</h2>
              <p>These preferences stay on this device only.</p>
              <div className="settings-form">
                <div className="form-field">
                  <label htmlFor="business-name">Workspace name</label>
                  <input
                    id="business-name"
                    value={settings.businessName}
                    onChange={(event) => onChange({ ...settings, businessName: event.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="currency-display">Currency display</label>
                  <select id="currency-display" className="input-control" value="USD" disabled>
                    <option value="USD">USD · US Dollar (demo)</option>
                  </select>
                </div>
                <div className="dialog-actions">
                  <button className="button" type="button" onClick={onSave}><Check size={14} />Save preferences</button>
                </div>
              </div>
            </>
          ) : section === "Notifications" ? (
            <>
              <h2>Notification preferences</h2>
              <p>These are visual preferences only; this demo does not send notifications.</p>
              <div className="settings-form">
                <div className="setting-row">
                  <div>
                    <div className="setting-title">Weekly activity summary</div>
                    <div className="setting-description">Show a local reminder for a weekly review.</div>
                  </div>
                  <button
                    className="switch"
                    type="button"
                    role="switch"
                    aria-label="Weekly activity summary"
                    aria-checked={settings.weeklySummary}
                    onClick={() => onChange({ ...settings, weeklySummary: !settings.weeklySummary })}
                  />
                </div>
                <div className="setting-row">
                  <div>
                    <div className="setting-title">Service follow-up reminders</div>
                    <div className="setting-description">Keep service follow-ups visible in the demo.</div>
                  </div>
                  <button
                    className="switch"
                    type="button"
                    role="switch"
                    aria-label="Service follow-up reminders"
                    aria-checked={settings.serviceReminders}
                    onClick={() => onChange({ ...settings, serviceReminders: !settings.serviceReminders })}
                  />
                </div>
                <div className="dialog-actions">
                  <button className="button" type="button" onClick={onSave}><Check size={14} />Save preferences</button>
                </div>
              </div>
            </>
          ) : (
            <>
              <h2>Reset local demo data</h2>
              <p>Restore the original sample records and local preferences on this device.</p>
              <div className="storage-warning">
                <CircleHelp size={15} />
                Changes made in the demo will be replaced. No data is sent to a server.
              </div>
              <button className="button secondary" type="button" onClick={() => setConfirmReset(true)}>
                <ArrowDown size={14} />Restore sample data
              </button>
            </>
          )}
        </section>
      </div>
      {confirmReset ? (
        <ConfirmDialog
          title="Restore the sample workspace?"
          description="All local edits will be replaced with the original demo records."
          confirmLabel="Restore sample data"
          onCancel={() => setConfirmReset(false)}
          onConfirm={() => {
            setConfirmReset(false);
            onReset();
            notify({ text: "Sample records restored in this browser." });
          }}
        />
      ) : null}
    </>
  );
}
