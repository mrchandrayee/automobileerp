"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeDollarSign,
  BellRing,
  Building2,
  CalendarDays,
  CarFront,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  CircleDollarSign,
  Clock3,
  ContactRound,
  Download,
  Edit3,
  FileText,
  Gauge,
  Mail,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  TrendingUp,
  UsersRound,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  DemoRecord,
  emptyRecord,
  formatDate,
  formatMoney,
  ModuleDefinition,
  RecordCollections,
  Role,
  statusOptionsFor,
  FormField,
} from "@/lib/demo-data";

export interface WorkspaceSettings {
  businessName: string;
  weeklySummary: boolean;
  serviceReminders: boolean;
}

interface ToastMessage {
  text: string;
  kind?: "success" | "error";
}

const pageSize = 5;

const moneyShort = (value: number): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">Operations</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function SummaryCard({
  label,
  value,
  note,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  note: React.ReactNode;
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

function TrendChart({ values = [28, 37, 32, 54, 46, 63, 52, 72, 61, 82, 70, 91] }: { values?: number[] }) {
  const width = 620;
  const height = 180;
  const left = 34;
  const right = 10;
  const top = 14;
  const bottom = 25;
  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;
  const points = values.map((value, index) => {
    const x = left + (index / Math.max(values.length - 1, 1)) * chartWidth;
    const y = top + chartHeight - (value / 100) * chartHeight;
    return [x, y] as const;
  });
  const line = points.map(([x, y], index) => `${index ? "L" : "M"}${x},${y}`).join(" ");
  const area = `${line} L${points.at(-1)?.[0] ?? 0},${height - bottom} L${left},${height - bottom} Z`;
  const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  return (
    <div className="chart-area">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Sample monthly sales trend">
        <defs>
          <linearGradient id="sales-area-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0b8177" stopOpacity=".17" />
            <stop offset="100%" stopColor="#0b8177" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((lineIndex) => {
          const y = top + (lineIndex / 3) * chartHeight;
          return (
            <g key={lineIndex}>
              <line x1={left} x2={width - right} y1={y} y2={y} stroke="#edf2f0" strokeDasharray="3 4" />
              <text x="0" y={y + 3} fill="#97a3a4" fontSize="9">
                {["$80k", "$60k", "$40k", "$20k"][lineIndex]}
              </text>
            </g>
          );
        })}
        <path d={area} fill="url(#sales-area-fill)" />
        <path d={line} fill="none" stroke="#0b8177" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
        {points.map(([x, y], index) =>
          index % 2 === 0 ? <circle key={index} cx={x} cy={y} r="3" fill="#fff" stroke="#0b8177" strokeWidth="2" /> : null,
        )}
        {labels.map((label, index) => (
          <text
            key={label}
            x={left + (index / (labels.length - 1)) * chartWidth}
            y={height - 5}
            fill="#97a3a4"
            fontSize="9"
            textAnchor="middle"
          >
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const tone =
    ["active", "paid", "completed", "closed won", "qualified", "available"].some((value) =>
      normalized.includes(value),
    )
      ? "positive"
      : ["overdue", "expired", "lost", "cancelled", "inactive", "paused"].some((value) =>
            normalized.includes(value),
          )
        ? "negative"
        : ["pending", "scheduled", "new", "invited", "in progress", "reserved", "negotiation"].some(
              (value) => normalized.includes(value),
            )
          ? "warning"
          : "info";

  return <span className={`status-pill ${tone}`}>{status}</span>;
}

function DashboardTrendChart() {
  const sales = [45, 52, 48, 62, 55, 68];
  const service = [28, 32, 35, 42, 38, 45];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const x = (index: number) => 38 + (index / (months.length - 1)) * 560;
  const y = (value: number) => 214 - (value / 80) * 195;
  const path = (values: number[]) =>
    values.map((value, index) => `${index ? "L" : "M"}${x(index)},${y(value)}`).join(" ");

  return (
    <div className="chart-area dashboard-chart-area">
      <svg viewBox="0 0 620 248" role="img" aria-label="Illustrative sales and service trend from January to June">
        {[0, 20, 40, 60, 80].map((value) => (
          <g key={value}>
            <line x1="38" x2="600" y1={y(value)} y2={y(value)} stroke="#dce6f4" strokeDasharray="3 4" />
            <text x="5" y={y(value) + 4} fill="#687c98" fontSize="12">{value}</text>
          </g>
        ))}
        <path d={path(sales)} fill="none" stroke="#246cf0" strokeWidth="2.5" />
        <path d={path(service)} fill="none" stroke="#20bf5b" strokeWidth="2.5" />
        {sales.map((value, index) => <circle key={`sales-${index}`} cx={x(index)} cy={y(value)} r="3" fill="white" stroke="#246cf0" strokeWidth="2" />)}
        {service.map((value, index) => <circle key={`service-${index}`} cx={x(index)} cy={y(value)} r="3" fill="white" stroke="#20bf5b" strokeWidth="2" />)}
        {months.map((month, index) => (
          <text key={month} x={x(index)} y="238" fill="#687c98" fontSize="12" textAnchor="middle">{month}</text>
        ))}
      </svg>
    </div>
  );
}

function MonthlyPerformanceChart() {
  const sales = [45, 52, 48, 61, 54, 68];
  const service = [28, 32, 35, 42, 38, 45];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const y = (value: number) => 214 - (value / 80) * 195;

  return (
    <div className="chart-area dashboard-chart-area">
      <svg viewBox="0 0 620 248" role="img" aria-label="Illustrative monthly sales and service performance">
        {[0, 20, 40, 60, 80].map((value) => (
          <g key={value}>
            <line x1="38" x2="608" y1={y(value)} y2={y(value)} stroke="#dce6f4" strokeDasharray="3 4" />
            <text x="5" y={y(value) + 4} fill="#687c98" fontSize="12">{value}</text>
          </g>
        ))}
        {months.map((month, index) => {
          const center = 75 + index * 94;
          return (
            <g key={month}>
              <rect x={center - 24} y={y(sales[index])} width="27" height={214 - y(sales[index])} fill="#246cf0" />
              <rect x={center + 7} y={y(service[index])} width="27" height={214 - y(service[index])} fill="#20bf5b" />
              <text x={center + 3} y="238" fill="#687c98" fontSize="12" textAnchor="middle">{month}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ReferenceDashboardScreen({ records }: { records: RecordCollections }) {
  const month = records.payments.reduce(
    (latest, payment) => payment.date.slice(0, 7) > latest ? payment.date.slice(0, 7) : latest,
    "",
  );
  const revenue = records.payments
    .filter((payment) => payment.status === "Paid" && payment.date.startsWith(month))
    .reduce((total, payment) => total + payment.amount, 0);

  return (
    <>
      <PageHeading
        title="Dashboard"
        description="Welcome to your automotive CRM overview."
      />
      <div className="summary-grid">
        <SummaryCard label="Total Leads" value={String(records.leads.length)} note={<span className="dashboard-change">0% from last month</span>} icon={UsersRound} tone="blue" />
        <SummaryCard label="Total Customers" value={String(records.customers.length)} note={<span className="dashboard-change">0% from last month</span>} icon={TrendingUp} tone="blue" />
        <SummaryCard label="Total Bookings" value={String(records.appointments.length)} note={<span className="dashboard-change">0% from last month</span>} icon={CarFront} tone="blue" />
        <SummaryCard label="Revenue (MTD)" value={moneyShort(revenue)} note={<span className="dashboard-change">0% from last month</span>} icon={CircleDollarSign} tone="blue" />
      </div>
      <div className="dashboard-grid reference-dashboard-grid">
        <section className="chart-card" aria-labelledby="sales-service-trend-heading">
          <div className="panel-heading">
            <h2 id="sales-service-trend-heading">Sales &amp; Service Trend</h2>
          </div>
          <DashboardTrendChart />
          <div className="chart-legend reference-chart-legend">
            <span className="legend-key"><span className="legend-dot dashboard-sales-dot" />Sales</span>
            <span className="legend-key"><span className="legend-dot dashboard-service-dot" />Service</span>
          </div>
        </section>
        <section className="chart-card" aria-labelledby="monthly-performance-heading">
          <div className="panel-heading">
            <h2 id="monthly-performance-heading">Monthly Performance</h2>
          </div>
          <MonthlyPerformanceChart />
          <div className="chart-legend reference-chart-legend">
            <span className="legend-key"><span className="legend-dot dashboard-sales-dot" />Sales</span>
            <span className="legend-key"><span className="legend-dot dashboard-service-dot" />Service</span>
          </div>
        </section>
      </div>
      <p className="login-footnote">Charts are illustrative demo data. Revenue uses paid records from the latest sample month.</p>
    </>
  );
}

export function DashboardScreen({
  records,
  role,
}: {
  records: RecordCollections;
  role: Role;
}) {
  if (role === "Manager") return <ManagerDashboardScreen records={records} />;
  if (role === "Admin" || role === "Sales" || role === "Technician") {
    return <RoleDashboardScreen records={records} role={role} />;
  }
  return <ReferenceDashboardScreen records={records} />;
}

export function RoleDashboardScreen({
  records,
  role,
}: {
  records: RecordCollections;
  role: Exclude<Role, "Manager">;
}) {
  const activeLeads = records.leads.filter((lead) => !["Won", "Lost"].includes(lead.status));
  const openSales = records.sales.filter((sale) => !["Closed won", "Closed lost"].includes(sale.status));
  const wonSales = records.sales.filter((sale) => sale.status === "Closed won");
  const wonSalesValue = wonSales.reduce((total, sale) => total + sale.amount, 0);
  const availableVehicles = records.inventory.filter((vehicle) => vehicle.status === "Available");
  const scheduledAppointments = records.appointments.filter((item) => item.status === "Scheduled");
  const inProgressAppointments = records.appointments.filter((item) => item.status === "In Progress");
  const completedServices = records.history.filter((item) => item.status === "Completed");
  const activeWarranties = records.warranties.filter((item) => item.status === "Active");
  const expiringWarranties = records.warranties.filter((item) => item.status === "Expiring soon");
  const followUpLeads = [...activeLeads].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  const recentSales = [...records.sales].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const upcomingAppointments = [...records.appointments]
    .filter((item) => ["Scheduled", "In Progress"].includes(item.status))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);
  const recentServices = records.history
    .filter((service) => service.status === "Completed")
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  if (role === "Admin") {
    const activeUsers = records.users.filter((user) => user.status === "Active").length;
    const activeDealers = records.dealers.filter((dealer) => dealer.status === "Active").length;
    const totalRecords = Object.values(records).reduce((total, collection) => total + collection.length, 0);
    const sections = [
      { label: "Leads", count: records.leads.length, href: "/leads" },
      { label: "Sales", count: records.sales.length, href: "/sales" },
      { label: "Customers", count: records.customers.length, href: "/customers" },
      { label: "Vehicles", count: records.inventory.length, href: "/inventory" },
      { label: "Appointments", count: records.appointments.length, href: "/service" },
    ];
    const adminLinks = [
      { label: "Manage users & roles", description: "Review the local team directory", href: "/users" },
      { label: "Manage dealer network", description: "Review dealership partners", href: "/dealers" },
      { label: "Workspace settings", description: "Update local preferences", href: "/settings" },
      { label: "Business analytics", description: "View sample performance charts", href: "/analytics" },
    ];

    return (
      <>
        <PageHeading
          title="Admin dashboard"
          description="Workspace health, team access, and dealer network at a glance."
          action={<Link className="button" href="/users"><ShieldCheck size={15} />Manage users</Link>}
        />
        <div className="summary-grid">
          <SummaryCard label="Active users" value={String(activeUsers)} note={`of ${records.users.length} team records`} icon={UsersRound} />
          <SummaryCard label="Active dealers" value={String(activeDealers)} note={`of ${records.dealers.length} dealer records`} icon={Building2} tone="blue" />
          <SummaryCard label="Workspace records" value={String(totalRecords)} note="Across all local modules" icon={Gauge} tone="gold" />
          <SummaryCard label="Closed sales value" value={moneyShort(wonSalesValue)} note={`${wonSales.length} deals marked won`} icon={TrendingUp} tone="red" />
        </div>
        <div className="dashboard-grid">
          <section className="chart-card" aria-labelledby="admin-modules-heading">
            <div className="panel-heading">
              <div><h2 id="admin-modules-heading">Module activity</h2><p>Record counts across core operations</p></div>
              <Link href="/analytics" className="text-button">Analytics <ArrowUpRight size={13} /></Link>
            </div>
            <div className="pipeline-list">
              {sections.map((section) => (
                <Link className="pipeline-row" href={section.href} key={section.label}>
                  <span>{section.label}</span>
                  <div className="pipeline-track"><div className="pipeline-fill" style={{ width: `${(section.count / Math.max(totalRecords, 1)) * 100}%` }} /></div>
                  <span className="pipeline-count">{section.count}</span>
                </Link>
              ))}
            </div>
          </section>
          <section className="panel" aria-labelledby="admin-tools-heading">
            <div className="panel-heading">
              <div><h2 id="admin-tools-heading">Administration</h2><p>Common workspace controls</p></div>
            </div>
            <div className="compact-list">
              {adminLinks.map((item) => (
                <Link className="compact-row" href={item.href} key={item.href}>
                  <div><div className="compact-primary">{item.label}</div><div className="compact-secondary">{item.description}</div></div>
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </section>
        </div>
        <p className="login-footnote">All counts describe local demo records. Admin dashboard views do not enforce permissions.</p>
      </>
    );
  }

  if (role === "Sales") {
    const pipelineValue = openSales.reduce((total, sale) => total + sale.amount, 0);
    const stages = ["Proposal", "Negotiation", "Financing"].map((stage) => ({
      label: stage,
      count: openSales.filter((sale) => sale.status === stage).length,
    }));
    const maxStage = Math.max(...stages.map((stage) => stage.count), 1);

    return (
      <>
        <PageHeading
          title="Sales dashboard"
          description="Your lead pipeline, active deals, and available stock in one place."
          action={<Link className="button" href="/leads"><Plus size={15} />Add a lead</Link>}
        />
        <div className="summary-grid">
          <SummaryCard label="Active leads" value={String(activeLeads.length)} note="Not yet won or lost" icon={UsersRound} />
          <SummaryCard label="Deal pipeline" value={moneyShort(pipelineValue)} note={`${openSales.length} active deals`} icon={TrendingUp} tone="gold" />
          <SummaryCard label="Won sales" value={moneyShort(wonSalesValue)} note={`${wonSales.length} deals closed`} icon={BadgeDollarSign} tone="blue" />
          <SummaryCard label="Available vehicles" value={String(availableVehicles.length)} note="Ready for a customer" icon={Gauge} tone="red" />
        </div>
        <div className="dashboard-grid">
          <section className="chart-card" aria-labelledby="sales-stages-heading">
            <div className="panel-heading">
              <div><h2 id="sales-stages-heading">Active deal stages</h2><p>Open sales opportunities by stage</p></div>
              <Link href="/sales" className="text-button">View sales <ArrowUpRight size={13} /></Link>
            </div>
            <div className="pipeline-list">
              {stages.map((stage) => (
                <div className="pipeline-row" key={stage.label}>
                  <span>{stage.label}</span>
                  <div className="pipeline-track"><div className="pipeline-fill" style={{ width: `${(stage.count / maxStage) * 100}%` }} /></div>
                  <span className="pipeline-count">{stage.count}</span>
                </div>
              ))}
            </div>
            <div className="pipeline-total"><span>Active deal value</span><strong>{formatMoney(pipelineValue)}</strong></div>
          </section>
          <section className="panel" aria-labelledby="sales-followups-heading">
            <div className="panel-heading">
              <div><h2 id="sales-followups-heading">Lead follow-ups</h2><p>Open leads ordered by follow-up date</p></div>
              <Link href="/leads" className="text-button">All leads <ArrowUpRight size={13} /></Link>
            </div>
            <div className="compact-list">
              {followUpLeads.length ? followUpLeads.map((lead) => (
                <Link className="compact-row" href="/leads" key={lead.id}>
                  <div><div className="compact-primary">{lead.name}</div><div className="compact-secondary">{lead.category} · {formatDate(lead.date)}</div></div>
                  <StatusPill status={lead.status} />
                </Link>
              )) : <EmptyState title="No open leads" description="New leads will appear here." />}
            </div>
          </section>
        </div>
        <section className="panel" aria-labelledby="sales-recent-heading">
          <div className="panel-heading">
            <div><h2 id="sales-recent-heading">Recent deals</h2><p>Latest sales activity</p></div>
            <Link href="/sales" className="text-button">All sales <ArrowUpRight size={13} /></Link>
          </div>
          <div className="compact-list">
            {recentSales.length ? recentSales.map((sale) => (
              <Link className="compact-row" href="/sales" key={sale.id}>
                <div><div className="compact-primary">{sale.name}</div><div className="compact-secondary">{sale.contact} · {sale.vehicle}</div></div>
                <div className="compact-meta">{formatMoney(sale.amount)} <StatusPill status={sale.status} /></div>
              </Link>
            )) : <EmptyState title="No sales yet" description="Create a deal to see it here." />}
          </div>
        </section>
        <p className="login-footnote">Sales figures are calculated from sample records stored in this browser.</p>
      </>
    );
  }

  return (
    <>
      <PageHeading
        title="Workshop dashboard"
        description="A clear view of scheduled work, active jobs, and vehicle coverage."
        action={<Link className="button" href="/service"><Plus size={15} />New appointment</Link>}
      />
      <div className="summary-grid">
        <SummaryCard label="Scheduled visits" value={String(scheduledAppointments.length)} note="Awaiting workshop check-in" icon={CalendarDays} />
        <SummaryCard label="Jobs in progress" value={String(inProgressAppointments.length)} note="Currently being worked on" icon={Wrench} tone="gold" />
        <SummaryCard label="Completed services" value={String(completedServices.length)} note="In service history" icon={Check} tone="blue" />
        <SummaryCard label="Expiring warranties" value={String(expiringWarranties.length)} note={`${activeWarranties.length} active coverage records`} icon={ShieldCheck} tone="red" />
      </div>
      <div className="dashboard-grid">
        <section className="panel" aria-labelledby="workshop-queue-heading">
          <div className="panel-heading">
            <div><h2 id="workshop-queue-heading">Workshop queue</h2><p>Scheduled and in-progress appointments</p></div>
            <Link href="/service" className="text-button">All appointments <ArrowUpRight size={13} /></Link>
          </div>
          <div className="compact-list">
            {upcomingAppointments.length ? upcomingAppointments.map((appointment) => (
              <Link className="compact-row" href="/service" key={appointment.id}>
                <div><div className="compact-primary">{appointment.name} · {appointment.vehicle}</div><div className="compact-secondary">{appointment.category} · {formatDate(appointment.date)}</div></div>
                <StatusPill status={appointment.status} />
              </Link>
            )) : <EmptyState title="Workshop queue is clear" description="New appointments will appear here." />}
          </div>
        </section>
        <section className="panel" aria-labelledby="warranty-alerts-heading">
          <div className="panel-heading">
            <div><h2 id="warranty-alerts-heading">Warranty overview</h2><p>Coverage needing attention</p></div>
            <Link href="/service/warranty" className="text-button">View warranties <ArrowUpRight size={13} /></Link>
          </div>
          <div className="compact-list">
            {expiringWarranties.length ? expiringWarranties.slice(0, 4).map((warranty) => (
              <Link className="compact-row" href="/service/warranty" key={warranty.id}>
                <div><div className="compact-primary">{warranty.name}</div><div className="compact-secondary">{warranty.vehicle} · {warranty.category}</div></div>
                <div className="compact-meta">{formatDate(warranty.date)}</div>
              </Link>
            )) : <EmptyState title="No expiring warranties" description="Coverage nearing expiry will appear here." />}
          </div>
        </section>
      </div>
      <section className="panel" aria-labelledby="recent-service-heading">
        <div className="panel-heading">
          <div><h2 id="recent-service-heading">Recent service history</h2><p>Latest completed workshop records</p></div>
          <Link href="/service/history" className="text-button">Full history <ArrowUpRight size={13} /></Link>
        </div>
        <div className="compact-list">
          {recentServices.length ? recentServices.map((service) => (
            <Link className="compact-row" href="/service/history" key={service.id}>
              <div><div className="compact-primary">{service.name} · {service.vehicle}</div><div className="compact-secondary">{service.category} · {formatDate(service.date)}</div></div>
              <StatusPill status={service.status} />
            </Link>
          )) : <EmptyState title="No service history" description="Completed jobs will appear here." />}
        </div>
      </section>
      <p className="login-footnote">Workshop counts and records are local sample data; appointments are not connected to a live scheduler.</p>
    </>
  );
}

export function ManagerDashboardScreen({
  records,
}: {
  records: RecordCollections;
}) {
  const [period, setPeriod] = useState("6 months");
  const openLeads = records.leads.filter((lead) => !["Won", "Lost"].includes(lead.status)).length;
  const availableVehicles = records.inventory.filter((vehicle) => vehicle.status === "Available").length;
  const activeAppointments = records.appointments.filter((appointment) =>
    ["Scheduled", "In Progress"].includes(appointment.status),
  ).length;
  const closedSales = records.sales.filter((sale) => sale.status === "Closed won");
  const salesValue = closedSales.reduce((total, sale) => total + sale.amount, 0);
  const pipelineValue = records.sales
    .filter((sale) => !["Closed won", "Closed lost"].includes(sale.status))
    .reduce((total, sale) => total + sale.amount, 0);

  const pipeline = [
    { label: "New", count: records.leads.filter((lead) => lead.status === "New").length },
    { label: "Contacted", count: records.leads.filter((lead) => lead.status === "Contacted").length },
    { label: "Qualified", count: records.leads.filter((lead) => lead.status === "Qualified").length },
    { label: "Negotiation", count: records.leads.filter((lead) => lead.status === "Negotiation").length },
  ];
  const maxPipeline = Math.max(...pipeline.map((stage) => stage.count), 1);
  const upcoming = [...records.appointments]
    .filter((appointment) => appointment.status !== "Completed" && appointment.status !== "Cancelled")
    .sort((left, right) => left.date.localeCompare(right.date))
    .slice(0, 4);
  const recentLeads = [...records.leads].sort((left, right) => right.date.localeCompare(left.date)).slice(0, 4);

  return (
    <>
      <PageHeading
        title="Good morning, Riley"
        description="Here’s the latest across your dealership workspace."
        action={
          <Link className="button" href="/leads">
            <Plus size={15} />
            Add a lead
          </Link>
        }
      />
      <div className="summary-grid">
        <SummaryCard
          label="Open leads"
          value={String(openLeads)}
          note="Across your current pipeline"
          icon={UsersRound}
        />
        <SummaryCard
          label="Sales this month"
          value={moneyShort(salesValue)}
          note={<><strong>{closedSales.length} deals</strong> marked won</>}
          icon={TrendingUp}
          tone="gold"
        />
        <SummaryCard
          label="Available vehicles"
          value={String(availableVehicles)}
          note="Ready for a customer"
          icon={Gauge}
          tone="blue"
        />
        <SummaryCard
          label="Service appointments"
          value={String(activeAppointments)}
          note="Scheduled or in progress"
          icon={Wrench}
          tone="red"
        />
      </div>

      <div className="dashboard-grid">
        <section className="chart-card" aria-labelledby="revenue-heading">
          <div className="panel-heading">
            <div>
              <h2 id="revenue-heading">Sales overview</h2>
              <p>Illustrative monthly trend · local demo data</p>
            </div>
            <select
              className="select-control"
              aria-label="Sales chart period"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
            >
              <option>6 months</option>
              <option>12 months</option>
            </select>
          </div>
          <TrendChart
            values={
              period === "12 months"
                ? [20, 34, 30, 48, 41, 58, 52, 70, 63, 81, 74, 94]
                : [28, 37, 32, 54, 46, 63, 52, 72, 61, 82, 70, 91]
            }
          />
          <div className="chart-legend">
            <span className="legend-key"><span className="legend-dot" />Sales</span>
          </div>
        </section>
        <section className="chart-card" aria-labelledby="pipeline-heading">
          <div className="panel-heading">
            <div>
              <h2 id="pipeline-heading">Lead pipeline</h2>
              <p>Open opportunities by stage</p>
            </div>
            <Link href="/leads" className="text-button">View leads <ArrowUpRight size={13} /></Link>
          </div>
          <div className="pipeline-list">
            {pipeline.map((stage) => (
              <div className="pipeline-row" key={stage.label}>
                <span>{stage.label}</span>
                <div className="pipeline-track">
                  <div className="pipeline-fill" style={{ width: `${(stage.count / maxPipeline) * 100}%` }} />
                </div>
                <span className="pipeline-count">{stage.count}</span>
              </div>
            ))}
          </div>
          <div className="pipeline-total">
            <span>Active deal value</span>
            <strong>{formatMoney(pipelineValue)}</strong>
          </div>
        </section>
      </div>

      <div className="lower-grid">
        <section className="panel" aria-labelledby="appointments-heading">
          <div className="panel-heading">
            <div>
              <h2 id="appointments-heading">Upcoming service</h2>
              <p>Next visits across your locations</p>
            </div>
            <Link href="/service" className="text-button">View calendar <ArrowUpRight size={13} /></Link>
          </div>
          <div className="compact-list">
            {upcoming.length ? (
              upcoming.map((appointment) => (
                <Link className="compact-row" href="/service" key={appointment.id}>
                  <div>
                    <div className="compact-primary">{appointment.name}</div>
                    <div className="compact-secondary">{appointment.vehicle} · {appointment.category}</div>
                  </div>
                  <div className="compact-meta">{formatDate(appointment.date)}</div>
                </Link>
              ))
            ) : (
              <EmptyState title="No upcoming visits" description="New appointments will appear here." />
            )}
          </div>
        </section>
        <section className="panel" aria-labelledby="leads-heading">
          <div className="panel-heading">
            <div>
              <h2 id="leads-heading">Recent leads</h2>
              <p>Latest activity from your team</p>
            </div>
            <Link href="/leads" className="text-button">All leads <ArrowUpRight size={13} /></Link>
          </div>
          <div className="compact-list">
            {recentLeads.map((lead) => (
              <Link className="compact-row" href="/leads" key={lead.id}>
                <div>
                  <div className="compact-primary">{lead.name}</div>
                  <div className="compact-secondary">{lead.category} · {lead.vehicle}</div>
                </div>
                <StatusPill status={lead.status} />
              </Link>
            ))}
          </div>
        </section>
      </div>
      <p className="login-footnote">All figures and records are sample data stored in this browser.</p>
    </>
  );
}

function EmptyState({ title, description }: { title: string; description: string }) {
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

function formatCell(record: DemoRecord, key: keyof DemoRecord): string {
  const value = record[key];
  if (key === "amount") return formatMoney(Number(value) || 0);
  if (key === "date") return formatDate(String(value ?? ""));
  return String(value ?? "—") || "—";
}

function RecordDialog({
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

function FormInput({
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
          <button className="button" type="button" onClick={startCreate}>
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
            <label className="search-field">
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

function ConfirmDialog({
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

export function AnalyticsScreen({ records }: { records: RecordCollections }) {
  const [period, setPeriod] = useState("Last 6 months");
  const saleTotal = records.sales.reduce((sum, sale) => sum + sale.amount, 0);
  const conversion = records.leads.length
    ? Math.round((records.leads.filter((lead) => lead.status === "Won").length / records.leads.length) * 100)
    : 0;
  const chartValues =
    period === "Last 30 days"
      ? [20, 42, 34, 57, 48, 71, 62, 82]
      : period === "This year"
        ? [30, 48, 43, 62, 52, 73, 67, 87, 74, 91, 83, 96]
        : [24, 37, 31, 55, 48, 68, 61, 83, 74, 92, 81, 97];

  return (
    <>
      <PageHeading
        title="Analytics"
        description="A clear snapshot of activity across your local demo workspace."
        action={
          <label>
            <span className="sr-only">Select reporting period</span>
            <select className="select-control" value={period} onChange={(event) => setPeriod(event.target.value)}>
              <option>Last 30 days</option>
              <option>Last 6 months</option>
              <option>This year</option>
            </select>
          </label>
        }
      />
      <div className="analytics-grid">
        <SummaryCard label="Recorded sales value" value={moneyShort(saleTotal)} note="Across all sample deals" icon={TrendingUp} />
        <SummaryCard label="Lead-to-sale rate" value={`${conversion}%`} note="Based on sample lead statuses" icon={UsersRound} tone="gold" />
        <SummaryCard label="Service visits" value={String(records.appointments.length + records.history.length)} note="Appointments and history records" icon={Wrench} tone="blue" />
      </div>
      <div className="analytics-bottom">
        <section className="chart-card">
          <div className="panel-heading">
            <div>
              <h2>Sales trend</h2>
              <p>{period} · illustrative sample series</p>
            </div>
            <span className="status-pill info">Sample data</span>
          </div>
          <TrendChart values={chartValues} />
          <div className="chart-legend">
            <span className="legend-key"><span className="legend-dot" />Recorded sales</span>
            <span className="legend-key">Values are illustrative</span>
          </div>
        </section>
        <section className="chart-card">
          <div className="panel-heading">
            <div><h2>Lead sources</h2><p>Current sample mix</p></div>
          </div>
          <div className="source-bars">
            {["Website", "Referral", "Walk-in", "Campaign"].map((source) => {
              const count = records.leads.filter((lead) => lead.category === source).length;
              const max = Math.max(records.leads.length, 1);
              return (
                <div className="source-row" key={source}>
                  <span>{source}</span>
                  <div className="pipeline-track">
                    <div className="pipeline-fill" style={{ width: `${(count / max) * 100}%` }} />
                  </div>
                  <strong className="pipeline-count">{count}</strong>
                </div>
              );
            })}
          </div>
        </section>
      </div>
      <p className="login-footnote">Analytics are calculated or illustrated from local sample data; no external reporting service is connected.</p>
    </>
  );
}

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

export function HelpScreen() {
  const [openQuestion, setOpenQuestion] = useState(0);
  const questions = [
    {
      question: "Where is the demo data stored?",
      answer: "Records and a few workspace preferences are stored in this browser's local storage. They are not sent to a server and may be cleared with browser data.",
    },
    {
      question: "Does choosing a role create an account?",
      answer: "No. A role changes the local dashboard view and navigation only. There is no authentication service or permission enforcement.",
    },
    {
      question: "Can I process a payment or send a campaign?",
      answer: "No. Payment records and campaigns are examples only. This recreation does not connect to a processor, email provider, or advertising service.",
    },
    {
      question: "How do I restore the sample workspace?",
      answer: "Open Settings, choose Demo data, and select Restore sample data. Confirming replaces local edits with the starting records.",
    },
  ];

  return (
    <>
      <PageHeading title="Help center" description="Quick guidance for this independent frontend demo." />
      <div className="help-grid">
        <article className="help-card">
          <span className="help-card-icon"><UsersRound size={17} /></span>
          <h2>Getting around</h2>
          <p>Use the sidebar to move between customer, vehicle, service, and business areas.</p>
        </article>
        <article className="help-card">
          <span className="help-card-icon"><ShieldCheck size={17} /></span>
          <h2>Local demo only</h2>
          <p>Edits are saved in this browser. No real accounts, payments, emails, or integrations are connected.</p>
        </article>
      </div>
      <section className="panel" style={{ padding: 17 }}>
        <div className="panel-heading" style={{ padding: "0 0 13px" }}>
          <div><h2>Frequently asked</h2><p>What this demo can and cannot do</p></div>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => (
            <div className="faq-item" key={item.question}>
              <button
                className="faq-question"
                type="button"
                aria-expanded={openQuestion === index}
                onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}
              >
                {item.question}
                <ChevronDown size={14} />
              </button>
              {openQuestion === index ? <div className="faq-answer">{item.answer}</div> : null}
            </div>
          ))}
        </div>
      </section>
      <div className="help-grid" style={{ marginTop: 15 }}>
        <Link className="help-card" href="/leads">
          <span className="help-card-icon"><Mail size={17} /></span>
          <h2>Try a lead workflow</h2>
          <p>Add, edit, filter, and paginate sample lead records.</p>
        </Link>
        <Link className="help-card" href="/service">
          <span className="help-card-icon"><Wrench size={17} /></span>
          <h2>Explore service</h2>
          <p>View appointments, history, and warranty screens.</p>
        </Link>
      </div>
    </>
  );
}

export function LoginScreen({
  onChooseRole,
}: {
  onChooseRole: (role: Role) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("Sign-in is not connected in this frontend demo. Choose a local demo role below.");
  };
  const roles: { name: Role; icon: LucideIcon }[] = [
    { name: "Admin", icon: ShieldCheck },
    { name: "Manager", icon: UsersRound },
    { name: "Sales", icon: ContactRound },
    { name: "Technician", icon: Wrench },\n    { name: "Bank Agent", icon: CircleDollarSign },\n    { name: "Insurance Agent", icon: ShieldCheck },
  ];

  return (
    <main className="login-wrap">
      <section className="login-card">
        <div className="login-brand">
          <span className="brand-mark"><Gauge size={19} /></span>
          <div>
            <div className="brand-name">AxleOps</div>
            <span className="brand-caption">Dealership workspace</span>
          </div>
        </div>
        <div className="login-heading">
          <h1>Welcome back</h1>
          <p>Sign in to your operations workspace</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <button className="button" type="submit"><ArrowRight size={15} />Sign in</button>
          {message ? <p className="login-error" role="status">{message}</p> : null}
        </form>
        <div className="login-divider">Open local demo</div>
        <div className="role-grid">
          {roles.map(({ name, icon: Icon }) => (
            <button className="role-option" type="button" key={name} onClick={() => onChooseRole(name)}>
              <Icon size={15} strokeWidth={1.9} />{name}
            </button>
          ))}
        </div>
        <p className="login-footnote">
          Choose a demo workspace to preview the relevant dealership, bank or insurance workflow. This is a local prototype; no real authentication or server-side permissions are enabled.
        </p>
      </section>
    </main>
  );
}

