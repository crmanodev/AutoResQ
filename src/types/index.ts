export type Role = "customer" | "mechanic";

export interface User {
  id: string;
  role: Role;
  name: string;
  phone: string;
  language: string;
}

export interface Vehicle {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Mechanic {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  distance: number;
  available: boolean;
  verified: boolean;
  roadside: boolean;
  address: string;
  phone: string;
  hours: string;
  vehicles: string[];
  services: string[];
  lat: number;
  lng: number;
  status: "Available" | "Busy" | "Away" | "Closed";
  profileCompletion: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  role: Role;
}

