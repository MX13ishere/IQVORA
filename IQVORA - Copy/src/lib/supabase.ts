import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();

const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    "IQVORA security configuration error: Supabase environment variables are missing."
  );
}

let parsedUrl: URL;

try {
  parsedUrl = new URL(supabaseUrl);
} catch {
  throw new Error(
    "IQVORA security configuration error: Invalid Supabase URL."
  );
}

const isLocalhost =
  parsedUrl.hostname === "localhost" ||
  parsedUrl.hostname === "127.0.0.1";

if (parsedUrl.protocol !== "https:" && !isLocalhost) {
  throw new Error(
    "IQVORA security configuration error: Supabase must use HTTPS."
  );
}

if (
  parsedUrl.username ||
  parsedUrl.password ||
  parsedUrl.search ||
  parsedUrl.hash
) {
  throw new Error(
    "IQVORA security configuration error: Supabase URL contains unexpected components."
  );
}

if (
  supabasePublishableKey.startsWith("eyJ") &&
  supabasePublishableKey.split(".").length !== 3
) {
  throw new Error(
    "IQVORA security configuration error: Invalid Supabase key format."
  );
}

export const supabase = createClient(
  parsedUrl.origin,
  supabasePublishableKey,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: "pkce",
    },
  }
);