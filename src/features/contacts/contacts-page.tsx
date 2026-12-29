"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { usePreferences } from "@/components/providers";
import { DataTable, type TableColumn } from "@/components/ui/data-table/data-table";
import { DialogFrame } from "@/components/ui/dialog-frame/dialog-frame";
import { Dropdown, MenuItem } from "@/components/ui/dropdown/dropdown";
import { Badge } from "@/components/ui/badge/badge";
import { Button } from "@/components/ui/button/button";
import { Field } from "@/components/ui/field/field";
import { Input } from "@/components/ui/input/input";
import { Surface } from "@/components/ui/surface/surface";
import { apiRequest, ApiFailure, type Session } from "@/lib/api-client";
import { contactLabels } from "./labels";

type Contact = {
  id: string; displayName: string; email: string | null; phone: string | null; country: string | null; city: string | null;
  ownerId: string; assignedUserId: string | null; teamId: string | null; state: "ACTIVE" | "ARCHIVED"; version: number;
};
type Note = { id: string; body: string; authorId: string; createdAt: string; revisions: { id: string; body: string; editedAt: string }[] };
type Detail = Contact & { company: { id: string; displayName: string } | null; notes: Note[] };
type Page = { items: Contact[]; page: { hasMore: boolean; nextCursor: string | null } };
type Mode = "create" | "edit" | "details" | "archive" | "restore" | "assign-owner" | "assign" | "associate-company" | "manage-notes" | "edit-note" | "detect-duplicates";
const formSchema = z.object({
  displayName: z.string().trim().max(200), email: z.string().trim().max(254).refine(v => !v || z.email().safeParse(v).success),
  phone: z.string().trim().max(40), country: z.string().trim().max(100), city: z.string().trim().max(100),
  reason: z.string().trim().max(500), ownerId: z.string().trim().max(128), teamId: z.string().trim().max(128),
  assignedUserId: z.string().trim().max(128), companyId: z.string().trim().max(128), body: z.string().trim().max(4000),
});
type FormValues = z.infer<typeof formSchema>;
const empty: FormValues = { displayName: "", email: "", phone: "", country: "", city: "", reason: "", ownerId: "", teamId: "", assignedUserId: "", companyId: "", body: "" };
const permission: Partial<Record<Mode, string>> = { create: "contacts.create", edit: "contacts.update", archive: "contacts.archive", restore: "contacts.restore",
  "assign-owner": "contacts.assign_owner", assign: "contacts.assign", "associate-company": "contacts.associate_company",
  "manage-notes": "contacts.manage_notes", "edit-note": "contacts.manage_notes", "detect-duplicates": "contacts.detect_duplicates" };

