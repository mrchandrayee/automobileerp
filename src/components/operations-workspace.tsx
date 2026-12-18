"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  CarFront,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Gauge,
  LogOut,
  Menu,
  Settings2,
  ShieldCheck,
  TrendingUp,
  UsersRound,
  Wrench,
  X,
} from "lucide-react";
import {
  startTransition,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  auxiliaryModules,
  DemoRecord,
  initialRecords,
  ModuleDefinition,
  modules,
  navigation,
  RecordCollections,
  RecordKey,
  Role,
} from "@/lib/demo-data";
import { AnalyticsScreen } from "@/components/analytics/analytics-screen";
import { LoginScreen } from "@/components/auth/login-screen";
import { DashboardScreen } from "@/components/dashboard/dashboard-screen";
import { RecordsScreen } from "@/components/data/records-screen";
import { HelpScreen } from "@/components/help/help-screen";
import { SettingsScreen } from "@/components/settings/settings-screen";
import type { WorkspaceSettings } from "@/components/settings/settings-screen";

const dataStorageKey = "axleops-demo-records-v1";
const settingsStorageKey = "axleops-demo-settings-v1";
const roleStorageKey = "axleops-demo-role-v1";

const defaultSettings: WorkspaceSettings = {
  businessName: "Northline Motors",
  weeklySummary: true,
  serviceReminders: true,
};

const recordKeys = Object.keys(initialRecords) as RecordKey[];
const roles: Role[] = ["Admin", "Manager", "Sales", "Bank Agent", "Insurance Agent", "Technician"];
const roleNavigation: Record<Role, string[]> = {
  Admin: navigation.flatMap((group) => group.items.map((item) => item.route)),
  Manager: navigation.flatMap((group) => group.items.map((item) => item.route)),
  Sales: ["/", "/leads", "/sales", "/customers", "/inventory", "/bookings", "/documents", "/settings", "/help"],
  Technician: ["/", "/service", "/service/history", "/service/warranty", "/settings", "/help"],
  "Bank Agent": ["/", "/loans", "/documents", "/settings", "/help"],
  "Insurance Agent": ["/", "/insurance", "/documents", "/settings", "/help"],
};

function isDemoRecord(value: unknown): value is DemoRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.name === "string" &&
    typeof record.category === "string" &&
    typeof record.status === "string" &&
    typeof record.date === "string" &&
    typeof record.amount === "number" &&
    typeof record.contact === "string" &&
    typeof record.phone === "string" &&
    typeof record.vehicle === "string" &&
    typeof record.dealer === "string" &&
    typeof record.details === "string"
  );
}

function isRecordCollections(value: unknown): value is RecordCollections {
  if (!value || typeof value !== "object") return false;
  const collections = value as Record<string, unknown>;
  return recordKeys.every(
    (key) =>
      Array.isArray(collections[key]) &&
      collections[key].every(isDemoRecord),
  );
}

function isWorkspaceSettings(value: unknown): value is WorkspaceSettings {
  if (!value || typeof value !== "object") return false;
  const settings = value as Record<string, unknown>;
  return (
    typeof settings.businessName === "string" &&
    typeof settings.weeklySummary === "boolean" &&
    typeof settings.serviceReminders === "boolean"
  );
}

function getTitle(path: string): string {
  if (path === "/") return "Dashboard";
  if (path === "/login") return "Welcome";
  const item = [...modules, ...auxiliaryModules].find((module) => module.route === path);
  return item?.title ?? "Workspace";
}

