"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LifeBuoy, ShieldCheck, Wrench } from "lucide-react";
import { verifyDemoOtp } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"customer" | "mechanic">("customer");
  const [phone, setPhone] = useState("9876543210");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");

  function continueDemo() {
    if (!/^\d{10}$/.test(phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (!verifyDemoOtp(otp)) {
      setError("Use the demo OTP 123456.");
      return;
    }
    localStorage.setItem("roadassist-session", JSON.stringify({
      role,
      name: role === "customer" ? "Manoj" : "Rajesh Kumar",
      userId: role === "customer" ? "customer-demo" : "mechanic-demo",
    }));
    router.push(role === "customer" ? "/customer" : "/mechanic");
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8" style={{ background: "linear-gradient(145deg,#101D32 0%,#1e4e91 100%)" }}>
      <section className="w-full max-w-md card">
        <div className="text-center mb-5">
          <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: "linear-gradient(145deg,#60A5FA,#2563EB)" }}>
            <LifeBuoy size={28} />
          </div>
          <h1 className="m-0 text-2xl font-extrabold">Welcome to RoadAssist</h1>
          <p className="muted text-sm mt-1">Choose a demo experience to continue</p>
        </div>
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 mb-4">
          <button className={`min-h-11 rounded-lg font-bold ${role === "customer" ? "bg-white text-blue-700 shadow" : "text-slate-500"}`} onClick={() => setRole("customer")}>Customer</button>
          <button className={`min-h-11 rounded-lg font-bold ${role === "mechanic" ? "bg-white text-blue-700 shadow" : "text-slate-500"}`} onClick={() => setRole("mechanic")}>Mechanic</button>
        </div>
        <div className="field mb-3">
          <label htmlFor="phone">Mobile number</label>
          <input id="phone" inputMode="numeric" maxLength={10} value={phone} onChange={(event) => setPhone(event.target.value)} />
        </div>
        {!otpSent ? (
          <button className="btn w-full" onClick={() => { setOtpSent(true); setError(""); }}>Send demo OTP</button>
        ) : (
          <>
            <div className="field mb-3">
              <label htmlFor="otp">Demo OTP</label>
              <input id="otp" inputMode="numeric" maxLength={6} value={otp} onChange={(event) => setOtp(event.target.value)} />
            </div>
            <button className="btn w-full" onClick={continueDemo}>Verify and continue</button>
          </>
        )}
        {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-700" role="alert">{error}</p>}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs muted">
          {role === "mechanic" ? <Wrench size={14} /> : <ShieldCheck size={14} />}
          Demo only · OTP 123456 · No SMS or real account
        </div>
      </section>
    </main>
  );
}
