"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip as ShadTooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  MoreHorizontal,
  Users,
  UserPlus,
  FileText,
  Search,
  ExternalLink,
  Download,
  ShieldHalf,
  Settings,
  ClipboardList,
  MessageSquare,
} from "lucide-react";

/* ---------- Brand Tokens (Dost) ---------- */
const BRAND_BLUE = "#36B6FF"; // primary
const BRAND_NAVY = "#1F3A53"; // dark accent

function DostMark({ size = 28 }: { size?: number }) {
  const w = size,
    h = size * 0.88;
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 100 88"
      aria-label="dost logo"
      role="img"
    >
      <g>
        <path
          d="M18 20 Q4 64 18 80 Q32 92 76 80 Q92 76 90 62 Q88 48 64 24 Q40 0 30 8 Z"
          fill={BRAND_NAVY}
          opacity="0.9"
        />
        <path
          d="M26 14 Q14 58 26 72 Q38 86 82 72 Q98 66 96 54 Q94 42 70 20 Q46 -2 34 6 Z"
          fill={BRAND_BLUE}
        />
      </g>
    </svg>
  );
}

/* ---------- Mocked Sample Data (anonymized) ---------- */
const org = {
  name: "ClientName",
  id: "clnt_6556e8ca",
  email: "admin@clientname.com",
  registrationNumber: "REG-000-XYZ",
  address: "City, Country",
  contact: "+00 000 000 000",
  plan: {
    tier: "Enterprise",
    allowedPagesPerDocument: 104,
    allowedDocumentsPerMonth: 8000,
    twoFAEnforced: false,
    yearlyContract: true,
    renewalOn: "2026-01-01",
    usage: {
      docsThisMonth: 4875,
      avgPagesPerDoc: 7.9,
      invitesTotal: 12,
      invitesRegistered: 9,
      activeUsers: 6,
    },
  },
};

// Monthly series for 12 months
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const docs = [
  5200, 6300, 6500, 6420, 4800, 1500, 2200, 3900, 4100, 4700, 5200, 5600,
];
const pages = docs.map((v) => Math.round(v * org.plan.usage.avgPagesPerDoc));
const errorRate = [0.7, 0.6, 0.8, 0.9, 0.5, 0.4, 0.6, 1.2, 0.9, 0.7, 0.8, 0.6]; // % rejected/errors
const p95 = [42, 39, 35, 36, 45, 58, 51, 44, 40, 38, 34, 33]; // seconds

const docSeriesMonthly = Array.from({ length: 12 }).map((_, i) => ({
  label: months[i],
  docs: docs[i],
  pages: pages[i],
  error: errorRate[i],
  p95: p95[i],
}));

const invitations = [
  {
    email: "ops@clientname.com",
    sentAt: "2025-07-05 15:42",
    status: "Registered",
  },
  {
    email: "finance@clientname.com",
    sentAt: "2024-11-19 13:39",
    status: "Registered",
  },
  {
    email: "qa@clientname.com",
    sentAt: "2024-12-12 15:06",
    status: "Registered",
  },
  {
    email: "it-admin@clientname.com",
    sentAt: "2025-01-15 11:53",
    status: "Pending",
  },
];

const users = [
  {
    name: "Admin Client",
    email: "admin@clientname.com",
    role: "Admin",
    status: "Active",
    verified: true,
    registered: "2024-07-05",
    lastLogin: "2025-09-04 15:14",
  },
  {
    name: "Project Manager",
    email: "pm@clientname.com",
    role: "General",
    status: "Active",
    verified: true,
    registered: "2024-12-12",
    lastLogin: "2025-09-01 09:21",
  },
  {
    name: "Supplier User",
    email: "supplier@clientname.com",
    role: "Supplier",
    status: "Invited",
    verified: false,
    registered: "-",
    lastLogin: "-",
  },
  {
    name: "IT Ops",
    email: "ops@clientname.com",
    role: "Connector",
    status: "Active",
    verified: true,
    registered: "2025-07-05",
    lastLogin: "2025-09-03 10:02",
  },
];

