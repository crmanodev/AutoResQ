import CustomerApp from "@/features/customer/CustomerApp";
import { Suspense } from "react";
export default function MechanicDetailPage() {
  return <Suspense fallback={<div className="p-6 text-sm muted">Loading mechanic details...</div>}><CustomerApp section="search" /></Suspense>;
}
