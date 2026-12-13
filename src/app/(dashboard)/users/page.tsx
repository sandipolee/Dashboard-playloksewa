"use client";

import { useState } from "react";
import {
  Award,
  Download,
  MoreVertical,
  Search,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: "Student" | "Premium" | "Editor" | "Admin";
  examsTaken: number;
  avgScore: string;
  status: "Active" | "Inactive" | "Suspended";
  joinedAt: string;
}

export default function UserManagement() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("All");

  const sampleUsers: UserItem[] = [
    {
      id: "USR-101",
      name: "Aayush Pokharel",
      email: "aayush.pokharel@gmail.com",
      role: "Premium",
      examsTaken: 34,
      avgScore: "84.2%",
      status: "Active",
      joinedAt: "Jan 12, 2024",
    },
    {
      id: "USR-102",
      name: "Suman Shrestha",
      email: "suman.shrestha@outlook.com",
      role: "Student",
      examsTaken: 12,
      avgScore: "62.5%",
      status: "Active",
      joinedAt: "Feb 04, 2024",
    },
    {
      id: "USR-103",
      name: "Pooja Adhikari",
      email: "pooja.adhikari@yahoo.com",
      role: "Premium",
      examsTaken: 48,
      avgScore: "91.0%",
      status: "Active",
      joinedAt: "Dec 18, 2023",
    },
    {
      id: "USR-104",
      name: "Bikash Thapa",
      email: "bikash.thapa@gmail.com",
      role: "Student",
      examsTaken: 8,
      avgScore: "55.0%",
      status: "Inactive",
      joinedAt: "Mar 01, 2024",
    },
    {
      id: "USR-105",
      name: "Kritika Neupane",
      email: "kritika.neupane@gmail.com",
      role: "Editor",
      examsTaken: 22,
      avgScore: "88.4%",
      status: "Active",
      joinedAt: "Nov 15, 2023",
    },
    {
      id: "USR-106",
      name: "Rabin Karki",
      email: "rabin.karki@hotmail.com",
      role: "Student",
      examsTaken: 5,
      avgScore: "49.0%",
      status: "Active",
      joinedAt: "Apr 10, 2024",
    },
  ];

  const filteredUsers = sampleUsers.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.id.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === "All" ? true : u.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-canvas">
      <PageHeader
        title="Candidate & User Management"
        breadcrumb={[
          { label: "Dashboard", href: "/" },
          { label: "Candidates" },
        ]}
        actions={
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-surface hover:bg-subtle text-fg-primary text-xs font-semibold shadow-card transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-7xl mx-auto w-full pb-16 space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Candidates"
            value="14,820"
            tone="brand"
            icon={<Users className="h-5 w-5" />}
          />
          <StatCard
            label="Premium Subscribers"
            value="3,410"
            tone="warning"
            icon={<Award className="h-5 w-5" />}
          />
          <StatCard
            label="Daily Active Users"
            value="1,240"
            tone="success"
            icon={<UserCheck className="h-5 w-5" />}
          />
          <StatCard
            label="Avg Pass Rate"
            value="78.4%"
            tone="info"
            icon={<TrendingUp className="h-5 w-5" />}
          />
        </div>

        {/* Search & Filter */}
        <div className="bg-surface border border-border rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-card">
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="h-4 w-4 text-fg-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search candidate by name, email, or user ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-surface border border-border-strong rounded-lg pl-10 pr-4 py-2 text-sm text-fg-primary placeholder:text-fg-muted transition-all"
            />
          </div>

          <div className="flex items-center gap-1 bg-subtle p-1 rounded-lg border border-border">
            {(["All", "Premium", "Student", "Editor"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  roleFilter === r
                    ? "bg-surface text-fg-primary shadow-card"
                    : "text-fg-muted hover:text-fg-primary"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-card">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-border bg-subtle/60">
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Candidate
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Membership
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Exams Taken
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Avg Score
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Joined Date
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredUsers.map((user) => {
                  const roleVariant =
                    user.role === "Premium"
                      ? "warning"
                      : user.role === "Editor"
                      ? "brand"
                      : "neutral";

                  return (
                    <tr
                      key={user.id}
                      className="hover:bg-subtle/40 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-brand-soft border border-brand/20 text-brand-fg font-bold text-xs flex items-center justify-center shrink-0">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-fg-primary leading-tight">
                              {user.name}
                            </p>
                            <p className="text-xs text-fg-muted mt-0.5">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <Badge variant={roleVariant}>{user.role}</Badge>
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-fg-primary tabular-nums">
                        {user.examsTaken} tests
                      </td>

                      <td className="px-5 py-4 text-sm font-bold text-success-fg tabular-nums">
                        {user.avgScore}
                      </td>

                      <td className="px-5 py-4 text-xs text-fg-muted">
                        {user.joinedAt}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          className="p-2 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-subtle transition-colors"
                          title="View Profile"
                          aria-label="View Profile"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
