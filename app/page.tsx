"use client";

import { useMemo, useState } from "react";
import {
  Activity, Archive, Bell, CalendarDays, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Clock3, FileText, Filter, Gavel, LayoutDashboard,
  ListTodo, Menu, MoreHorizontal, Plus, Search, Settings2, ShieldCheck, Users,
  X, BriefcaseBusiness, ArrowUpRight, AlertCircle
} from "lucide-react";

type CaseItem = {
  id: string; title: string; number: string; court: string; advocate: string;
  next: string; stage: string; status: "Pending" | "Notice Issued" | "Arguments" | "Orders Reserved";
};

const cases: CaseItem[] = [
  { id: "KGM-2026-0001", title: "Sharma v. State of Madhya Pradesh", number: "MCRC/1842/2026", court: "MP High Court, Indore Bench", advocate: "K. G. Maheshwari", next: "05 Jan 2027", stage: "Bail hearing", status: "Pending" },
  { id: "KGM-2026-0002", title: "Mehta Industries v. Verma Traders", number: "CS/391/2026", court: "District Court, Indore", advocate: "A. Maheshwari", next: "07 Jan 2027", stage: "Reply", status: "Notice Issued" },
  { id: "KGM-2026-0003", title: "Patel v. Patel", number: "FA/88/2025", court: "Family Court, Indore", advocate: "K. G. Maheshwari", next: "09 Jan 2027", stage: "Final arguments", status: "Arguments" },
  { id: "KGM-2026-0004", title: "Rao v. Municipal Corporation", number: "WP/2201/2026", court: "MP High Court, Indore Bench", advocate: "R. Sharma", next: "12 Jan 2027", stage: "Order", status: "Orders Reserved" }
];

const nav = [
  { label: "Overview", icon: LayoutDashboard, group: "WORKSPACE" },
  { label: "Case Management", icon: BriefcaseBusiness, group: "WORKSPACE" },
  { label: "Case Diary", icon: BookIcon, group: "WORKSPACE" },
  { label: "Hearing Calendar", icon: CalendarDays, group: "WORKSPACE" },
  { label: "Disposal Requests", icon: Gavel, group: "WORKSPACE", count: "2" },
  { label: "Employees", icon: Users, group: "OFFICE" },
  { label: "Clients", icon: Users, group: "OFFICE" },
  { label: "Tasks", icon: ListTodo, group: "OFFICE" },
  { label: "Document Register", icon: FileText, group: "OFFICE" },
  { label: "Reports", icon: Activity, group: "ADMINISTRATION" },
  { label: "Activity Logs", icon: ShieldCheck, group: "ADMINISTRATION" },
  { label: "Settings", icon: Settings2, group: "ADMINISTRATION" }
];

function BookIcon({ size = 18 }: { size?: number }) {
  return <FileText size={size} />;
}

