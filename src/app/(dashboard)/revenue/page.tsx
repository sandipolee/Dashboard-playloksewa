"use client";

import { useState } from "react";
import {
  CreditCard,
  Download,
  Landmark,
  RefreshCw,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";

const REVENUE_SERIES: Record<"7D" | "30D" | "1Y", number[]> = {
  "7D": [58, 66, 72, 80, 76, 92, 95],
  "30D": [
    35, 45, 40, 55, 60, 50, 65, 75, 70, 85, 80, 95, 60, 75, 85, 70, 90, 100,
    80, 90, 85, 95, 90, 100, 85, 90, 95, 100, 90, 95,
  ],
  "1Y": [40, 48, 55, 60, 68, 72, 78, 84, 88, 92, 95, 100],
};

export default function Revenue() {
  const [timeframe, setTimeframe] = useState<"7D" | "30D" | "1Y">("30D");

  const revenueBars = REVENUE_SERIES[timeframe];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-canvas">
      <PageHeader
        title="Revenue & Subscriptions"
        breadcrumb={[
          { label: "Dashboard", href: "/" },
          { label: "Revenue & Subscriptions" },
        ]}
        actions={
          <>
            <div className="flex items-center gap-1">
              {(["7D", "30D", "1Y"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTimeframe(t)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                    timeframe === t
                      ? "bg-brand text-on-brand"
                      : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Export Statement
            </button>
          </>
        }
      />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-7xl mx-auto w-full pb-16 space-y-6">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-settle">
          <StatCard
            label="Monthly Gross Revenue"
            value="Rs 1.84M"
            trend="+14.8%"
            tone="success"
            icon={<Landmark className="h-5 w-5" />}
          />
          <StatCard
            label="Active Subscribers"
            value="4,820"
            trend="+6.2%"
            tone="brand"
            icon={<CreditCard className="h-5 w-5" />}
          />
          <StatCard
            label="Average Rev Per User"
            value="Rs 382"
            trend="+2.4%"
            tone="info"
            icon={<Wallet className="h-5 w-5" />}
          />
          <StatCard
            label="Renewal Churn Rate"
            value="1.8%"
            subtext="Healthy (<2.5%)"
            tone="success"
            icon={<RefreshCw className="h-5 w-5" />}
          />
        </div>

        {/* Revenue Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-surface border border-border rounded-[20px] p-5 shadow-card dark:shadow-none flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-fg-primary tracking-tight">
                  Revenue Growth Trend
                </h3>
                <p className="text-xs text-fg-muted mt-0.5">
                  Daily revenue volume generated from subscriptions &amp; mock packs.
                </p>
              </div>
              <Badge variant="success">+14.8% vs last month</Badge>
            </div>

            <div className="h-52 flex items-end gap-1.5 pt-6 border-b border-border pb-1">
              {revenueBars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 h-full flex items-end group/bar relative"
                >
                  <div
                    className="w-full bg-success/30 hover:bg-success rounded-t-md transition-colors cursor-pointer"
                    style={{ height: `${h}%` }}
                  />
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-surface text-[11px] font-mono font-bold text-fg-primary border border-border shadow-dropdown opacity-0 group-hover/bar:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 tabular-nums">
                    Period {i + 1}: Rs {(h * 1200).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface border border-border rounded-[20px] p-5 shadow-card dark:shadow-none flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-fg-primary tracking-tight mb-4">
                Subscription Tier Share
              </h3>

              <div className="flex flex-col gap-3.5">
                {[
                  {
                    plan: "Kharidar Exam Pass",
                    price: "Rs 499",
                    share: "45%",
                    count: "2,169 users",
                    color: "bg-brand",
                  },
                  {
                    plan: "Nayab Subba Complete",
                    price: "Rs 799",
                    share: "35%",
                    count: "1,687 users",
                    color: "bg-success",
                  },
                  {
                    plan: "Officer All-Access VIP",
                    price: "Rs 1,499",
                    share: "20%",
                    count: "964 users",
                    color: "bg-warning",
                  },
                ].map((item) => (
                  <div
                    key={item.plan}
                    className="bg-subtle/60 p-3.5 rounded-2xl border border-border"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-fg-primary">
                        {item.plan}
                      </span>
                      <span className="text-xs font-bold font-mono text-brand-fg tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-2">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: item.share }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-fg-muted">
                      <span>{item.count}</span>
                      <span className="font-bold font-mono text-fg-primary tabular-nums">
                        {item.share}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-surface border border-border rounded-[20px] overflow-hidden shadow-card dark:shadow-none">
          <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-fg-primary tracking-tight">
              Recent Payment Transactions
            </h3>
            <span className="text-xs text-fg-muted">
              All transactions synced with Nepali Payment Gateways
            </span>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-border bg-subtle/60">
                  <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                    Transaction ID
                  </th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                    Candidate
                  </th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                    Plan Purchased
                  </th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                    Gateway
                  </th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                    Amount
                  </th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted text-right">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  {
                    tx: "TXN-90218",
                    name: "Suman Shrestha",
                    plan: "Kharidar Exam Pass (6 Months)",
                    method: "eSewa",
                    amount: "Rs 499",
                    status: "Success",
                  },
                  {
                    tx: "TXN-90219",
                    name: "Pooja Adhikari",
                    plan: "Officer All-Access VIP",
                    method: "Khalti",
                    amount: "Rs 1,499",
                    status: "Success",
                  },
                  {
                    tx: "TXN-90220",
                    name: "Aayush Pokharel",
                    plan: "Nayab Subba Complete Pack",
                    method: "ConnectIPS",
                    amount: "Rs 799",
                    status: "Success",
                  },
                  {
                    tx: "TXN-90221",
                    name: "Bikash Thapa",
                    plan: "Kharidar Exam Pass",
                    method: "Fonepay",
                    amount: "Rs 499",
                    status: "Success",
                  },
                ].map((row) => (
                  <tr
                    key={row.tx}
                    className="hover:bg-subtle/40 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-brand-fg">
                      {row.tx}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-bold text-fg-primary">
                      {row.name}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-fg-secondary">
                      {row.plan}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-medium text-fg-primary">
                      {row.method}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-bold font-mono text-success-fg tabular-nums">
                      {row.amount}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Badge variant="success" dot>
                        {row.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