/* ---------- Small UI helpers ---------- */
function StatusPill({ status }: { status: string }) {
  const variants: Record<string, string> = {
    Registered: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Pending: "bg-amber-100 text-amber-700 border-amber-200",
    Active: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Invited: "bg-blue-100 text-blue-700 border-blue-200",
    Open: "bg-rose-100 text-rose-700 border-rose-200",
    Resolved: "bg-slate-100 text-slate-700 border-slate-200",
  };
  const cls =
    variants[status] ?? "bg-slate-100 text-slate-700 border-slate-200";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${cls}`}
    >
      {status}
    </span>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: any;
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle
          className="text-sm font-medium"
          style={{ color: BRAND_NAVY }}
        >
          {label}
        </CardTitle>
        <Icon className="h-4 w-4" style={{ color: BRAND_NAVY }} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold" style={{ color: BRAND_BLUE }}>
          {value}
        </div>
        {hint && <p className="text-xs text-slate-500 mt-1">{hint}</p>}
      </CardContent>
    </Card>
  );
}

function SectionHeader({
  title,
  actions,
}: {
  title: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between">
      <h3
        className="text-sm font-semibold tracking-tight"
        style={{ color: BRAND_NAVY }}
      >
        {title}
      </h3>
      <div className="flex items-center gap-2">{actions}</div>
    </div>
  );
}

/* ---------- Utility ---------- */
function fmt(n: number, unit: "count" | "pages" | "%" | "s") {
  if (unit === "%") return `${n.toFixed(1)}%`;
  if (unit === "s") return `${n.toFixed(0)}s`;
  return n.toLocaleString();
}

/* ---------- Page Component ---------- */
export default function Page() {
  // Documents widget state
  const [range, setRange] = useState<"3m" | "6m" | "12m">("12m");
  const [metric, setMetric] = useState<"docs" | "pages" | "error" | "p95">(
    "docs",
  );

  const count = range === "3m" ? 3 : range === "6m" ? 6 : 12;
  const current = useMemo(
    () => docSeriesMonthly.slice(12 - count, 12),
    [range],
  );
  const previous = useMemo(
    () => docSeriesMonthly.slice(12 - 2 * count, 12 - count),
    [range],
  );

  const unit: "count" | "pages" | "%" | "s" =
    metric === "docs"
      ? "count"
      : metric === "pages"
        ? "pages"
        : metric === "error"
          ? "%"
          : "s";
  const chartData = useMemo(
    () =>
      current.map((d) => ({
        label: d.label,
        v:
          metric === "docs"
            ? d.docs
            : metric === "pages"
              ? d.pages
              : metric === "error"
                ? d.error
                : d.p95,
      })),
    [current, metric],
  );

  const avg = useMemo(
    () => chartData.reduce((a, c) => a + c.v, 0) / chartData.length,
    [chartData],
  );
  const prevAvg = useMemo(
    () =>
      previous.length
        ? previous
            .map((d) =>
              metric === "docs"
                ? d.docs
                : metric === "pages"
                  ? d.pages
                  : metric === "error"
                    ? d.error
                    : d.p95,
            )
            .reduce((a, c) => a + c, 0) / previous.length
        : 0,
    [previous, metric],
  );
  const delta = prevAvg ? ((avg - prevAvg) / prevAvg) * 100 : 0;

  // Month projection for docs only
  const now = new Date();
  const daysInMonth = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0,
  ).getDate();
  const today = now.getDate();
  const projectedDocsThisMonth = Math.round(
    (org.plan.usage.docsThisMonth / today) * daysInMonth,
  );
  const projectedPct = Math.min(
    100,
    (projectedDocsThisMonth / org.plan.allowedDocumentsPerMonth) * 100,
  );

  return (
    <TooltipProvider>
      <div className="min-h-screen w-full bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 p-6">
        {/* Top Bar */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex items-center gap-2">
            <DostMark />
            <span
              className="text-xl font-semibold"
              style={{ color: BRAND_BLUE }}
            >
              dost
            </span>
          </div>
          <Separator orientation="vertical" className="h-6" />
          <h1 className="text-xl font-semibold">Client Administration</h1>
          <div className="ml-auto flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                className="pl-8 w-64"
                placeholder="Search user, ticket, invite…"
              />
            </div>
            <Button
              size="sm"
              variant="secondary"
              style={{
                backgroundColor: BRAND_BLUE,
                color: "white",
                borderColor: BRAND_BLUE,
              }}
            >
              <Settings className="h-4 w-4 mr-1" />
              Preferences
            </Button>
            <Button
              size="sm"
              className="shadow"
              style={{ backgroundColor: BRAND_NAVY, color: "white" }}
            >
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </div>
        </div>

        {/* Main Grid: Left content (3 cols) + Right sidebar (1 col) */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
          {/* LEFT – span 3 cols */}
          <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="xl:col-span-3"
          >
            {/* Org summary */}
            <Card className="shadow-sm">
              <CardContent className="p-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className="h-12 w-12 shrink-0 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: BRAND_NAVY }}
                    >
                      <DostMark size={32} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-semibold leading-none">
                          {org.name}
                        </h2>
                        <Badge variant="secondary" className="rounded-full">
                          ID: {org.id}
                        </Badge>
                        <Badge
                          className="rounded-full"
                          style={{
                            backgroundColor: BRAND_BLUE,
                            color: "white",
                          }}
                        >
                          {org.plan.tier}
                        </Badge>
                      </div>
                      <div className="mt-2 text-sm text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                        <span>
                          Email:{" "}
                          <a
                            className="underline underline-offset-2"
                            href={`mailto:${org.email}`}
                          >
                            {org.email}
                          </a>
                        </span>
                        <span>Reg#: {org.registrationNumber}</span>
                        <span>Address: {org.address}</span>
                        <span>Contact: {org.contact}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShadTooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline" size="sm">
                          <ShieldHalf className="mr-1 h-4 w-4" />
                          Security
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>
                          2FA enforced: {org.plan.twoFAEnforced ? "Yes" : "No"}
                        </p>
                      </TooltipContent>
                    </ShadTooltip>
                    <Button
                      variant="secondary"
                      size="sm"
                      style={{
                        backgroundColor: BRAND_BLUE,
                        color: "white",
                        borderColor: BRAND_BLUE,
                      }}
                    >
                      <UserPlus className="mr-1 h-4 w-4" />
                      Invite
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="sm" variant="default" className="">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem>Edit organization</DropdownMenuItem>
                        <DropdownMenuItem>View audit trail</DropdownMenuItem>
                        <DropdownMenuItem>
                          Open in CRM{" "}
                          <ExternalLink className="h-3.5 w-3.5 ml-auto" />
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* KPI Row */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard
                icon={FileText}
                label="Docs this month"
                value={org.plan.usage.docsThisMonth.toLocaleString()}
                hint={`${org.plan.allowedDocumentsPerMonth.toLocaleString()} monthly limit`}
              />
              <StatCard
                icon={ClipboardList}
                label="Avg pages / doc"
                value={org.plan.usage.avgPagesPerDoc}
              />
              <StatCard
                icon={Users}
                label="Active users"
                value={org.plan.usage.activeUsers}
              />
              <StatCard
                icon={UserPlus}
                label="Invites (reg)"
                value={`${org.plan.usage.invitesRegistered}/${org.plan.usage.invitesTotal}`}
              />
            </div>

            {/* Documents Processed */}
            <Card className="shadow-sm mt-4">
              <CardHeader className="pb-2">
                <SectionHeader
                  title="Documents Processed"
                  actions={
                    <div className="flex items-center gap-2">
                      {/* Range */}
                      <Tabs
                        value={range}
                        onValueChange={(v) => setRange(v as any)}
                      >
                        <TabsList>
                          <TabsTrigger value="3m">3M</TabsTrigger>
                          <TabsTrigger value="6m">6M</TabsTrigger>
                          <TabsTrigger value="12m">12M</TabsTrigger>
                        </TabsList>
                      </Tabs>
                      {/* Metric selector */}
                      <div className="rounded-lg border p-0.5">
                        {(["docs", "pages", "error", "p95"] as const).map(
                          (m) => (
                            <Button
                              key={m}
                              size="sm"
                              variant={metric === m ? "secondary" : "ghost"}
                              onClick={() => setMetric(m)}
                              style={
                                metric === m
                                  ? {
                                      backgroundColor: BRAND_BLUE,
                                      color: "white",
                                      borderColor: BRAND_BLUE,
                                    }
                                  : {}
                              }
                              className="px-2"
                            >
                              {m === "docs"
                                ? "Docs"
                                : m === "pages"
                                  ? "Pages"
                                  : m === "error"
                                    ? "Error %"
                                    : "p95"}
                            </Button>
                          ),
                        )}
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        style={{ borderColor: BRAND_BLUE, color: BRAND_BLUE }}
                      >
                        <Download className="mr-1 h-4 w-4" />
                        CSV
                      </Button>
                    </div>
                  }
                />
              </CardHeader>
              <CardContent className="pt-0">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={chartData}
                      margin={{ top: 10, right: 10, bottom: 0, left: -20 }}
                    >
                      <defs>
                        <linearGradient
                          id="fillArea"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor={BRAND_BLUE}
                            stopOpacity={0.25}
                          />
                          <stop
                            offset="95%"
                            stopColor={BRAND_BLUE}
                            stopOpacity={0.05}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        className="stroke-slate-200"
                      />
                      <XAxis
                        dataKey="label"
                        tickLine={false}
                        axisLine={false}
                        interval={1}
                        className="text-xs"
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        className="text-xs"
                        domain={[0, "auto"]}
                        tickFormatter={(n) =>
                          unit === "%"
                            ? `${n}%`
                            : unit === "s"
                              ? `${n}`
                              : `${Math.round(n)}`
                        }
                      />
                      <RechartsTooltip
                        contentStyle={{
                          borderRadius: 12,
                          border: "1px solid hsl(var(--border))",
                        }}
                        formatter={(val: number) => fmt(val, unit)}
                      />
                      <Area
                        type="monotone"
                        dataKey="v"
                        stroke={BRAND_BLUE}
                        fill="url(#fillArea)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Sub-stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 text-xs">
                  <div className="rounded-xl border p-3">
                    <div className="text-slate-500">Avg ({range})</div>
                    <div className="mt-1 text-sm font-semibold">
                      {fmt(avg, unit)}
                    </div>
                  </div>
                  <div className="rounded-xl border p-3">
                    <div className="text-slate-500">Δ vs prev</div>
                    <div
                      className={`mt-1 text-sm font-semibold ${delta >= 0 ? "text-emerald-600" : "text-rose-600"}`}
                    >
                      {delta >= 0 ? "+" : ""}
                      {delta.toFixed(1)}%
                    </div>
                  </div>
                  <div className="rounded-xl border p-3">
                    <div className="text-slate-500">Projection this month</div>
                    <div className="mt-1 text-sm font-semibold">
                      {projectedDocsThisMonth.toLocaleString()} /{" "}
                      {org.plan.allowedDocumentsPerMonth.toLocaleString()} (
                      {projectedPct.toFixed(0)}%)
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* USERS – stretched full width under Documents */}
            <Card className="shadow-sm mt-4">
              <CardHeader className="pb-2">
                <SectionHeader
                  title="Users"
                  actions={
                    <Button
                      size="sm"
                      variant="secondary"
                      style={{
                        backgroundColor: BRAND_BLUE,
                        color: "white",
                        borderColor: BRAND_BLUE,
                      }}
                    >
                      <UserPlus className="mr-1 h-4 w-4" />
                      Invite user
                    </Button>
                  }
                />
              </CardHeader>
              <CardContent className="pt-0 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Registered</TableHead>
                      <TableHead>Last login</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((u) => (
                      <TableRow key={u.email}>
                        <TableCell className="whitespace-nowrap">
                          {u.name}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {u.email}
                        </TableCell>
                        <TableCell>{u.role}</TableCell>
                        <TableCell>
                          <StatusPill status={u.status} />
                        </TableCell>
                        <TableCell>{u.registered}</TableCell>
                        <TableCell className="whitespace-nowrap">
                          {u.lastLogin}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>View</DropdownMenuItem>
                              <DropdownMenuItem>Make admin</DropdownMenuItem>
                              <DropdownMenuItem>Deactivate</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>

          {/* RIGHT – stacked: Plan & Usage → Modules → Invitations */}
          <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="xl:col-span-1"
          >
            {/* Plan & Usage */}
            <Card className="shadow-sm">
              <CardHeader className="pb-2">
                <SectionHeader
                  title="Plan & Usage"
                  actions={
                    <Badge
                      className="rounded-full"
                      style={{ backgroundColor: BRAND_BLUE, color: "white" }}
                    >
                      {org.plan.tier}
                    </Badge>
                  }
                />
              </CardHeader>
              <CardContent className="pt-0 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span>Docs / month</span>
                  <span className="font-medium">
                    {org.plan.allowedDocumentsPerMonth.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Pages / doc</span>
                  <span className="font-medium">
                    {org.plan.allowedPagesPerDocument}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>2FA enforced</span>
                  <span className="font-medium">
                    {org.plan.twoFAEnforced ? "Yes" : "No"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Contract</span>
                  <span className="font-medium">
                    {org.plan.yearlyContract ? "Yearly" : "Monthly"}
                  </span>
                </div>
                <Separator />
                <div className="rounded-xl border p-3">
                  <p className="text-xs text-slate-500">This month</p>
                  <div className="mt-1 flex items-center justify-between text-sm">
                    <span>Used</span>
                    <span className="font-semibold">
                      {org.plan.usage.docsThisMonth.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        backgroundColor: BRAND_BLUE,
                        width: `${Math.min(
                          100,
                          (org.plan.usage.docsThisMonth /
                            org.plan.allowedDocumentsPerMonth) *
                            100,
                        )}%`,
                      }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Resets on the 1st
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    className="w-full"
                    variant="secondary"
                    style={{
                      backgroundColor: BRAND_BLUE,
                      color: "white",
                      borderColor: BRAND_BLUE,
                    }}
                  >
                    Upgrade
                  </Button>
                  <Button
                    className="w-full"
                    variant="outline"
                    style={{ borderColor: BRAND_BLUE, color: BRAND_BLUE }}
                  >
                    Manage
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Modules */}
            <Card className="shadow-sm mt-4">
              <CardHeader className="pb-2">
                <SectionHeader title="Modules" />
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2">
                  {[
                    "General",
                    "Document",
                    "Connector",
                    "Export",
                    "Workflow",
                    "UserRole",
                    "Supplier",
                    "Mapping",
                    "Analytics",
                    "Report",
                  ].map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="rounded-full"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Invitations */}
            <Card className="shadow-sm mt-4">
              <CardHeader className="pb-2">
                <SectionHeader
                  title="Invitations"
                  actions={
                    <Button
                      size="sm"
                      variant="secondary"
                      style={{
                        backgroundColor: BRAND_BLUE,
                        color: "white",
                        borderColor: BRAND_BLUE,
                      }}
                    >
                      <UserPlus className="mr-1 h-4 w-4" />
                      New
                    </Button>
                  }
                />
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {invitations.map((inv) => (
                    <div
                      key={inv.email}
                      className="flex items-center justify-between rounded-xl border p-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {inv.email}
                        </p>
                        <p className="text-xs text-slate-500">
                          Sent {inv.sentAt}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <StatusPill status={inv.status} />
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="icon" variant="ghost">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Resend</DropdownMenuItem>
                            <DropdownMenuItem>
                              Copy invite link
                            </DropdownMenuItem>
                            <DropdownMenuItem>Revoke</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Footer tip */}
        <div className="mt-6 text-xs text-slate-500 flex items-center gap-3">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>
            Tip: Click any row for a slideover with full details, audit trail,
            and quick actions.
          </span>
        </div>
      </div>
    </TooltipProvider>
  );
}
