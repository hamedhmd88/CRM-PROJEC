"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Mail,
  LockKeyhole,
} from "lucide-react";
import { usePreferences } from "@/components/providers";
import { AuthLayout } from "@/features/auth/components/auth-layout/auth-layout";
import { Button } from "@/components/ui/button/button";
import { Field } from "@/components/ui/field/field";
import { IconButton } from "@/components/ui/icon-button/icon-button";
import { Input } from "@/components/ui/input/input";
import { ApiFailure, postAuth } from "@/lib/api-client";
import { notify } from "@/components/ui/feedback/feedback";

type Mode = "sign-in" | "forgot" | "reset";
/** Reset tokens are read from the URL fragment and sent only to the same-origin auth endpoint. */
export function AuthForm({ mode }: { mode: Mode }) {
  const { t, locale } = usePreferences();
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);
  const [failure, setFailure] = useState("");
  const schema = z.object({
    email: mode === "reset" ? z.string() : z.email(),
    password:
      mode === "forgot"
        ? z.string()
        : z
            .string()
            .min(mode === "reset" ? 15 : 1)
            .max(128),
  });
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });
  const hasPassword = Boolean(
    useWatch({ control: form.control, name: "password" }),
  );
  async function submit(values: z.infer<typeof schema>) {
    setFailure("");
    try {
      if (mode === "sign-in") {
        await postAuth("sign-in/email", {
          email: values.email,
          password: values.password,
          rememberMe: false,
        });
        sessionStorage.setItem("crm-login-success", "1");
        window.location.replace("/");
      } else if (mode === "forgot") {
        await postAuth("request-password-reset", { email: values.email });
        setDone(true);
      } else {
        const token = new URLSearchParams(location.hash.slice(1)).get("token");
        if (!token) {
          setFailure(t.invalid);
          return;
        }
        await postAuth("reset-password", {
          token,
          newPassword: values.password,
        });
        history.replaceState(null, "", "/reset-password");
        setDone(true);
      }
    } catch (error) {
      if (error instanceof ApiFailure && error.status === 400) {
        for (const field of error.fields) {
          if (field.path === "email" && mode !== "reset")
            form.setError("email", { message: t.invalid });
          if (
            (field.path === "password" || field.path === "newPassword") &&
            mode !== "forgot"
          ) {
            form.setError("password", { message: t.invalid });
          }
        }
      }
      setFailure(
        error instanceof ApiFailure && error.status === 429
          ? t.rateLimited
          : error instanceof ApiFailure && error.status !== 0
            ? t.invalid
            : t.network,
      );
      if (mode === "sign-in") {
        const message =
          error instanceof ApiFailure && error.status === 429
            ? t.rateLimited
            : error instanceof ApiFailure && error.status === 0
              ? t.network
              : locale === "fa-IR"
                ? "نشانی ایمیل یا گذرواژه درست نیست."
                : "Email or password is incorrect.";
        notify({ id: "sign-in-error", tone: "error", message });
      }
    }
  }
  const title =
    mode === "sign-in" ? t.signIn : mode === "forgot" ? t.recovery : t.reset;
  const isFa = locale === "fa-IR";
  const emailError = form.formState.errors.email
    ? isFa
      ? "نشانی ایمیل معتبر وارد کنید."
      : "Enter a valid email address."
    : undefined;
  const passwordError = form.formState.errors.password
    ? mode === "reset"
      ? isFa
        ? "گذرواژه باید دست‌کم ۱۵ نویسه داشته باشد."
        : "Use at least 15 characters."
      : isFa
        ? "گذرواژه را وارد کنید."
        : "Enter your password."
    : undefined;
  const description = isFa
    ? "گذرواژه جدیدی با دست‌کم ۱۵ نویسه انتخاب کنید."
    : "Choose a new password with at least 15 characters.";
  return (
    <AuthLayout>
      <div className="auth-heading">
        <svg
          className="auth-logo"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m11 31 12-17 14 18M11 31l26 1"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="23" cy="14" r="5" fill="currentColor" />
          <circle cx="11" cy="31" r="5" fill="currentColor" />
          <circle cx="37" cy="32" r="5" fill="currentColor" />
        </svg>
        <div>
          <h1>
            {mode === "sign-in"
              ? isFa
                ? "خوش آمدید!"
                : "Welcome back!"
              : title}
          </h1>
          {mode === "reset" && <p>{description}</p>}
        </div>
      </div>
      {done ? (
        <div role="status" className="notice">
          {mode === "forgot" ? t.recoverySent : t.resetDone}
        </div>
      ) : (
        <form
          className="auth-form"
          onSubmit={form.handleSubmit(submit)}
          noValidate
        >
          {mode !== "reset" && (
            <Field id="email" label={t.email} error={emailError}>
              <div className="auth-input-wrap">
                <Mail
                  className="auth-input-icon"
                  size={19}
                  aria-hidden="true"
                />
                <Input
                  id="email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  aria-invalid={!!form.formState.errors.email}
                  aria-describedby={emailError ? "email-error" : undefined}
                  {...form.register("email")}
                />
              </div>
            </Field>
          )}
          {mode !== "forgot" && (
            <Field
              id="password"
              label={mode === "reset" ? t.newPassword : t.password}
              error={passwordError}
            >
              <div className="auth-input-wrap">
                <LockKeyhole
                  className="auth-input-icon"
                  size={19}
                  aria-hidden="true"
                />
                <Input
                  id="password"
                  type={visible && hasPassword ? "text" : "password"}
                  dir="ltr"
                  autoComplete={
                    mode === "reset" ? "new-password" : "current-password"
                  }
                  aria-invalid={!!form.formState.errors.password}
                  aria-describedby={
                    passwordError ? "password-error" : undefined
                  }
                  {...form.register("password")}
                />
                {hasPassword && (
                  <IconButton
                    label={visible ? t.hidePassword : t.showPassword}
                    title=""
                    onClick={() => setVisible(!visible)}
                  >
                    {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                  </IconButton>
                )}
              </div>
            </Field>
          )}
          {failure && (
            <div role="alert" className="notice notice--error">
              {failure}
            </div>
          )}
          {mode === "sign-in" && (
            <div className="auth-links">
              <Link href="/forgot-password">{t.forgot}</Link>
            </div>
          )}
          <Button
            className="auth-submit"
            type="submit"
            pending={form.formState.isSubmitting}
          >
            {mode === "forgot" ? t.sendReset : title}
            <span className="auth-submit-arrow" aria-hidden="true">
              <ArrowRight size={20} className="directional" />
            </span>
          </Button>
        </form>
      )}
      {mode !== "sign-in" && (
        <div className="auth-links">
          <Link href="/sign-in">
            <ArrowLeft size={16} className="directional" />
            {t.back}
          </Link>
        </div>
      )}
    </AuthLayout>
  );
}
