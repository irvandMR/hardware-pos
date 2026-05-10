import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function formatNumber(value: number): string { return new Intl.NumberFormat().format(value); }
export function formatCurrency(value: number, currency = "USD"): string { return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(value); }
export function truncate(text: string, length: number): string { return text.length > length ? text.slice(0, length) + "…" : text; }
export function getInitials(name: string): string { return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2); }
export function formatIDR(amount: number): string { return `USh ${amount.toLocaleString("en-UG", { maximumFractionDigits: 0 })}`; }