function AppNavigation({
  currentPath,
  role,
  businessName,
  onNavigate,
  onExit,
}: {
  currentPath: string;
  role: Role;
  businessName: string;
  onNavigate: () => void;
  onExit: () => void;
}) {
  const [expandedSections, setExpandedSections] = useState({ leads: true, sales: true, service: true });
  const allowedRoutes = new Set(roleNavigation[role]);
  const visibleNavigation = navigation
    .map((group) => ({ ...group, items: group.items.filter((item) => allowedRoutes.has(item.route)) }))
    .filter((group) => group.items.length > 0);
  const adminSubmenus = {
    leads: [
      { label: "All Leads", href: "/leads#view=all" },
      { label: "New Leads", href: "/leads#view=new" },
      { label: "Hot Leads", href: "/leads#view=hot" },
      { label: "Follow-Ups", href: "/leads#view=follow-ups" },
    ],
    sales: [
      { label: "Sales Pipeline", href: "/sales#view=pipeline" },
      { label: "Test Drives", href: "/service#view=test-drives" },
      { label: "Quotations", href: "/sales#view=quotations" },
      { label: "Bookings", href: "/sales#view=bookings" },
    ],
    service: [
      { label: "Appointments", href: "/service" },
      { label: "Service History", href: "/service/history" },
      { label: "Warranty", href: "/service/warranty" },
    ],
  };

  return (
    <>
      <div className="brand-lockup">
        <span className="brand-mark"><CarFront size={20} strokeWidth={2} /></span>
        <div>
          <div className="brand-name">AxleOps</div>
          <span className="brand-caption">{businessName || "Operations workspace"}</span>
        </div>
        <button className="sidebar-close" type="button" onClick={onNavigate} aria-label="Close navigation">
          <X size={17} />
        </button>
      </div>
      <nav className="navigation" aria-label="Main navigation">
        {role === "Admin" || role === "Manager" ? (
          <div className="admin-navigation">
            <Link
              className={`nav-link ${currentPath === "/" ? "active" : ""}`}
              href="/"
              aria-current={currentPath === "/" ? "page" : undefined}
              onClick={onNavigate}
            >
              <Gauge size={16} strokeWidth={1.8} />
              <span>Dashboard</span>
            </Link>
            {([
              { key: "leads", label: "Leads Management", icon: UsersRound, items: adminSubmenus.leads },
              { key: "sales", label: "Sales Management", icon: TrendingUp, items: adminSubmenus.sales },
            ] as const).map((group) => {
              const isExpanded = expandedSections[group.key];
              const Icon = group.icon;
              return (
                <section className="admin-nav-section" key={group.key}>
                  <button
                    className="nav-link nav-parent"
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`admin-submenu-${group.key}`}
                    onClick={() =>
                      setExpandedSections((current) => ({ ...current, [group.key]: !current[group.key] }))
                    }
                  >
                    <span className="nav-parent-main"><Icon size={16} strokeWidth={1.8} />{group.label}</span>
                    <ChevronDown className={isExpanded ? "nav-chevron expanded" : "nav-chevron"} size={14} />
                  </button>
                  {isExpanded ? (
                    <div className="nav-submenu" id={`admin-submenu-${group.key}`}>
                      {group.items.map((item) => {
                        const active = currentPath === item.href;
                        return (
                          <Link
                            className={`nav-sub-link ${active ? "active" : ""}`}
                            href={item.href}
                            key={item.label}
                            aria-current={active ? "page" : undefined}
                            onClick={onNavigate}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </section>
              );
            })}
            {[
              { label: "Customers", href: "/customers", icon: UsersRound },
              { label: "Vehicle Inventory", href: "/inventory", icon: CarFront },
              { label: "Loan Applications", href: "/loans", icon: ShieldCheck },
              { label: "Insurance", href: "/insurance", icon: ShieldCheck },
              { label: "Bookings & Delivery", href: "/bookings", icon: CarFront },
              { label: "Document Centre", href: "/documents", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              const active = currentPath === item.href;
              return (
                <Link
                  className={`nav-link ${active ? "active" : ""}`}
                  href={item.href}
                  key={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                >
                  <Icon size={16} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            {role === "Manager" ? (
              <>
                <section className="admin-nav-section" key="service">
                  <button
                    className="nav-link nav-parent"
                    type="button"
                    aria-expanded={expandedSections.service}
                    aria-controls="admin-submenu-service"
                    onClick={() =>
                      setExpandedSections((current) => ({ ...current, service: !current.service }))
                    }
                  >
                    <span className="nav-parent-main"><Wrench size={16} strokeWidth={1.8} />Service &amp; After-Sales</span>
                    <ChevronDown className={expandedSections.service ? "nav-chevron expanded" : "nav-chevron"} size={14} />
                  </button>
                  {expandedSections.service ? (
                    <div className="nav-submenu" id="admin-submenu-service">
                      {adminSubmenus.service.map((item) => {
                        const active = currentPath === item.href;
                        return (
                          <Link
                            className={`nav-sub-link ${active ? "active" : ""}`}
                            href={item.href}
                            key={item.label}
                            aria-current={active ? "page" : undefined}
                            onClick={onNavigate}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </section>
                {modules.slice(7, 10).concat(modules.slice(10)).map((item) => {
                  const Icon = item.icon;
                  const active = currentPath === item.route;
                  return (
                    <Link
                      className={`nav-link ${active ? "active" : ""}`}
                      href={item.route}
                      key={item.route}
                      aria-current={active ? "page" : undefined}
                      onClick={onNavigate}
                    >
                      <Icon size={16} strokeWidth={1.8} />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </>
            ) : null}
            {[
              { label: "Settings", href: "/settings", icon: Settings2 },
              { label: "Help", href: "/help", icon: CircleHelp },
            ].map((item) => {
              const Icon = item.icon;
              const active = currentPath === item.href;
              return (
                <Link
                  className={`nav-link ${active ? "active" : ""}`}
                  href={item.href}
                  key={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                >
                  <Icon size={16} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ) : visibleNavigation.map((group) => (
          <div className="nav-group" key={group.label}>
            <p className="nav-section-label">{group.label}</p>
            {group.items.map((item) => {
              const active =
                currentPath === item.route ||
                (item.route !== "/" && currentPath.startsWith(`${item.route}/`));
              const Icon = item.icon;
              return (
                <Link
                  className={`nav-link ${active ? "active" : ""}`}
                  href={item.route}
                  key={item.route}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                >
                  <Icon size={16} strokeWidth={1.8} />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <p className="local-note">
          <ShieldCheck size={14} />
          Local demo only. Data stays in this browser.
        </p>
        <button
          className="profile-button"
          type="button"
          onClick={onExit}
          aria-label="Exit demo and return to sign in"
        >
          <span className="avatar">{role.slice(0, 1)}</span>
          <span className="profile-copy">
            <span className="role-name">{role} demo</span>
            <span className="role-caption">Local workspace</span>
          </span>
          <LogOut size={14} style={{ marginLeft: "auto", color: "#899698" }} />
        </button>
      </div>
    </>
  );
}

export function OperationsWorkspace({ pathname }: { pathname: string }) {
  const router = useRouter();
  const [records, setRecords] = useState<RecordCollections>(initialRecords);
  const [settings, setSettings] = useState<WorkspaceSettings>(defaultSettings);
  const [role, setRole] = useState<Role>("Manager");
  const [storageWarning, setStorageWarning] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; error: boolean } | null>(null);
  const toastTimer = useRef<number | null>(null);

  const notify = useCallback((message: { text: string; kind?: "success" | "error" }) => {
    setToast({ text: message.text, error: message.kind === "error" });
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    try {
      const savedRecords = window.localStorage.getItem(dataStorageKey);
      if (savedRecords) {
        const parsed: unknown = JSON.parse(savedRecords);
        if (isRecordCollections(parsed)) {
          startTransition(() => setRecords(parsed));
        } else {
          startTransition(() =>
            setStorageWarning("Saved demo records were incomplete. The sample data is loaded instead."),
          );
        }
      }

      const savedSettings = window.localStorage.getItem(settingsStorageKey);
      if (savedSettings) {
        const parsed: unknown = JSON.parse(savedSettings);
        if (isWorkspaceSettings(parsed)) {
          startTransition(() => setSettings(parsed));
        } else {
          startTransition(() =>
            setStorageWarning("Saved preferences could not be read. Default preferences are shown."),
          );
        }
      }

      const savedRole = window.localStorage.getItem(roleStorageKey);
      const savedRoleValue = roles.find((item) => item === savedRole);
      if (savedRoleValue) startTransition(() => setRole(savedRoleValue));
    } catch {
      startTransition(() =>
        setStorageWarning("Browser storage is unavailable. Changes may not persist after you leave."),
      );
    }

    return () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const persistRecords = (nextRecords: RecordCollections) => {
    try {
      window.localStorage.setItem(dataStorageKey, JSON.stringify(nextRecords));
    } catch {
      setStorageWarning("Browser storage is unavailable. Changes are only kept until this page is closed.");
    }
  };

  const currentTitle = getTitle(pathname);
  const allowedRoutes = new Set(roleNavigation[role]);

  const chooseRole = (selectedRole: Role) => {
    setRole(selectedRole);
    try {
      window.localStorage.setItem(roleStorageKey, selectedRole);
    } catch {
      setStorageWarning("This browser could not save the selected demo role.");
    }
    router.push("/");
  };

  const changeRecords = (key: RecordKey, record: DemoRecord, isNew: boolean) => {
    const nextRecords: RecordCollections = {
      ...records,
      [key]: isNew
        ? [record, ...records[key]]
        : records[key].map((item) => (item.id === record.id ? record : item)),
    };
    setRecords(nextRecords);
    persistRecords(nextRecords);
  };

  const deleteRecord = (key: RecordKey, record: DemoRecord) => {
    const nextRecords: RecordCollections = {
      ...records,
      [key]: records[key].filter((item) => item.id !== record.id),
    };
    setRecords(nextRecords);
    persistRecords(nextRecords);
  };

  const updateSettings = (nextSettings: WorkspaceSettings) => {
    setSettings(nextSettings);
    try {
      window.localStorage.setItem(settingsStorageKey, JSON.stringify(nextSettings));
    } catch {
      setStorageWarning("Browser storage is unavailable. Preference changes may not persist.");
    }
  };

  const resetDemo = () => {
    setRecords(initialRecords);
    setSettings(defaultSettings);
    setRole("Manager");
    try {
      window.localStorage.setItem(dataStorageKey, JSON.stringify(initialRecords));
      window.localStorage.setItem(settingsStorageKey, JSON.stringify(defaultSettings));
      window.localStorage.removeItem(roleStorageKey);
    } catch {
      setStorageWarning("The sample data was reset on screen, but some browser preferences could not be cleared.");
    }
  };

  if (pathname === "/login") {
    return <LoginScreen onChooseRole={chooseRole} />;
  }

  const definition: ModuleDefinition | undefined = [...modules, ...auxiliaryModules].find(
    (module) => module.route === pathname,
  );
  const isKnownPath =
    (pathname === "/" ||
      pathname === "/settings" ||
      pathname === "/help" ||
      pathname === "/analytics" ||
      Boolean(definition?.key)) && allowedRoutes.has(pathname);

  let screen: ReactNode;
  if (pathname === "/") {
    screen = <DashboardScreen records={records} role={role} />;
  } else if (pathname === "/analytics") {
    screen = <AnalyticsScreen records={records} />;
  } else if (pathname === "/settings") {
    screen = (
      <SettingsScreen
        settings={settings}
        onChange={updateSettings}
        onSave={() => notify({ text: "Workspace preferences saved in this browser." })}
        onReset={resetDemo}
        notify={notify}
      />
    );
  } else if (pathname === "/help") {
    screen = <HelpScreen />;
  } else if (definition?.key) {
    const key = definition.key;
    screen = (
      <RecordsScreen
        key={pathname}
        definition={definition}
        records={records[key]}
        onSave={(record, isNew) => changeRecords(key, record, isNew)}
        onDelete={(record) => deleteRecord(key, record)}
        notify={notify}
      />
    );
  } else {
    screen = (
      <div className="not-found">
        <div>
          <h1>This page isn’t in the demo</h1>
          <p>Choose an area from the navigation to continue.</p>
          <Link className="button" href="/">Go to dashboard</Link>
        </div>
      </div>
    );
  }

  if (!isKnownPath) {
    return <div className="app-shell">{screen}</div>;
  }

  return (
    <div className="app-shell">
      {mobileMenuOpen ? (
        <button
          className="mobile-overlay"
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
        />
      ) : null}
      <aside className={`sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <AppNavigation
          currentPath={pathname}
          role={role}
          businessName={settings.businessName}
          onNavigate={() => setMobileMenuOpen(false)}
          onExit={() => router.push("/login")}
        />
      </aside>
      <div className="main-column">
      {role === "Sales" ? (
        <div className="workspace-role-note"><ShieldCheck size={14}/> Sales workspace · customer follow-ups and bookings</div>
      ) : null}
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              type="button"
              aria-label="Open navigation"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={17} />
            </button>
            <div className="breadcrumbs">
              <span>Workspace</span>
              <ChevronRight size={13} />
              <strong>{currentTitle}</strong>
            </div>
          </div>
          <div className="topbar-actions">
            <span className="header-date"><CalendarDays size={14} />Local demo</span>
            <button
              className="icon-button topbar-notification"
              type="button"
              aria-label="Show demo notifications"
              onClick={() =>
                notify({
                  text:
                    settings.serviceReminders && settings.weeklySummary
                      ? "You’re all caught up. Reminder settings are local demo preferences."
                      : "No new demo notifications.",
                })
              }
            >
              <Bell size={16} />
              <span className="notification-dot" />
            </button>
            <label className="role-switcher-wrap">
              <span className="sr-only">Switch demo role view</span>
              <select
                className="select-control role-switcher"
                aria-label="Switch demo role view"
                value={role}
                onChange={(event) => {
                  const selectedRole = roles.find((item) => item === event.target.value);
                  if (selectedRole) chooseRole(selectedRole);
                }}
              >
                {roles.map((item) => <option key={item} value={item}>{item} role</option>)}
              </select>
            </label>
          </div>
        </header>
        <main className="content-wrap">
          {storageWarning ? (
            <div className="storage-warning" role="status">
              <CircleHelp size={15} />{storageWarning}
            </div>
          ) : null}
          {screen}
          <footer className="login-footnote">
            AxleOps is an independent frontend demo · no source-product services are connected
            <Link href="/help" className="text-button" style={{ marginLeft: 8 }}>
              Demo notes <ArrowUpRight size={12} />
            </Link>
          </footer>
        </main>
      </div>
      {toast ? (
        <div className={`toast ${toast.error ? "error" : ""}`} role="status" aria-live="polite">
          {toast.error ? <CircleHelp size={16} /> : <ShieldCheck size={16} />}
          {toast.text}
        </div>
      ) : null}
    </div>
  );
}

