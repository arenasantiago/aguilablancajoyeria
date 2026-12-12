"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";
import { EagleLogo } from "@/components/brand/EagleLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error?.message || "Credenciales incorrectas.");
      } else {
        router.replace("/admin");
      }
    } catch {
      setError("No se pudo conectar con el servidor de autenticación.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#17191C] px-4 py-12">
      <div className="w-full max-w-md rounded-lg border border-white/10 bg-[#F7F6F2] p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <EagleLogo variant="dark" />
          <h1 className="font-display mt-5 text-2xl font-semibold text-[#17191C]">
            Acceso Administrativo
          </h1>
          <p className="mt-1 text-xs text-[#555B61]">
            Ingresa con tu cuenta autorizada para gestionar catálogo, inventario
            y pedidos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#555B61]">
              Correo corporativo
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#C7CBD0] bg-white px-3.5 py-2.5 text-sm focus:border-[#17191C] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#555B61]">
              Contraseña
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#C7CBD0] bg-white px-3.5 py-2.5 text-sm focus:border-[#17191C] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-md bg-red-50 p-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#17191C] py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase hover:bg-[#555B61] disabled:opacity-50"
          >
            <Lock className="h-4 w-4 text-[#B7A18A]" />
            {loading ? "Validando..." : "Iniciar Sesión"}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-[#555B61]">
          <Link href="/" className="underline hover:text-[#17191C]">
            ← Volver a la tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
