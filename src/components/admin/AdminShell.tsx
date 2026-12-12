"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  Gem,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  Tag,
  Users,
} from "lucide-react";
import { EagleLogo } from "@/components/brand/EagleLogo";

interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
}

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/productos", label: "Productos e Inventario", icon: Gem },
  { href: "/admin/pedidos", label: "Pedidos y Envíos", icon: Package },
  { href: "/admin/clientes", label: "Clientes y Leads", icon: Users },
  { href: "/admin/cupones", label: "Cupones", icon: Tag },
  { href: "/admin/configuracion", label: "Configuración", icon: Settings },
];

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/v1/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (!data.authenticated || !data.user) {
          router.replace("/admin/login");
        } else {
          setUser(data.user);
        }
      })
      .catch(() => {
        if (active) router.replace("/admin/login");
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogout() {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F6F2] text-sm text-[#555B61]">
        Verificando sesión administrativa...
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#F7F6F2] text-[#17191C]">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#17191C] text-[#F7F6F2] lg:flex">
        <div className="border-b border-white/10 px-5 py-5">
          <EagleLogo variant="light" />
          <p className="mt-2 text-[10px] tracking-[0.2em] text-[#B7A18A] uppercase">
            Panel Administrativo
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-md px-3.5 py-2.5 text-xs font-medium transition ${
                  active
                    ? "bg-white/10 text-[#F7F6F2]"
                    : "text-[#C7CBD0] hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 text-[#B7A18A]" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-white/10 p-4 text-xs">
          <div>
            <p className="font-semibold text-[#F7F6F2]">{user.fullName}</p>
            <p className="text-[11px] text-[#C7CBD0]">{user.role}</p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 text-[#B7A18A] hover:underline"
            >
              Ver Tienda <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 text-[#C7CBD0] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" /> Salir
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col">
        {/* Mobile top nav */}
        <div className="flex items-center justify-between bg-[#17191C] px-4 py-3 text-[#F7F6F2] lg:hidden">
          <EagleLogo variant="light" />
          <button
            type="button"
            onClick={handleLogout}
            className="text-xs text-[#C7CBD0]"
          >
            Salir
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto border-b border-[#C7CBD0]/50 bg-white px-4 py-2 lg:hidden">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium ${
                pathname === item.href
                  ? "bg-[#17191C] text-white"
                  : "bg-[#E8EEF1] text-[#17191C]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <main className="flex-1 p-6 lg:p-8">
          <div className="mb-6 border-b border-[#C7CBD0]/50 pb-4">
            <h1 className="font-display text-3xl font-semibold">{title}</h1>
            {subtitle && (
              <p className="mt-1 text-xs text-[#555B61]">{subtitle}</p>
            )}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
