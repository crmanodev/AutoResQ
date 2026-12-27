"use client";

import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Bell, Bike, Bus, Car, ChevronLeft, CircleHelp, HeartHandshake, Home, LocateFixed, MapPin, Search, Truck, UserRound, Wrench } from "lucide-react";
import { mockRepository } from "@/data/repositories/mockRepository";
import type { Mechanic } from "@/types";

type Section = "home" | "search" | "recent" | "help" | "profile";

const vehicleIcons = { bike: Bike, car: Car, truck: Truck, bus: Bus, wrench: Wrench };

export default function CustomerApp({ section = "home", mechanicId }: { section?: Section; mechanicId?: string }) {
  const router = useRouter();
  const params = useParams<{ id?: string }>();
  const resolvedMechanicId = mechanicId || params?.id;
  const vehicles = mockRepository.getVehicles();
  const [vehicle, setVehicle] = useState("Car");
  const [issue, setIssue] = useState("Tyre Puncture");
  const [radius, setRadius] = useState(5);
  const [sort, setSort] = useState("distance");
  const [verified, setVerified] = useState(false);
  const [available, setAvailable] = useState(false);
  const [toast, setToast] = useState("");
  const [profileName] = useState(() => {
    if (typeof window === "undefined") return "Manoj";
    try {
      const session = JSON.parse(localStorage.getItem("roadassist-session") || "{}") as { name?: string };
      return session.name || "Manoj";
    } catch { return "Manoj"; }
  });
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("roadassist-session");
    if (raw) {
      try {
        const session = JSON.parse(raw) as { role?: string; name?: string };
        if (session.role !== "customer") router.replace("/login");
      } catch { router.replace("/login"); }
    } else router.replace("/login");
  }, [router]);

  const mechanics = useMemo(() => {
    let list = mockRepository.searchNearbyMechanics({ radius, vehicle, availableOnly: available, verifiedOnly: verified });
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "distance") list = [...list].sort((a, b) => a.distance - b.distance);
    return list;
  }, [radius, vehicle, available, verified, sort]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }

  const detail = resolvedMechanicId ? mockRepository.getMechanicById(resolvedMechanicId) : undefined;

  return (
    <div className="mx-auto min-h-screen max-w-[520px] bg-[var(--bg)] pb-24 md:my-6 md:min-h-[calc(100vh-48px)] md:rounded-[28px] md:shadow-2xl">
      {!resolvedMechanicId && (
        <header className="rounded-b-[26px] px-5 pb-5 pt-[calc(16px+env(safe-area-inset-top))] text-white" style={{ background: "var(--navy)" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-extrabold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500"><LifeIcon /></span>RoadAssist</div>
            <Link href="/customer/help" aria-label="Notifications" className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-white/10 text-white"><Bell size={20} /></Link>
          </div>
          <div className="mt-4 text-xs text-slate-300">YOUR CURRENT LOCATION <strong className="block text-sm text-white">Coimbatore, Tamil Nadu</strong></div>
        </header>
      )}
      <main className="px-4 py-[18px]">
        {section === "home" && (
          <>
            <div className="mb-4 flex items-center justify-between"><div><div className="tiny muted">GOOD MORNING</div><h1 className="m-0 text-[21px] font-extrabold">Hello, {profileName}</h1></div><div className="grid h-10 w-10 place-items-center rounded-full bg-blue-100 font-extrabold text-blue-700">{profileName[0]}</div></div>
            <section className="relative overflow-hidden rounded-[24px] p-6 text-white" style={{ background: "linear-gradient(130deg,#122642,#1e4e91)" }}>
              <div className="text-[11px] font-extrabold uppercase tracking-[1.2px] text-blue-200">24/7 roadside support</div>
              <h2 className="mb-2 mt-2 max-w-[260px] text-[26px] leading-[1.12]">Vehicle trouble?</h2>
              <p className="mb-4 max-w-[250px] text-[13px] text-blue-100">Find trusted nearby mechanics and get moving again in minutes.</p>
              <Link href="/customer/search" className="btn bg-white text-[#17428A] no-underline">Find Mechanics <Search size={18} /></Link>
            </section>
            <SectionTitle title="Select your vehicle" action="View all" href="/customer/search" />
            <div className="grid grid-cols-3 gap-2">
              {vehicles.slice(0, 6).map((item) => {
                const Icon = vehicleIcons[item.icon as keyof typeof vehicleIcons] || Wrench;
                return <button key={item.id} onClick={() => { setVehicle(item.name); notify(`${item.name} selected`); }} className={`min-h-[95px] rounded-[17px] border p-3 text-center ${vehicle === item.name ? "border-blue-600 bg-blue-50" : "border-[var(--line)] bg-white"}`}><Icon className="mx-auto mb-2" size={24}/><b className="text-xs">{item.name}</b></button>;
              })}
            </div>
            <SectionTitle title="Quick assistance" />
            <div className="card flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-xl bg-red-50 text-red-600"><HeartHandshake /></div><div className="flex-1"><b>Need urgent help?</b><div className="tiny muted">Call our demo support line.</div></div><a className="btn btn-secondary no-underline" href="tel:18001234567">Call</a></div>
          </>
        )}

        {section === "search" && (
          <>
            <PageHeader title="Find nearby mechanics" back="/customer" />
            <div className="card mb-3">
              <div className="field mb-3"><label>Vehicle category</label><select value={vehicle} onChange={(event) => setVehicle(event.target.value)}>{vehicles.map((item) => <option key={item.id}>{item.name}</option>)}</select></div>
              <div className="field mb-3"><label>Issue</label><select value={issue} onChange={(event) => setIssue(event.target.value)}>{["Tyre Puncture","Battery Problem","Engine Problem","Towing Required","General Mechanical Repair"].map((item) => <option key={item}>{item}</option>)}</select></div>
              <div className="field mb-3"><label>Optional description</label><textarea placeholder="Tell the mechanic a little more..." /></div>
              <div className="field mb-3"><label>Optional photo</label><input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) setPhoto(URL.createObjectURL(file)); }} />{photo && <img className="mt-2 max-h-40 w-full rounded-xl object-cover" src={photo} alt="Selected vehicle preview" />}</div>
            </div>
            <div className="card mb-3">
              <div className="flex items-center justify-between"><b className="flex items-center gap-2"><LocateFixed size={18}/>Search location</b><span className="pill pill-green">Demo location</span></div>
              <p className="mb-1 mt-2 text-sm muted">Coimbatore, Tamil Nadu, India</p>
              <div className="tiny muted">Illustrative coordinates · 11.0168, 76.9558</div>
              <div className="mt-3 flex gap-2"><button className="btn btn-secondary flex-1" onClick={() => notify("GPS location used for this demo search only.")}>Use location</button><button className="btn btn-ghost flex-1" onClick={() => notify("Current demo location retained.")}>Change</button></div>
            </div>
            <div className="flex gap-2 overflow-auto py-2">{[5,10,25,50].map((value) => <button key={value} onClick={() => setRadius(value)} className={`whitespace-nowrap rounded-full border px-3 py-2 text-xs font-bold ${radius === value ? "border-blue-300 bg-blue-50 text-blue-700" : "border-[var(--line)] bg-white"}`}>{value} KM</button>)}</div>
            <div className="mt-2 flex flex-wrap gap-2"><button onClick={() => setAvailable((value) => !value)} className={`rounded-full border px-3 py-2 text-xs font-bold ${available ? "border-blue-300 bg-blue-50 text-blue-700" : "border-[var(--line)] bg-white"}`}>Available now</button><button onClick={() => setVerified((value) => !value)} className={`rounded-full border px-3 py-2 text-xs font-bold ${verified ? "border-blue-300 bg-blue-50 text-blue-700" : "border-[var(--line)] bg-white"}`}>Verified</button></div>
            <div className="mt-3 flex items-center justify-between"><h2 className="text-base font-extrabold">{mechanics.length} matching shops</h2><select className="control max-w-[150px]" value={sort} onChange={(event) => setSort(event.target.value)}><option value="distance">Nearest first</option><option value="rating">Highest rated</option></select></div>
            <div className="mt-3 grid gap-3">
              {mechanics.map((mechanic) => <MechanicCard key={mechanic.id} mechanic={mechanic} />)}
              {mechanics.length === 0 && <div className="card text-center"><Wrench className="mx-auto text-slate-400"/><h3>No matching mechanics</h3><button className="btn" onClick={() => { setRadius(50); setAvailable(false); setVerified(false); }}>Clear and search wider</button></div>}
            </div>
          </>
        )}
        {section === "recent" && <><PageHeader title="Recent searches" back="/customer" /><div className="card"><b>Coimbatore · 5 KM</b><p className="tiny muted">Illustrative recent demo search</p><span className="pill">Car · Tyre Puncture</span></div></>}
        {section === "help" && <><PageHeader title="Help & support" back="/customer" /><div className="card"><div className="flex gap-3 border-b border-[var(--line)] py-3"><CircleHelp/><div><b>How it works</b><p className="tiny muted">Choose a vehicle and issue, then compare sample nearby mechanics.</p></div></div><div className="mt-3"><b>Safety notice</b><p className="tiny muted">Move to a safe place away from traffic and use hazard lights.</p></div></div><p className="tiny muted text-center">RoadAssist is a demonstration interface. It does not dispatch real mechanics.</p></>}
        {section === "profile" && <><PageHeader title="Your profile" back="/customer" /><div className="card"><div className="flex items-center gap-3"><div className="grid h-14 w-14 place-items-center rounded-full bg-blue-100 text-xl font-extrabold text-blue-700">{profileName[0]}</div><div><b>{profileName}</b><p className="tiny muted">+91 98765 43210 · Demo account</p></div></div></div><div className="card mt-3"><div className="field"><label>Preferred language</label><select defaultValue="English"><option>English</option><option>தமிழ்</option><option>हिन्दी</option></select></div><button className="btn btn-danger w-full" onClick={() => { localStorage.removeItem("roadassist-session"); router.push("/login"); }}>Log out</button></div></>}
        {detail && <><PageHeader title="Mechanic details" back="/customer/search" /><div className="card text-white" style={{ background: "linear-gradient(130deg,#10223B,#2563EB)" }}><Wrench/><h2 className="mt-3 text-xl">{detail.name}</h2><p className="text-sm text-blue-100">{detail.address}</p><div className="mt-3 flex gap-2"><span className="pill pill-green">{detail.verified ? "Verified" : "Unverified"}</span><span className="pill">{detail.available ? "Available" : "Closed"}</span></div></div><div className="card mt-3"><b>Services</b><p className="tiny muted">{detail.services.join(" · ")}</p><a className="btn mt-3 w-full no-underline" href={`tel:${detail.phone}`}>Call mechanic</a></div></>}
      </main>
      {section !== "search" && (
        <nav className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-[520px] -translate-x-1/2 justify-around border-t border-[var(--line)] bg-white/95 px-2 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 backdrop-blur md:bottom-6 md:rounded-b-[28px]" aria-label="Customer navigation">
          <NavItem href="/customer" active={section === "home"} icon={<Home size={20}/>} label="Home"/>
          <NavItem href="/customer/search" active={false} icon={<Search size={20}/>} label="Search"/>
          <NavItem href="/customer/recent" active={section === "recent"} icon={<MapPin size={20}/>} label="Recent"/>
          <NavItem href="/customer/help" active={section === "help"} icon={<CircleHelp size={20}/>} label="Help"/>
          <NavItem href="/customer/profile" active={section === "profile"} icon={<UserRound size={20}/>} label="Profile"/>
        </nav>
      )}
      {toast && <div role="status" className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[var(--navy)] px-4 py-3 text-sm text-white shadow-xl">{toast}</div>}
    </div>
  );
}

