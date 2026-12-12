import { FeedbackEntry } from "../hooks/useMealPlannerStorage";

declare const __SUPABASE_URL__: string;
declare const __SUPABASE_PUBLIC_KEY__: string;

interface SupabaseFeedbackRow {
  id: number | string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface WorkshopRegistrationPayload {
  fullName: string;
  studentCode: string;
  email: string;
  goal: string;
}

function normalizeBaseUrl(rawUrl: string): string {
  return rawUrl
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/rest\/v1$/i, "");
}

const rawUrl =
  (typeof __SUPABASE_URL__ !== "undefined" ? __SUPABASE_URL__ : "") ||
  ((import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? "");
const rawKey =
  (typeof __SUPABASE_PUBLIC_KEY__ !== "undefined" ? __SUPABASE_PUBLIC_KEY__ : "") ||
  ((import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? "").trim() ||
  ((import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ?? "").trim();

const supabaseBaseUrl = normalizeBaseUrl(rawUrl);

export const isSupabaseConfigured = Boolean(supabaseBaseUrl && rawKey);

function buildHeaders(prefer?: string): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: rawKey,
    "Content-Type": "application/json",
  };

  // Legacy anon JWT keys (header.payload.signature) support Bearer Auth;
  // new sb_publishable_ keys only require the apikey header.
  if (rawKey.split(".").length === 3) {
    headers.Authorization = `Bearer ${rawKey}`;
  }

  if (prefer) {
    headers.Prefer = prefer;
  }

  return headers;
}

function mapFeedbackRow(row: SupabaseFeedbackRow): FeedbackEntry {
  const parsedDate = row.created_at ? new Date(row.created_at) : new Date();
  const formattedDate = Number.isNaN(parsedDate.getTime())
    ? new Date().toLocaleDateString("vi-VN")
    : parsedDate.toLocaleDateString("vi-VN");

  return {
    id: String(row.id),
    rating: Number(row.rating) || 5,
    comment: row.comment,
    createdAt: formattedDate,
  };
}

async function extractErrorMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { message?: string; hint?: string };
    if (data?.message) return data.message;
  } catch {
    // Ignore JSON parse error
  }
  return `HTTP ${response.status}`;
}

export async function fetchSharedFeedback(limit = 20): Promise<FeedbackEntry[]> {
  if (!isSupabaseConfigured) return [];

  const endpoint = `${supabaseBaseUrl}/rest/v1/feedback?select=id,rating,comment,created_at&order=created_at.desc&limit=${limit}`;
  const response = await fetch(endpoint, {
    method: "GET",
    headers: buildHeaders(),
  });

  if (!response.ok) {
    throw new Error(await extractErrorMessage(response));
  }

  const rows = (await response.json()) as SupabaseFeedbackRow[];
  return Array.isArray(rows) ? rows.map(mapFeedbackRow) : [];
}

export async function createSharedFeedback(
  rating: number,
  comment: string
): Promise<FeedbackEntry> {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase chưa được cấu hình.");
  }

  const cleanComment = comment.trim().slice(0, 500) || "Đánh giá nhanh trải nghiệm website.";
  const clampedRating = Math.min(5, Math.max(1, Math.round(rating)));

  const response = await fetch(`${supabaseBaseUrl}/rest/v1/feedback`, {
    method: "POST",
    headers: buildHeaders("return=representation"),
    body: JSON.stringify({
      rating: clampedRating,
      comment: cleanComment,
    }),
  });

  if (!response.ok) {
    throw new Error(await extractErrorMessage(response));
  }

  const created = (await response.json()) as SupabaseFeedbackRow[];
  if (Array.isArray(created) && created[0]) {
    return mapFeedbackRow(created[0]);
  }

  return {
    id: `${Date.now()}`,
    rating: clampedRating,
    comment: cleanComment,
    createdAt: new Date().toLocaleDateString("vi-VN"),
  };
}

export async function submitWorkshopRegistration(
  payload: WorkshopRegistrationPayload
): Promise<void> {
  if (!isSupabaseConfigured) return;

  const response = await fetch(`${supabaseBaseUrl}/rest/v1/workshop_registrations`, {
    method: "POST",
    // return=minimal is required because public RLS only grants INSERT (no SELECT)
    headers: buildHeaders("return=minimal"),
    body: JSON.stringify({
      full_name: payload.fullName.trim(),
      student_code: payload.studentCode.trim(),
      email: payload.email.trim(),
      goal: payload.goal.trim(),
    }),
  });

  if (!response.ok) {
    // Gracefully skip if optional workshop_registrations table has not been created yet
    if (response.status === 404) return;
    throw new Error(await extractErrorMessage(response));
  }
}

export async function notifyWorkshopByEmail(
  payload: WorkshopRegistrationPayload
): Promise<{ sent: boolean; configured: boolean }> {
  const response = await fetch("/api/workshop-notify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: payload.fullName.trim(),
      studentCode: payload.studentCode.trim(),
      email: payload.email.trim(),
      goal: payload.goal.trim(),
    }),
  });

  if (response.status === 404) {
    return { sent: false, configured: false };
  }

  let data: { ok?: boolean; configured?: boolean; message?: string } | null = null;
  try {
    data = (await response.json()) as { ok?: boolean; configured?: boolean; message?: string };
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message || `HTTP ${response.status}`);
  }

  return {
    sent: Boolean(data?.ok),
    configured: Boolean(data?.configured),
  };
}
