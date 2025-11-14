import jwt from "jsonwebtoken";
import argon2 from "argon2";
import type { Request, Response } from "express";
import { AuthError } from "./errors.js";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";
const COOKIE_NAME = "auth";
const COOKIE_MAX_AGE_MS = 7 * 24 * 3600 * 1000; // 7 dager

type JwtPayload = { uid: string };

export function signJwt(uid: string): string {
  return jwt.sign({ uid } as JwtPayload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyJwt(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
}

export function getUserIdFromReq(req: Request): string | undefined {
  const token = req.cookies?.[COOKIE_NAME];
  const payload = token ? verifyJwt(token) : null;
  return payload?.uid;
}

export function setAuthCookie(res: Response, token: string) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: COOKIE_MAX_AGE_MS,
  });
}

export function clearAuthCookie(res: Response) {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function hashPassword(plain: string): Promise<string> {
  return argon2.hash(plain);
}

export async function verifyPassword(
  hash: string,
  plain: string
): Promise<boolean> {
  return argon2.verify(hash, plain);
}

export function requireAuth(userId?: string): string {
  if (!userId) throw new AuthError();
  return userId;
}
