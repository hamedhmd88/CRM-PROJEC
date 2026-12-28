"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { usePreferences } from "@/components/providers";
import { AuthLayout } from "@/components/templates/page";
import { Button, Field, IconButton, Input } from "@/components/ui/primitives";
import { ApiFailure, postAuth } from "@/lib/api-client";

type Mode = "sign-in" | "forgot" | "reset";
/** Reset tokens are read from the URL fragment and sent only to the same-origin auth endpoint. */
export function AuthForm({ mode }: { mode: Mode }) {
  const { t } = usePreferences();
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);
  const [failure, setFailure] = useState("");
  const schema = z.object({
    email: mode === "reset" ? z.string() : z.email(),
    password: mode === "forgot" ? z.string() : z.string().min(mode === "reset" ? 15 : 1).max(128),
  });
  const form = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "" } });
  async function submit(values: z.infer<typeof schema>) {
    setFailure("");
    try {
      if (mode === "sign-in") {
        await postAuth("sign-in/email", { email: values.email, password: values.password, rememberMe: false });
        window.location.replace("/");
      } else if (mode === "forgot") {
        await postAuth("request-password-reset", { email: values.email });
        setDone(true);
      } else {
        const token = new URLSearchParams(location.hash.slice(1)).get("token");
        if (!token) { setFailure(t.invalid); return; }
        await postAuth("reset-password", { token, newPassword: values.password });
        history.replaceState(null, "", "/reset-password");
        setDone(true);
      }
    } catch (error) {
      if (error instanceof ApiFailure && error.status === 400) {
        for (const field of error.fields) {
          if (field.path === "email" && mode !== "reset") form.setError("email", { message: t.invalid });
          if ((field.path === "password" || field.path === "newPassword") && mode !== "forgot") {
            form.setError("password", { message: t.invalid });
          }
        }
      }
      setFailure(error instanceof ApiFailure && error.status === 429 ? t.rateLimited :
        error instanceof ApiFailure && error.status !== 0 ? t.invalid : t.network);
    }
  }
  const title = mode === "sign-in" ? t.signIn : mode === "forgot" ? t.recovery : t.reset;
  return <AuthLayout><div className="auth-heading"><div className="eyebrow">{t.brand}</div><h1>{title}</h1></div>
    {done ? <div role="status" className="notice">{mode === "forgot" ? t.recoverySent : t.resetDone}</div> :
      <form className="auth-form" onSubmit={form.handleSubmit(submit)} noValidate>
        {mode !== "reset" && <Field id="email" label={t.email} error={form.formState.errors.email ? t.invalid : undefined}>
          <Input id="email" type="email" dir="ltr" autoComplete="email" aria-invalid={!!form.formState.errors.email}
            aria-describedby={form.formState.errors.email ? "email-error" : undefined} {...form.register("email")} /></Field>}
        {mode !== "forgot" && <Field id="password" label={mode === "reset" ? t.newPassword : t.password} error={form.formState.errors.password ? t.invalid : undefined}>
          <div className="password-input"><Input id="password" type={visible ? "text" : "password"} dir="ltr"
            autoComplete={mode === "reset" ? "new-password" : "current-password"} aria-invalid={!!form.formState.errors.password}
            aria-describedby={form.formState.errors.password ? "password-error" : undefined} {...form.register("password")} />
            <IconButton label={visible ? t.hidePassword : t.showPassword} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</IconButton></div></Field>}
        {failure && <div role="alert" className="notice notice--error">{failure}</div>}
        <Button type="submit" pending={form.formState.isSubmitting}>{mode === "forgot" ? t.sendReset : title}</Button>
      </form>}
    <div className="auth-links">{mode === "sign-in" ? <Link href="/forgot-password">{t.forgot}</Link> :
      <Link href="/sign-in"><ArrowLeft size={16} className="directional" />{t.back}</Link>}</div>
  </AuthLayout>;
}
