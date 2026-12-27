"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BarChart3, Bell, Building2, CreditCard, LayoutDashboard, LogOut, UserRound, Wrench } from "lucide-react";
import { mockRepository } from "@/data/repositories/mockRepository";
import type { Mechanic } from "@/types";

type Section = "dashboard" | "business" | "insights" | "plans" | "billing" | "profile";

export default function MechanicApp({ section = "dashboard" }: { section?: Section }) {
  const router = useRouter();
  const [status, setStatus] = useState<Mechanic["status"]>("Available");
  const [toast, setToast] = useState("");
  const [profile, setProfile] = useState({ name: "Rajesh Auto Care", owner: "Rajesh Kumar", phone: "9876543211", address: "No. 42, Avinashi Road, Peelamedu", city: "Coimbatore", pin: "641004" });
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const analytics = mockRepository.getAnalytics();
  const payments = mockRepository.getPayments();
  const subscriptions = mockRepository.getSubscriptions();

  useEffect(() => {
    const raw = localStorage.getItem("roadassist-session");
    if (raw) {
      try {
        const session = JSON.parse(raw) as { role?: string };
        if (session.role !== "mechanic") router.replace("/login");
      } catch { router.replace("/login"); }
    } else router.replace("/login");
  }, [router]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }

  const completion = [profile.name, profile.owner, profile.phone, profile.address, profile.city, profile.pin].filter(Boolean).length / 6 * 100;

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 text-white md:px-7" style={{ background: "var(--navy)" }}>
        <Link href="/mechanic" className="flex items-center gap-2 font-extrabold text-white no-underline"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500"><Wrench size={20}/></span><span>RoadAssist Partner<small className="block text-[11px] font-normal text-slate-300">Grow your automotive business</small></span></Link>
        <div className="flex items-center gap-2"><Link href="/mechanic/profile" aria-label="Notifications" className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-white/10 text-white"><Bell size={18}/></Link><div className="grid h-10 w-10 place-items-center rounded-full bg-blue-100 font-extrabold text-[var(--navy)]">RK</div></div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pb-28 pt-5 md:px-7 md:pb-10">
        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-800">DEMO MODE · Illustrative data only. No real leads, payments or document uploads.</div>

        {section === "dashboard" && <>
          <MechanicHeader eyebrow="Partner overview" title="Good morning, Rajesh" subtitle="Your illustrative business performance today." />
          <div className="mb-4 rounded-[18px] p-5 text-white" style={{ background: "linear-gradient(120deg,#101D32,#203B64)" }}>
            <div className="text-[11px] font-extrabold text-blue-200">YOUR BUSINESS STATUS</div><h2 className="my-1 text-xl font-extrabold">{status === "Available" ? "Available for jobs" : status}</h2><p className="mb-3 text-xs text-blue-100">Demo status used in availability-based searches.</p>
            <div className="flex flex-wrap gap-2">{(["Available","Busy","Away","Closed"] as const).map((item) => <button key={item} onClick={() => { setStatus(item); mockRepository.updateMechanicAvailability("m1", item); notify(`Status changed to ${item}.`); }} className={`rounded-lg border px-3 py-2 text-xs ${status === item ? "border-white bg-white font-bold text-[var(--navy)]" : "border-white/30 bg-white/10 text-white"}`}>{item}</button>)}</div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{analytics.weekly.map((value, index) => <div className="card" key={index}><strong className="block text-2xl">{value.toLocaleString()}</strong><span className="text-xs muted">{["Search appearances","Profile visits","Call-button clicks"][index]}</span></div>)}</div>
          <div className="mt-4 grid gap-4 md:grid-cols-2"><div className="card"><h3>Weekly listing views</h3><div className="flex h-36 items-end gap-2 border-b border-[var(--line)]">{analytics.views.map((value, index) => <div className="flex flex-1 flex-col items-center text-[10px] muted" key={index}><div className="w-full max-w-7 rounded-t-md bg-blue-500" style={{ height: `${value * 1.1}px` }} /><span className="mt-1">{analytics.labels[index]}</span></div>)}</div></div><div className="card"><h3>Profile completion</h3><strong>{Math.round(completion)}%</strong><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: `${completion}%` }}/></div><Link href="/mechanic/business" className="mt-3 block text-xs font-bold text-blue-600 no-underline">Complete profile →</Link></div></div>
        </>}

        {section === "business" && <>
          <MechanicHeader eyebrow="Business workspace" title="Manage your business" subtitle="Keep your listing accurate and customer-ready." />
          <div className="card"><div className="mb-3 flex justify-between"><h3>Business profile</h3><span className="pill pill-green">{Math.round(completion)}% complete</span></div>
            <div className="grid gap-3 md:grid-cols-2">{(["name","owner","phone","address","city","pin"] as const).map((field) => <div className="field" key={field}><label>{field === "pin" ? "PIN code" : field[0].toUpperCase()+field.slice(1)}</label><input value={profile[field]} onChange={(event) => setProfile({ ...profile, [field]: event.target.value })}/></div>)}</div>
            <div className="field mt-3"><label>Business description</label><textarea defaultValue="Reliable multi-brand vehicle repair and emergency roadside assistance." /></div><button className="btn w-full" onClick={() => notify("Business profile saved locally.")}>Save business profile</button>
          </div>
          <div className="card mt-4"><h3>Documents & verification</h3><p className="tiny muted">Choose local files to preview. Nothing is uploaded.</p><div className="field"><label>Business registration or shop photograph</label><input type="file" accept="image/*,.pdf" multiple onChange={(event) => setSelectedFiles(Array.from(event.target.files || []).map((file) => file.name))}/></div>{selectedFiles.map((name) => <span key={name} className="mr-2 mt-2 inline-block rounded-lg bg-blue-50 px-2 py-1 text-xs">{name}</span>)}</div>
          <div className="card mt-4"><h3>Operating hours</h3>{["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((day) => <div key={day} className="grid grid-cols-[68px_1fr_1fr] items-center gap-2 border-b border-[var(--line)] py-2 text-xs"><b>{day.slice(0,3)}</b><input className="control" type="time" defaultValue="09:00"/><input className="control" type="time" defaultValue="20:00"/></div>)}</div>
        </>}

        {section === "insights" && <>
          <MechanicHeader eyebrow="Business intelligence" title="Customer insights" subtitle="Illustrative demo analytics." />
          <div className="grid gap-3 md:grid-cols-3">{["1,284 appearances","326 profile visits","74 call clicks"].map((item) => <div className="card" key={item}><strong>{item}</strong></div>)}</div>
          <div className="card mt-4"><h3>Popular vehicle categories</h3>{analytics.popularVehicles.map((value,index) => <div key={index} className="mb-3"><div className="mb-1 flex justify-between text-xs"><span>{["Cars","Two-wheelers","Mini trucks","Other"][index]}</span><b>{value}%</b></div><div className="h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-500" style={{ width: `${value}%` }}/></div></div>)}</div>
        </>}

        {section === "plans" && <>
          <MechanicHeader eyebrow="Plans & billing" title="Subscription" subtitle="All prices are illustrative demo pricing." />
          <div className="grid gap-3 md:grid-cols-3">{subscriptions.map((plan) => <div className={"card " + (plan.featured ? "ring-2 ring-blue-500" : "")} key={plan.id}><h3>{plan.name}</h3><strong className="text-2xl">₹{plan.monthly}</strong><span className="text-xs muted"> / month</span><ul className="mt-3 text-sm muted">{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><button className="btn mt-3 w-full" onClick={() => notify(`${plan.name} selected for demo billing.`)}>Select plan</button></div>)}</div>
        </>}

        {section === "billing" && <>
          <MechanicHeader eyebrow="Billing centre" title="Payment history" subtitle="No real payments were collected." />
          <div className="card"><div className="grid gap-2">{payments.map((payment) => <div key={payment.id} className="flex items-center justify-between border-b border-[var(--line)] py-3"><div><b className="block text-sm">{payment.plan} · {payment.cycle}</b><span className="tiny muted">{payment.id} · {payment.date}</span></div><div className="text-right"><b>₹{payment.amount}</b><span className="pill pill-green ml-2">{payment.status}</span></div></div>)}</div></div>
        </>}

        {section === "profile" && <>
          <MechanicHeader eyebrow="Account & preferences" title="Profile & settings" subtitle="Manage your partner account." />
          <div className="card"><b>Rajesh Kumar</b><p className="tiny muted">Owner · Rajesh Auto Care</p><button className="btn btn-ghost mt-2" onClick={() => notify("Language preference saved for demo.")}>Language: English</button></div>
          <button className="btn btn-danger mt-4 w-full" onClick={() => { localStorage.removeItem("roadassist-session"); router.push("/login"); }}><LogOut size={17}/>Log out</button>
        </>}
      </main>
      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--line)] bg-white/95 px-2 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 backdrop-blur md:left-1/2 md:max-w-3xl md:-translate-x-1/2 md:bottom-4 md:rounded-2xl md:border" aria-label="Mechanic navigation">
        <div className="grid grid-cols-5 gap-1"><MechanicNav href="/mechanic" active={section==="dashboard"} icon={<LayoutDashboard size={19}/>} label="Dashboard"/><MechanicNav href="/mechanic/business" active={section==="business"} icon={<Building2 size={19}/>} label="Business"/><MechanicNav href="/mechanic/insights" active={section==="insights"} icon={<BarChart3 size={19}/>} label="Insights"/><MechanicNav href="/mechanic/plans" active={section==="plans"} icon={<CreditCard size={19}/>} label="Plans"/><MechanicNav href="/mechanic/profile" active={section==="profile"} icon={<UserRound size={19}/>} label="Profile"/></div>
      </nav>
      {toast && <div role="status" className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[var(--navy)] px-4 py-3 text-sm text-white shadow-xl">{toast}</div>}
    </div>
  );
}

function MechanicHeader({ eyebrow,title,subtitle }:{eyebrow:string,title:string,subtitle:string}) { return <div className="mb-5"><div className="text-[11px] font-extrabold uppercase tracking-wider muted">{eyebrow}</div><h1 className="mb-1 mt-1 text-2xl font-extrabold">{title}</h1><p className="m-0 text-sm muted">{subtitle}</p></div>; }
function MechanicNav({ href,active,icon,label }: { href:string;active:boolean;icon:React.ReactNode;label:string }) { return <Link href={href} className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-bold no-underline ${active ? "bg-blue-50 text-blue-700" : "text-slate-500"}`}>{icon}{label}</Link>; }
