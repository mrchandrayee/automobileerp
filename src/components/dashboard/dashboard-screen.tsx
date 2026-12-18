"use client";
import { useMemo } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeDollarSign, BellRing, Building2, CalendarDays, CarFront, Check, ChevronDown, ChevronLeft, ChevronRight, CircleDollarSign, Clock3, ContactRound, FileText, Gauge, Mail, Plus, Search, ShieldCheck, TrendingUp, UsersRound, Wrench, type LucideIcon } from "lucide-react";
import { DemoRecord, formatDate, formatMoney, RecordCollections, Role } from "@/lib/demo-data";
import { PageHeading } from "@/components/layout/page-heading";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { TrendChart, DashboardTrendChart, MonthlyPerformanceChart } from "@/components/dashboard/charts";
import { StatusPill } from "@/components/data/status-pill";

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
  if (role === "Admin" || role === "Sales" || role === "Technician" || role === "Bank Agent" || role === "Insurance Agent") {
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
