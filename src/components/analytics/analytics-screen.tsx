"use client";
import { useMemo } from "react";
import { ArrowUpRight, BarChart3, BadgeDollarSign, CarFront, CircleDollarSign, UsersRound, Wrench } from "lucide-react";
import { formatMoney, RecordCollections } from "@/lib/demo-data";
import { useMemo } from "react";
import { PageHeading } from "@/components/layout/page-heading";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { DashboardTrendChart } from "@/components/dashboard/charts";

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