export function ContactsPage({ session }: { session: Session }) {
  const { locale, t } = usePreferences();
  const l = contactLabels[locale];
  const params = useSearchParams();
  const client = useQueryClient();
  const allowed = (mode: Mode) => !permission[mode] || session.permissions.includes(permission[mode]!);
  const [search, setSearch] = useState(params.get("search") ?? "");
  const [debounced, setDebounced] = useState(search);
  const [state, setState] = useState<"ACTIVE" | "ARCHIVED" | "ALL">(
    params.get("state") === "ARCHIVED" ? "ARCHIVED" : params.get("state") === "ALL" ? "ALL" : "ACTIVE");
  const [sort, setSort] = useState<"name" | "-name">(params.get("sort") === "-name" ? "-name" : "name");
  const [cursors, setCursors] = useState<(string | null)[]>([null]);
  const [visible, setVisible] = useState(new Set(["name", "email", "phone", "state"]));
  const [filters, setFilters] = useState(() => ({
    ownerId: params.get("ownerId") ?? "", assignedUserId: params.get("assignedUserId") ?? "",
    teamId: params.get("teamId") ?? "", country: params.get("country") ?? "",
  }));
  const [draftFilters, setDraftFilters] = useState(filters);
  const [selection, setSelection] = useState(new Set<string>());
  const [bulkOpen, setBulkOpen] = useState<"archive" | "restore" | null>(null);
  const [bulkResult, setBulkResult] = useState<{ successful: number; failed: number } | null>(null);
  const [bulkUncertain, setBulkUncertain] = useState(false);
  const bulkAttempt = useRef<{ payload: string; key: string } | null>(null);
  const [dialog, setDialog] = useState<{ mode: Mode; contact?: Contact } | null>(null);
  const [duplicate, setDuplicate] = useState(false);
  const [uncertain, setUncertain] = useState(false);
  const [discard, setDiscard] = useState(false);
  const [matches, setMatches] = useState<{ id: string; displayName: string; match: string }[] | null>(null);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const attempt = useRef<{ payload: string; key: string } | null>(null);
  const form = useForm<FormValues>({ resolver: zodResolver(formSchema), defaultValues: empty });
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("crm-contact-columns-" + session.user.id) ?? "null") as unknown;
      if (Array.isArray(saved)) {
        const timer = setTimeout(() => setVisible(new Set(["name", ...saved.filter((v): v is string =>
          typeof v === "string" && ["email", "phone", "state"].includes(v))])), 0);
        return () => clearTimeout(timer);
      }
    } catch { /* Storage may be unavailable in private browsing. */ }
  }, [session.user.id]);
  useEffect(() => {
    const timer = setTimeout(() => { setDebounced(search.trim()); setCursors([null]); setSelection(new Set()); }, 250);
    return () => clearTimeout(timer);
  }, [search]);
  useEffect(() => {
    const q = new URLSearchParams();
    if (debounced) q.set("search", debounced);
    if (state !== "ACTIVE") q.set("state", state);
    if (sort !== "name") q.set("sort", sort);
    for (const [key, value] of Object.entries(filters)) if (value) q.set(key, value);
    window.history.replaceState(null, "", "/contacts" + (q.size ? "?" + q : ""));
  }, [debounced, state, sort, filters]);
  const query = useMemo(() => {
    const q = new URLSearchParams({ state, sort, limit: "25" });
    if (debounced) q.set("search", debounced);
    for (const [key, value] of Object.entries(filters)) if (value) q.set(key, value);
    const cursor = cursors.at(-1);
    if (cursor) q.set("cursor", cursor);
    return q.toString();
  }, [state, sort, debounced, cursors, filters]);
  const prefix = useMemo(() => ["contacts", session.user.id, session.accessRevision, session.permissions] as const, [session.user.id, session.accessRevision, session.permissions]);
  const list = useQuery({ queryKey: [...prefix, "list", query], queryFn: ({ signal }) => apiRequest<Page>("/api/v1/contacts?" + query, { signal }) });
  const detail = useQuery({ queryKey: [...prefix, "detail", dialog?.contact?.id],
    queryFn: ({ signal }) => apiRequest<Detail>("/api/v1/contacts/" + encodeURIComponent(dialog!.contact!.id), { signal }),
    enabled: dialog?.mode === "details" && !!dialog.contact });
  const bulk = useMutation({
    retry: false,
    mutationFn: async () => {
      const items = (list.data?.items ?? []).filter(c => selection.has(c.id)).map(c => ({ id: c.id, expectedVersion: c.version }));
      // Retain the exact request after an uncertain response for idempotent reconciliation.
      if (!bulkAttempt.current) bulkAttempt.current = { payload: JSON.stringify({ action: bulkOpen, items }), key: crypto.randomUUID() };
      return apiRequest<{ successful: number; failed: number }>("/api/v1/contacts/actions/bulk", {
        method: "POST", headers: { "idempotency-key": bulkAttempt.current.key }, body: bulkAttempt.current.payload,
      });
    },
    onSuccess: result => {
      setBulkResult(result); setBulkUncertain(false); setSelection(new Set()); bulkAttempt.current = null;
      void client.invalidateQueries({ queryKey: prefix });
    },
    onError: error => {
      if (!(error instanceof ApiFailure) || error.status === 0 || error.status >= 500) setBulkUncertain(true);
      else { toast.error(l.failed); bulkAttempt.current = null; }
    },
  });
  const selectedRows = (list.data?.items ?? []).filter(c => selection.has(c.id));
  const bulkAction = selectedRows.length && selectedRows.every(c => c.state === "ACTIVE") ? "archive" :
    selectedRows.length && selectedRows.every(c => c.state === "ARCHIVED") ? "restore" : null;
  function open(mode: Mode, contact?: Contact) {
    setDuplicate(false); setUncertain(false); setDiscard(false); setMatches(null); attempt.current = null;
    form.reset({ ...empty, ...(mode === "edit" && contact ? {
      displayName: contact.displayName, email: contact.email ?? "", phone: contact.phone ?? "", country: contact.country ?? "", city: contact.city ?? "",
    } : {}), ...(mode === "assign-owner" ? { ownerId: contact?.ownerId ?? "", teamId: contact?.teamId ?? "" } : {}),
      ...(mode === "assign" ? { assignedUserId: contact?.assignedUserId ?? "" } : {}) });
    setDialog({ mode, contact });
  }
  const mutation = useMutation({
    retry: false,
    mutationFn: async ({ mode, contact, values }: { mode: Mode; contact?: Contact; values: FormValues }) => {
      const expectedVersion = contact?.version;
      const fields = { displayName: values.displayName, email: values.email || null, phone: values.phone || null,
        country: values.country || null, city: values.city || null };
      let body: object;
      let path = "/api/v1/contacts";
      let method = "POST";
      if (mode === "create") body = { ...fields, ...(duplicate ? { duplicateReason: values.reason } : {}) };
      else {
        path += "/" + encodeURIComponent(contact!.id);
        if (mode === "edit") { method = "PATCH"; body = { ...fields, expectedVersion, ...(duplicate ? { duplicateReason: values.reason } : {}) }; }
        else {
          path += "/actions/" + (mode === "edit-note" ? "manage-notes" : mode);
          body = { expectedVersion, ...(mode === "assign-owner" ? { ownerId: values.ownerId, teamId: values.teamId || null, reason: values.reason } :
            mode === "assign" ? { assignedUserId: values.assignedUserId || null, reason: values.reason } :
            mode === "associate-company" ? { companyId: values.companyId || null, reason: values.reason } :
            mode === "manage-notes" || mode === "edit-note" ? { body: values.body, ...(mode === "edit-note" ? { noteId: selectedNote!.id } : {}) } : {}) };
        }
      }
      const payload = JSON.stringify([path, method, body]);
      if (attempt.current?.payload !== payload) attempt.current = { payload, key: crypto.randomUUID() };
      return apiRequest<{ matches?: { id: string; displayName: string; match: string }[] }>(path, {
        method, headers: { "idempotency-key": attempt.current.key }, body: JSON.stringify(body),
      });
    },
    onSuccess: async result => {
      if (dialog?.mode === "detect-duplicates") { setMatches(result.matches ?? []); return; }
      // Refresh active rows before enabling another version-sensitive action.
      await client.invalidateQueries({ queryKey: prefix });
      toast.success(l.saved);
      setDialog(null);
    },
    onError: error => {
      if (error instanceof ApiFailure && error.fields.some(f => f.code === "DUPLICATE_REVIEW")) {
        setDuplicate(true); setMatches(error.matches); return;
      }
      if (!(error instanceof ApiFailure) || error.status === 0 || error.status >= 500) { setUncertain(true); toast.error(l.uncertain); }
      else toast.error(error.code === "VERSION_CONFLICT" ? l.conflict : l.failed);
    },
  });
  const columns: TableColumn<Contact>[] = [
    { id: "name", title: l.name, sortKey: "name", cell: c => <button className="text-link" onClick={() => open("details", c)}><bdi>{c.displayName}</bdi></button> },
    { id: "email", title: l.email, cell: c => <bdi>{c.email ?? "—"}</bdi> },
    { id: "phone", title: l.phone, cell: c => <bdi>{c.phone ?? "—"}</bdi> },
    { id: "state", title: l.state, cell: c => <Badge tone={c.state === "ACTIVE" ? "success" : "warning"}>{c.state === "ACTIVE" ? l.active : l.archived}</Badge> },
  ];
  const titles: Record<Mode, string> = { create: l.create, edit: l.edit, details: l.details, archive: l.archive, restore: l.restore,
    "assign-owner": l.transfer, assign: l.assign, "associate-company": l.associate, "manage-notes": l.addNote, "edit-note": l.editNote, "detect-duplicates": l.duplicates };
  const mode = dialog?.mode;
  const c = dialog?.contact;
  const fields: (keyof FormValues)[] = mode === "create" || mode === "edit" ? ["displayName", "email", "phone", "country", "city", ...(duplicate ? ["reason" as const] : [])] :
    mode === "assign-owner" ? ["ownerId", "teamId", "reason"] : mode === "assign" ? ["assignedUserId", "reason"] :
    mode === "associate-company" ? ["companyId", "reason"] : mode === "manage-notes" || mode === "edit-note" ? ["body"] : [];
  const fieldLabels: Record<keyof FormValues, string> = { displayName: l.name, email: l.email, phone: l.phone, country: l.country, city: l.city,
    reason: l.reason, ownerId: l.owner, teamId: l.team, assignedUserId: l.assignee, companyId: l.companyId, body: l.noteBody };
  function submit(values: FormValues) {
    if (!mode || mode === "details" || uncertain) return;
    if ((mode === "create" || mode === "edit") && !values.displayName) {
      form.setError("displayName", { message: l.required }); return;
    }
    if ((duplicate || ["assign-owner", "assign", "associate-company"].includes(mode)) && !values.reason) {
      form.setError("reason", { message: l.required }); return;
    }
    if (mode === "assign-owner" && !values.ownerId) { form.setError("ownerId", { message: l.required }); return; }
    if ((mode === "manage-notes" || mode === "edit-note") && !values.body) { form.setError("body", { message: l.required }); return; }
    mutation.mutate({ mode, contact: c, values });
  }
  function closeDialog() {
    if (mutation.isPending) return;
    if (form.formState.isDirty && !uncertain && mode !== "details") { setDiscard(true); return; }
    if (uncertain) void client.invalidateQueries({ queryKey: prefix });
    setDialog(null);
  }
  return <section className="page-container">
    <div className="page-header"><div><h1>{l.contacts}</h1><p>{l.subtitle}</p></div>
      {allowed("create") && <Button onClick={() => open("create")}><Plus size={18} />{l.create}</Button>}</div>
    <Surface material="frosted" className="contacts-panel">
      <div className="page-toolbar">
        <label className="contact-search"><Search size={18} aria-hidden="true" /><Input value={search} onChange={e => setSearch(e.target.value)} aria-label={l.search} placeholder={l.search} /></label>
        <select className="ui-input" aria-label={l.state} value={state} onChange={e => { setState(e.target.value as typeof state); setCursors([null]); setSelection(new Set()); }}>
          <option value="ACTIVE">{l.active}</option><option value="ARCHIVED">{l.archived}</option><option value="ALL">{l.all}</option>
        </select>
        <Dropdown trigger={<Button variant="secondary">{l.columns}</Button>}>{columns.filter(col => col.id !== "name").map(col =>
          <MenuItem key={col.id} onSelect={() => setVisible(old => { const next = new Set(old); if (next.has(col.id)) next.delete(col.id); else next.add(col.id);
            try { localStorage.setItem("crm-contact-columns-" + session.user.id, JSON.stringify([...next])); } catch { /* Optional preference storage. */ }
            return next; })}>
            {visible.has(col.id) ? "✓ " : "○ "}{col.title}</MenuItem>)}</Dropdown>
        <Button variant="quiet" onClick={() => void list.refetch()}>{l.refresh}</Button>
      </div>
      <details className="contact-filters"><summary>{l.filters}</summary>
        <form className="page-toolbar" onSubmit={e => { e.preventDefault(); setFilters({
          ownerId: draftFilters.ownerId.trim(), assignedUserId: draftFilters.assignedUserId.trim(),
          teamId: draftFilters.teamId.trim(), country: draftFilters.country.trim(),
        }); setCursors([null]); setSelection(new Set()); }}>
          {(["ownerId", "assignedUserId", "teamId", "country"] as const).map(key => <Field key={key} id={"filter-" + key}
            label={key === "ownerId" ? l.ownerFilter : key === "assignedUserId" ? l.assigneeFilter : key === "teamId" ? l.teamFilter : l.country}>
            <Input id={"filter-" + key} value={draftFilters[key]} maxLength={key === "country" ? 100 : 128}
              onChange={e => setDraftFilters(old => ({ ...old, [key]: e.target.value }))} />
          </Field>)}
          <Button type="submit">{l.apply}</Button><Button type="button" variant="secondary" onClick={() => {
            const emptyFilters = { ownerId: "", assignedUserId: "", teamId: "", country: "" };
            setDraftFilters(emptyFilters); setFilters(emptyFilters); setCursors([null]); setSelection(new Set());
          }}>{l.reset}</Button>
        </form></details>
      <DataTable rows={list.data?.items ?? []} columns={columns} rowId={r => r.id} visibleColumns={visible} label={l.contacts}
        selection={session.permissions.includes("contacts.bulk") ? selection : undefined}
        onSelect={session.permissions.includes("contacts.bulk") ? setSelection : undefined}
        renderMobileRow={row => <>
          <button className="text-link" onClick={() => open("details", row)}><bdi>{row.displayName}</bdi></button>
          {visible.has("email") && row.email && <small><bdi>{row.email}</bdi></small>}
          {visible.has("phone") && row.phone && <small><bdi>{row.phone}</bdi></small>}
          {visible.has("state") && <Badge tone={row.state === "ACTIVE" ? "success" : "warning"}>{row.state === "ACTIVE" ? l.active : l.archived}</Badge>}
        </>}
        bulkActions={bulkAction && <Button variant="secondary" onClick={() => { setBulkResult(null); setBulkUncertain(false); setBulkOpen(bulkAction); }}>
          {bulkAction === "archive" ? l.archive : l.restore} · {selectedRows.length}</Button>}
        loading={list.isPending} error={list.isError ? l.failed : undefined} sort="name" sortDirection={sort === "name" ? "ascending" : "descending"}
        onSort={() => { setSort(sort === "name" ? "-name" : "name"); setCursors([null]); setSelection(new Set()); }}
        renderActions={row => <Dropdown trigger={<Button variant="quiet" aria-label={l.actions + " " + row.displayName}>{l.actions}</Button>}>
          <MenuItem onSelect={() => open("details", row)}>{l.details}</MenuItem>
          {(["edit", "assign-owner", "assign", "associate-company", "manage-notes", "detect-duplicates", row.state === "ACTIVE" ? "archive" : "restore"] as Mode[])
            .filter(m => allowed(m) && (row.state === "ACTIVE" || m === "restore" || m === "detect-duplicates"))
            .map(m => <MenuItem key={m} onSelect={() => open(m, row)}>{titles[m]}</MenuItem>)}
        </Dropdown>} />
      <div className="page-toolbar"><Button variant="secondary" disabled={cursors.length === 1} onClick={() => { setCursors(v => v.slice(0, -1)); setSelection(new Set()); }}>{l.previous}</Button>
        <Button variant="secondary" disabled={!list.data?.page.nextCursor || list.isFetching} onClick={() => { setCursors(v => [...v, list.data!.page.nextCursor]); setSelection(new Set()); }}>{l.next}</Button></div>
    </Surface>
    <DialogFrame title={l.bulk} open={!!bulkOpen || !!bulkResult} onOpenChange={v => {
      if (!v && !bulk.isPending) { setBulkOpen(null); setBulkResult(null); bulkAttempt.current = null;
        if (bulkUncertain) { void list.refetch(); setSelection(new Set()); } }
    }}>
      {bulkResult ? <div role="status">{l.successful} · {bulkResult.successful} / {l.failedCount} · {bulkResult.failed}</div> :
        <div className="page-stack"><p>{l.bulkConfirm}</p>{bulkUncertain && <p role="alert">{l.uncertain}</p>}
          <Button pending={bulk.isPending} onClick={() => bulk.mutate(undefined, { onSuccess: () => setBulkOpen(null) })}>{bulkUncertain ? l.retry : l.confirm}</Button>
          <Button variant="secondary" onClick={() => { setBulkOpen(null); bulkAttempt.current = null;
            if (bulkUncertain) { void list.refetch(); setSelection(new Set()); } }}>{l.cancel}</Button></div>}
    </DialogFrame>
    <DialogFrame title={mode ? titles[mode] : l.details} open={!!dialog} onOpenChange={v => { if (!v) closeDialog(); }}>
      {discard ? <div className="page-stack"><p role="alert">{l.unsaved}</p>
        <Button variant="danger" onClick={() => { setDiscard(false); setDialog(null); }}>{l.discard}</Button>
        <Button variant="secondary" onClick={() => setDiscard(false)}>{l.keepEditing}</Button></div> :
      mode === "details" ? <div className="page-stack">
        {detail.isPending ? <p role="status">{t.loading}</p> : detail.isError ? <p role="alert">{l.failed}</p> : detail.data && <>
          <strong><bdi>{detail.data.displayName}</bdi></strong>
          <p><bdi>{detail.data.email ?? "—"}</bdi> · <bdi>{detail.data.phone ?? "—"}</bdi></p>
          <p>{l.country}: <bdi>{detail.data.country ?? "—"}</bdi> · {l.city}: <bdi>{detail.data.city ?? "—"}</bdi></p>
          <p>{l.company}: <bdi>{detail.data.company?.displayName ?? l.noCompany}</bdi></p>
          {allowed("manage-notes") && <><strong>{l.notes}</strong>{detail.data.notes.map(n => <div key={n.id}>
            <p><bdi>{n.body}</bdi></p><time dateTime={n.createdAt}>{new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(n.createdAt))}</time>
            {n.authorId === session.user.id && detail.data.state === "ACTIVE" && <Button variant="quiet" onClick={() => {
              setSelectedNote(n); open("edit-note", detail.data); form.setValue("body", n.body);
            }}>{l.editNote}</Button>}
            {!!n.revisions.length && <details><summary>{l.history}</summary>{n.revisions.map(r => <p key={r.id}><bdi>{r.body}</bdi> · {new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(r.editedAt))}</p>)}</details>}
          </div>)}</>}
          {detail.data.state === "ACTIVE" && allowed("edit") && <Button onClick={() => open("edit", detail.data)}>{l.edit}</Button>}
        </>}
      </div> : mode && <form className="page-stack" onSubmit={form.handleSubmit(submit)}>
        {mode === "archive" && <p>{l.confirmArchive}</p>}{mode === "restore" && <p>{l.confirmRestore}</p>}
        {duplicate && <p role="alert" className="notice notice--error">{l.duplicate}</p>}
        {duplicate && matches && <div>{matches.map(m => <p key={m.id}><bdi>{m.displayName}</bdi></p>)}</div>}
        {fields.map(name => <Field key={name} id={"contact-" + name} label={fieldLabels[name]} error={form.formState.errors[name] ? l.invalid : undefined}>
          <Input id={"contact-" + name} {...form.register(name)} aria-invalid={!!form.formState.errors[name]} dir={["email", "phone", "ownerId", "teamId", "assignedUserId", "companyId"].includes(name) ? "ltr" : "auto"} />
        </Field>)}
        {matches && <div role="status">{matches.length ? <><strong>{l.matches}</strong>{matches.map(m => <p key={m.id}><bdi>{m.displayName}</bdi></p>)}</> : l.noMatches}</div>}
        {uncertain && <p role="alert">{l.uncertain}</p>}
        <div className="page-toolbar"><Button type="submit" pending={mutation.isPending} disabled={uncertain}>{mode === "archive" || mode === "restore" ? l.confirm : l.save}</Button>
          <Button type="button" variant="secondary" onClick={closeDialog}>{l.cancel}</Button></div>
      </form>}
    </DialogFrame>
  </section>;
}
