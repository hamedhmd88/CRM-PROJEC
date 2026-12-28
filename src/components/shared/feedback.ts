import { toast } from "sonner";

type Feedback = { id: string; message: string;
  tone: "success" | "error" | "warning" | "info" | "loading" | "progress" | "partial" | "action-required" };
/** Use a stable operation ID to replace repeated feedback. Only call success after confirmation. */
export function notify({ id, message, tone }: Feedback) {
  const renderer = tone === "progress" ? "loading" : tone === "partial" ? "warning" :
    tone === "action-required" ? "info" : tone;
  return toast[renderer](message, { id });
}
