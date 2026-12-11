import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const procEnv =
    (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};

  const pickPublicVar = (...keys: string[]): string => {
    for (const key of keys) {
      const value = (env[key] ?? procEnv[key] ?? "").trim();
      if (value) return value;
    }
    return "";
  };

  // Only forward public client URL and Publishable/Anon key (never forward SECRET keys).
  const supabaseUrl = pickPublicVar(
    "VITE_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_URL",
    "SUPABASE_URL"
  );
  const supabasePublicKey = pickPublicVar(
    "VITE_SUPABASE_ANON_KEY",
    "VITE_SUPABASE_PUBLISHABLE_KEY",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_ANON_KEY"
  );

  return {
    base: "./",
    plugins: [react(), tailwindcss()],
    define: {
      __SUPABASE_URL__: JSON.stringify(supabaseUrl),
      __SUPABASE_PUBLIC_KEY__: JSON.stringify(supabasePublicKey),
    },
  };
});
