export const BACKEND_API_URL = "https://realtime-worker-api-prod.vedgupta.in";
export const APP_DISPLAY_NAME = "Raees Copilot";
/**
 * Raees Copilot fork: run fully local, no upstream account needed.
 * When true, the app skips sign-in and the approval gate and works with
 * local BYOK keys only (LLM + STT in Settings). Cloud sync, announcements
 * and usage reporting to the upstream worker are off.
 */
export const LOCAL_ONLY_MODE = true;
/** Matches worker MAX_IMAGES_PER_REQUEST — keep in sync. */
export const MAX_IMAGES = 4;
export const APPROVAL_CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_APPROVAL_CONTACT_EMAIL || "contact@vedgupta.in";
export const GITHUB_REPO_URL =
  "https://github.com/Jaani2634/raees-copilot";