function LifeIcon() { return <HeartHandshake size={22}/>; }
function SectionTitle({ title, action, href }: { title: string; action?: string; href?: string }) { return <div className="mb-3 mt-5 flex items-center justify-between"><h3 className="m-0 text-base font-extrabold">{title}</h3>{action && <Link href={href || "/"} className="text-xs font-bold text-blue-600 no-underline">{action}</Link>}</div>; }
function PageHeader({ title, back }: { title: string; back: string }) { return <div className="mb-4 flex items-center gap-3"><Link href={back} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[var(--ink)] shadow"><ChevronLeft /></Link><h2 className="m-0 text-xl font-extrabold">{title}</h2></div>; }
function NavItem({ href, active, icon, label }: { href: string; active: boolean; icon: React.ReactNode; label: string }) { return <Link href={href} className={`flex min-w-14 flex-col items-center gap-1 px-2 py-1 text-[10px] font-bold no-underline ${active ? "text-blue-600" : "text-slate-400"}`}>{icon}{label}</Link>; }
function MechanicCard({ mechanic }: { mechanic: Mechanic }) {
  return <article className="card"><div className="flex gap-3"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700"><Wrench /></div><div><h3 className="m-0 text-sm font-extrabold">{mechanic.name}</h3><p className="tiny muted m-0">{mechanic.address}</p><p className="mt-2 text-xs font-bold text-amber-700">★ {mechanic.rating} · {mechanic.distance} km</p></div></div><div className="mt-3 flex gap-2 flex-wrap"><span className={`pill ${mechanic.verified ? "pill-green" : "pill-orange"}`}>{mechanic.verified ? "Verified" : "Unverified"}</span><span className={`pill ${mechanic.available ? "pill-green" : "pill-red"}`}>{mechanic.available ? "Available" : mechanic.status}</span></div><div className="mt-3 flex gap-2"><a href={`tel:${mechanic.phone}`} className="btn flex-1 no-underline">Call now</a><Link href={`/customer/mechanics/${mechanic.id}`} className="btn btn-secondary flex-1 no-underline">View details</Link></div></article>;
}
