import "server-only";
import { thawaniConfig } from "./env";

type Session = {
  session_id?: string;
  client_reference_id?: string;
  payment_status?: string;
  total_amount?: number;
};

type ThawaniResponse<T> = { success?: boolean; data?: T };

async function get<T>(path: string): Promise<T | null> {
  const cfg = thawaniConfig();
  const res = await fetch(`${cfg.apiBase}${path}`, {
    headers: { "thawani-api-key": cfg.secretKey },
    cache: "no-store",
  });
  const json = (await res.json().catch(() => null)) as ThawaniResponse<T> | null;
  if (!res.ok || !json?.success) return null;
  return json.data ?? null;
}

/**
 * Look a session up by our client_reference_id.
 * Tries the reference endpoint first, then falls back to scanning the
 * recent session list (API surface differs between Thawani versions).
 */
export async function findSessionByReference(
  reference: string
): Promise<Session | null> {
  const direct = await get<Session>(`/checkout/reference/${reference}`);
  if (direct?.client_reference_id === reference) return direct;

  const list = await get<Session[]>(`/checkout/session/?limit=40&skip=0`);
  if (Array.isArray(list)) {
    return list.find((s) => s.client_reference_id === reference) ?? null;
  }
  return null;
}

export function isPaid(session: Session | null): boolean {
  return session?.payment_status === "paid";
}
