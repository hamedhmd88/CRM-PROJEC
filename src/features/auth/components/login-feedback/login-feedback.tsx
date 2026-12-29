"use client";

import { useEffect } from "react";
import { Toaster } from "sonner";
import { usePreferences } from "@/components/providers";
import { notify } from "@/components/ui/feedback/feedback";

export function LoginFeedback({ workspace = false }: { workspace?: boolean }) {
  const { theme, locale, t } = usePreferences();
  useEffect(() => {
    if (!workspace || sessionStorage.getItem("crm-login-success") !== "1")
      return;
    sessionStorage.removeItem("crm-login-success");
    notify({
      id: "sign-in-success",
      tone: "success",
      message:
        locale === "fa-IR"
          ? "خوش آمدید! با موفقیت وارد شدید."
          : "Welcome back. You are signed in.",
    });
  }, [workspace, locale]);
  return (
    <Toaster
      theme={theme}
      dir={locale === "fa-IR" ? "rtl" : "ltr"}
      position={locale === "fa-IR" ? "bottom-left" : "bottom-right"}
      closeButton
      toastOptions={{ className: "crm-toast", closeButtonAriaLabel: t.dismiss }}
    />
  );
}
