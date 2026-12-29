import { createElement } from "react";
import { CircleAlert, CircleCheck, CircleHelp, Info, TriangleAlert } from "lucide-react";
import { toast } from "sonner";

export type FeedbackTone = "success" | "error" | "warning" | "info" | "loading" | "progress" | "partial" | "action-required";
type Feedback = { id: string; message: string; tone: FeedbackTone; action?: { label: string; onClick: () => void } };

const icons = { success: CircleCheck, error: CircleAlert, warning: TriangleAlert, info: Info,
  partial: TriangleAlert, "action-required": CircleHelp };

/** Stable operation IDs replace earlier messages. Persistent errors belong in the affected form. */
export function notify({ id, message, tone, action }: Feedback) {
  const renderer = tone === "progress" ? "loading" : tone === "partial" ? "warning" :
    tone === "action-required" ? "info" : tone;
  const icon = tone === "loading" || tone === "progress" ? undefined : createElement(icons[tone], { size: 19, strokeWidth: 1.8 });
  return toast[renderer](message, { id, action, icon, duration: renderer === "loading" ? Infinity : 4500,
    className: `crm-toast crm-toast--${tone}` });
}
