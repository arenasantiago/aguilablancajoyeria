import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export type UserRole =
  | "SUPER_ADMIN"
  | "ORDER_OPERATOR"
  | "CATALOG_EDITOR"
  | "CUSTOMER";

export interface AuthSession {
  userId: string;
  email: string;
  fullName: string;
  role: UserRole;
}

export const SESSION_COOKIE_NAME = "ab_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8; // 8 horas

function getJwtSecretKey(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 24) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "JWT_SECRET debe configurarse con al menos 24 caracteres en producción."
      );
    }
    return new TextEncoder().encode(
      "dev-fallback-secret-aguila-blanca-no-usar-en-produccion"
    );
  }
  return new TextEncoder().encode(secret);
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(
  plain: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function signSessionToken(payload: AuthSession): Promise<string> {
  return new SignJWT({
    email: payload.email,
    fullName: payload.fullName,
    role: payload.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getJwtSecretKey());
}

export async function verifySessionToken(
  token: string
): Promise<AuthSession | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    if (!payload.sub || typeof payload.email !== "string") return null;
    return {
      userId: payload.sub,
      email: payload.email,
      fullName: typeof payload.fullName === "string" ? payload.fullName : "",
      role: (payload.role as UserRole) || "CUSTOMER",
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(session: AuthSession): Promise<void> {
  const token = await signSessionToken(session);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getCurrentSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

const DEFAULT_ADMIN_ROLES: UserRole[] = [
  "SUPER_ADMIN",
  "ORDER_OPERATOR",
  "CATALOG_EDITOR",
];

/**
 * Valida autenticación y autorización RBAC para rutas /api/v1/admin/*.
 * Devuelve la sesión si está autorizada o un NextResponse 401/403 listo para retornar.
 */
export async function requireAdmin(
  allowedRoles: UserRole[] = DEFAULT_ADMIN_ROLES
): Promise<
  | { ok: true; session: AuthSession }
  | { ok: false; response: NextResponse }
> {
  const session = await getCurrentSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: {
            code: "UNAUTHORIZED",
            message: "Sesión requerida para acceder a este recurso.",
          },
        },
        { status: 401 }
      ),
    };
  }

  if (!allowedRoles.includes(session.role)) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: {
            code: "FORBIDDEN",
            message: "No tienes permisos suficientes para realizar esta acción.",
          },
        },
        { status: 403 }
      ),
    };
  }

  return { ok: true, session };
}