function StatCard({ label, value, note, icon: Icon, tone }: { label: string; value: string; note: string; icon: any; tone: string }) {
  return <div className="rounded-xl border border-line bg-white p-5 shadow-soft">
    <div className="flex items-start justify-between">
      <div><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-3xl font-semibold tracking-tight text-ink">{value}</p></div>
      <div className={`rounded-lg p-2.5 ${tone}`}><Icon size={19} /></div>
    </div>
    <p className="mt-3 text-xs text-slate-500">{note}</p>
  </div>;
}

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const filtered = useMemo(() => cases.filter(c => [c.id, c.title, c.number, c.court, c.advocate].join(" ").toLowerCase().includes(query.toLowerCase())), [query]);
  const groups = ["WORKSPACE", "OFFICE", "ADMINISTRATION"];

  return <div className="min-h-screen bg-paper">
    <aside className={`fixed inset-y-0 left-0 z-30 flex w-[258px] flex-col border-r border-line bg-[#FCFBF8] transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex h-[82px] items-center gap-3 border-b border-line px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-gold"><Gavel size={21} /></div>
        <div><p className="text-[13px] font-semibold tracking-wide text-ink">K.G. MAHESHWARI</p><p className="mt-0.5 text-[10px] tracking-[0.18em] text-slate-500">ADVOCATES & ASSOCIATES</p></div>
      </div>
      <div className="px-4 pt-6">
        <div className="mb-3 rounded-lg border border-[#E9E3D6] bg-[#F5F1E8] px-3 py-2.5"><p className="text-[10px] font-semibold tracking-[0.16em] text-[#927849]">DEMO WORKSPACE</p><p className="mt-1 text-xs text-slate-600">Preview data · not connected</p></div>
        {groups.map(group => <div key={group} className="mb-6">
          <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.16em] text-slate-400">{group}</p>
          <div className="space-y-1">{nav.filter(n => n.group === group).map(item => {
            const Icon = item.icon;
            return <button key={item.label} onClick={() => { setActive(item.label); setMenuOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition ${active === item.label ? "bg-ink text-white shadow-sm" : "text-slate-600 hover:bg-[#F0EEE8] hover:text-ink"}`}>
              <Icon size={17} strokeWidth={1.8} /><span className="flex-1">{item.label}</span>{item.count && <span className={`rounded px-1.5 py-0.5 text-[10px] ${active === item.label ? "bg-white/15 text-white" : "bg-[#EEE8DC] text-[#8B7042]"}`}>{item.count}</span>}
            </button>;
          })}</div>
        </div>)}
      </div>
      <div className="mt-auto border-t border-line p-4">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8E2D6] text-xs font-semibold text-ink">KG</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-ink">Master Administrator</p><p className="text-[11px] text-slate-500">Preview profile</p></div><MoreHorizontal size={17} className="text-slate-400" /></div>
      </div>
    </aside>

    {menuOpen && <button aria-label="Close navigation" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-20 bg-ink/30 lg:hidden" />}
    <main className="min-h-screen lg:pl-[258px]">
      <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-line bg-white/95 px-5 backdrop-blur md:px-8">
        <div className="flex items-center gap-3"><button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 text-slate-500 hover:bg-paper lg:hidden"><Menu size={20} /></button><div><p className="text-[11px] text-slate-400">Practice Desk / {active}</p><h1 className="mt-0.5 text-lg font-semibold text-ink">{active}</h1></div></div>
        <div className="flex items-center gap-2"><div className="hidden items-center gap-2 rounded-lg border border-line bg-[#FAF9F6] px-3 py-2 text-xs text-slate-500 sm:flex"><Search size={14} /><span>Search workspace</span><span className="ml-5 rounded border border-line bg-white px-1.5 py-0.5 text-[10px]">⌘ K</span></div><button aria-label="Notifications" className="relative rounded-lg p-2.5 text-slate-500 hover:bg-paper"><Bell size={18} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#B78C4C]" /></button><div className="ml-1 hidden h-8 w-px bg-line sm:block" /><div className="hidden text-right sm:block"><p className="text-xs font-semibold text-ink">K.G. Maheshwari</p><p className="text-[10px] text-slate-500">Master Admin · Preview</p></div><div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">KG</div></div>
      </header>

      <div className="mx-auto max-w-[1440px] px-5 py-7 md:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="text-xs font-medium uppercase tracking-[0.15em] text-[#9A8155]">Thursday, 31 December 2026</p><h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">Good afternoon.</h2><p className="mt-1 text-sm text-slate-500">Here is the current overview of your practice.</p></div><div className="flex gap-2"><button onClick={() => setActive("Case Management")} className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2.5 text-xs font-medium text-ink hover:bg-[#FAF9F6]"><Search size={15} /> Find a case</button><button onClick={() => setActive("Case Management")} className="inline-flex items-center gap-2 rounded-lg bg-ink px-3.5 py-2.5 text-xs font-medium text-white hover:bg-[#293D57]"><Plus size={15} /> Register case</button></div></div>

        <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#E7DCC4] bg-[#FBF8F0] px-4 py-3.5"><AlertCircle size={17} className="mt-0.5 shrink-0 text-[#9A7B43]" /><div><p className="text-xs font-semibold text-[#705A32]">Prototype preview — no authentication or live database</p><p className="mt-1 text-xs leading-5 text-[#806F50]">All names, case numbers and figures on this screen are illustrative sample data. Do not enter confidential or real client information.</p></div></div>

        {active === "Overview" ? <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total cases" value="128" note="Across all practice areas" icon={BriefcaseBusiness} tone="bg-[#EEF1F5] text-ink" />
            <StatCard label="Active matters" value="94" note="Cases currently in progress" icon={Gavel} tone="bg-[#F3EFE5] text-[#927849]" />
            <StatCard label="Disposed" value="34" note="Matters marked as disposed" icon={CheckCircle2} tone="bg-[#EDF3EF] text-[#52745E]" />
            <StatCard label="Hearings this week" value="12" note="Across 4 courts" icon={CalendarDays} tone="bg-[#F1EEF5] text-[#75638E]" />
          </div>
          <div className="mt-6 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
            <section className="overflow-hidden rounded-xl border border-line bg-white shadow-soft">
              <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="text-sm font-semibold text-ink">Recent case activity</h3><p className="mt-1 text-xs text-slate-500">Latest updates across the practice</p></div><button onClick={() => setActive("Case Management")} className="text-xs font-medium text-[#927849] hover:text-ink">View all cases <ArrowUpRight className="ml-1 inline" size={13} /></button></div>
              <div className="flex flex-col gap-3 border-b border-line px-5 py-3 sm:flex-row sm:items-center"><div className="relative flex-1"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search case title, number, court or advocate..." className="w-full rounded-lg border border-line bg-[#FCFBF8] py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#B79A62]" /></div><button onClick={() => setQuery("")} className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-3 py-2.5 text-xs text-slate-600 hover:bg-paper"><Filter size={14} /> Clear</button></div>
              <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left"><thead className="bg-[#FAF9F6] text-[10px] uppercase tracking-[0.12em] text-slate-400"><tr><th className="px-5 py-3 font-semibold">Matter</th><th className="px-4 py-3 font-semibold">Court</th><th className="px-4 py-3 font-semibold">Next hearing</th><th className="px-4 py-3 font-semibold">Stage</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3"></th></tr></thead><tbody className="divide-y divide-line">{filtered.slice(0, showAll ? 10 : 4).map(c => <tr key={c.id} className="hover:bg-[#FCFBF8]"><td className="px-5 py-4"><p className="text-xs font-semibold text-ink">{c.title}</p><p className="mt-1 text-[10px] text-slate-400">{c.id} · {c.number}</p></td><td className="px-4 py-4 text-xs text-slate-600">{c.court}</td><td className="px-4 py-4 text-xs text-slate-600">{c.next}</td><td className="px-4 py-4 text-xs text-slate-600">{c.stage}</td><td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${c.status === "Pending" ? "bg-[#F3EFE5] text-[#8B7042]" : c.status === "Arguments" ? "bg-[#EEF1F5] text-[#53677F]" : c.status === "Notice Issued" ? "bg-[#F5EEEE] text-[#986A68]" : "bg-[#EDF3EF] text-[#52745E]"}`}>{c.status}</span></td><td className="px-4 py-4"><button aria-label={`Open ${c.id}`} onClick={() => setActive("Case Management")} className="rounded p-1.5 text-slate-400 hover:bg-paper hover:text-ink"><ChevronRight size={16} /></button></td></tr>)}</tbody></table>{filtered.length === 0 && <p className="px-5 py-8 text-center text-xs text-slate-500">No matching sample cases.</p>}</div>
              <div className="flex items-center justify-between border-t border-line px-5 py-3"><p className="text-[11px] text-slate-400">Showing {Math.min(filtered.length, showAll ? 10 : 4)} of {filtered.length} sample matters</p><button onClick={() => setShowAll(!showAll)} className="text-xs font-medium text-[#927849]">{showAll ? "Show less" : "View more"}</button></div>
            </section>
            <div className="space-y-5">
              <section className="rounded-xl border border-line bg-white p-5 shadow-soft"><div className="flex items-center justify-between"><div><h3 className="text-sm font-semibold text-ink">Upcoming hearings</h3><p className="mt-1 text-xs text-slate-500">Next scheduled appearances</p></div><CalendarDays size={18} className="text-[#9A8155]" /></div><div className="mt-4 space-y-4">{[{d:"05",m:"JAN",t:"Sharma v. State of MP",c:"MP High Court · Bail hearing"},{d:"07",m:"JAN",t:"Mehta Industries v. Verma",c:"District Court · Reply due"},{d:"09",m:"JAN",t:"Patel v. Patel",c:"Family Court · Arguments"}].map((h,i)=><div key={h.d} className="flex items-center gap-3"><div className="w-11 rounded-lg border border-line bg-[#FAF9F6] py-1.5 text-center"><p className="text-base font-semibold text-ink">{h.d}</p><p className="text-[9px] font-semibold tracking-wider text-[#9A8155]">{h.m}</p></div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-ink">{h.t}</p><p className="mt-1 truncate text-[10px] text-slate-500">{h.c}</p></div><ChevronRight size={15} className="text-slate-300" /></div>)}</div><button onClick={() => setActive("Hearing Calendar")} className="mt-5 w-full rounded-lg border border-line py-2.5 text-xs font-medium text-slate-600 hover:bg-paper">Open hearing calendar</button></section>
              <section className="rounded-xl border border-line bg-white p-5 shadow-soft"><div className="flex items-center justify-between"><div><h3 className="text-sm font-semibold text-ink">Office at a glance</h3><p className="mt-1 text-xs text-slate-500">Workflow snapshot</p></div><Activity size={18} className="text-[#9A8155]" /></div><div className="mt-4 space-y-3"><div className="flex items-center justify-between"><span className="text-xs text-slate-600">Pending disposal requests</span><span className="rounded-md bg-[#F5EEEE] px-2 py-1 text-xs font-semibold text-[#986A68]">2</span></div><div className="h-px bg-line" /><div className="flex items-center justify-between"><span className="text-xs text-slate-600">Tasks due today</span><span className="text-xs font-semibold text-ink">5</span></div><div className="h-px bg-line" /><div className="flex items-center justify-between"><span className="text-xs text-slate-600">Overdue tasks</span><span className="text-xs font-semibold text-[#986A68]">3</span></div><div className="h-px bg-line" /><div className="flex items-center justify-between"><span className="text-xs text-slate-600">Active employees</span><span className="text-xs font-semibold text-ink">8</span></div></div></section>
            </div>
          </div>
        </> : <section className="rounded-xl border border-line bg-white p-8 shadow-soft"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3EFE5] text-[#927849]"><CircleHelp size={22} /></div><h2 className="mt-5 text-lg font-semibold text-ink">{active}</h2><p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">This module is mapped in the navigation, but its workflows and database connections have not been implemented yet. The next development steps will build each module with server-side access controls and persistent records.</p><div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line bg-[#FAF9F6] px-3 py-2 text-xs text-slate-500"><Clock3 size={14} /> Planned module · Not connected</div></section>}
        <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-line pt-4 text-[10px] text-slate-400 sm:flex-row"><span>© 2026 K.G. Maheshwari Advocates & Associates</span><span>Practice Desk · Development preview v0.1</span></footer>
      </div>
    </main>
  </div>;
}
