import users from "@/data/mock/users.json";
import vehicles from "@/data/mock/vehicles.json";
import mechanicsSeed from "@/data/mock/mechanics.json";
import notifications from "@/data/mock/notifications.json";
import services from "@/data/mock/services.json";
import subscriptions from "@/data/mock/subscriptions.json";
import payments from "@/data/mock/payments.json";
import analytics from "@/data/mock/analytics.json";
import type { Mechanic, NotificationItem, Role, User, Vehicle } from "@/types";

const mechanicKey = "roadassist-mechanics";

function readMechanics(): Mechanic[] {
  if (typeof window === "undefined") return mechanicsSeed as Mechanic[];
  try {
    const saved = localStorage.getItem(mechanicKey);
    return saved ? JSON.parse(saved) as Mechanic[] : mechanicsSeed as Mechanic[];
  } catch {
    return mechanicsSeed as Mechanic[];
  }
}

export const mockRepository = {
  getUsers: () => users as User[],
  getVehicles: () => vehicles as Vehicle[],
  getServices: () => services as string[],
  getMechanics: () => readMechanics(),
  getMechanicById: (id: string) => readMechanics().find((mechanic) => mechanic.id === id),
  searchNearbyMechanics(filters: { radius: number; vehicle?: string; availableOnly?: boolean; verifiedOnly?: boolean; rating?: number }) {
    return readMechanics().filter((mechanic) =>
      mechanic.distance <= filters.radius &&
      (!filters.vehicle || mechanic.vehicles.includes(filters.vehicle)) &&
      (!filters.availableOnly || mechanic.available) &&
      (!filters.verifiedOnly || mechanic.verified) &&
      (!filters.rating || mechanic.rating >= filters.rating)
    );
  },
  updateMechanicAvailability(id: string, status: Mechanic["status"]) {
    const mechanics = readMechanics().map((mechanic) => mechanic.id === id
      ? { ...mechanic, status, available: status === "Available" }
      : mechanic);
    if (typeof window !== "undefined") localStorage.setItem(mechanicKey, JSON.stringify(mechanics));
    return mechanics.find((mechanic) => mechanic.id === id);
  },
  getNotifications: (role: Role) => (notifications as NotificationItem[]).filter((item) => item.role === role),
  getSubscriptions: () => subscriptions,
  getPayments: () => payments,
  getAnalytics: () => analytics
};
