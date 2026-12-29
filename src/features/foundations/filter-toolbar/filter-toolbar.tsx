"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { usePreferences } from "@/components/providers";
import { Button } from "@/components/ui/button/button";
import { Field } from "@/components/ui/field/field";
import { Input } from "@/components/ui/input/input";
import { Sheet } from "@/components/ui/sheet/sheet";

export type RecordFilters = { stage: string; from: string; to: string };
export const emptyFilters: RecordFilters = { stage: "", from: "", to: "" };

/** Draft values are applied together so callers can retain server and URL ownership of filtering. */
export function FilterToolbar({
  value,
  onChange,
  search,
  onSearch,
}: {
  value: RecordFilters;
  onChange: (value: RecordFilters) => void;
  search: string;
  onSearch: (value: string) => void;
}) {
  const { t } = usePreferences();
  const [draft, setDraft] = useState(value);
  const [open, setOpen] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const stages = [
    { value: "discovery", label: t.discovery },
    { value: "proposal", label: t.proposal },
    { value: "negotiation", label: t.negotiation },
  ];
  const count = Number(!!value.stage) + Number(!!(value.from || value.to));
  function apply() {
    if (draft.from && draft.to && draft.to < draft.from) {
      setInvalid(true);
      return;
    }
    onChange(draft);
    setOpen(false);
    setInvalid(false);
  }
  return (
    <div>
      <div className="filter-bar">
        <Input
          className="record-search"
          aria-label={t.searchRecords}
          placeholder={t.searchRecords}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        <Sheet
          title={t.filters}
          closeLabel={t.close}
          open={open}
          onOpenChange={(next) => {
            if (next) {
              setDraft(value);
              setInvalid(false);
            }
            setOpen(next);
          }}
          trigger={
            <Button variant="secondary" type="button">
              <SlidersHorizontal size={17} />
              {t.filters}
              {count > 0 && ` (${count})`}
            </Button>
          }
        >
          <h2>{t.filters}</h2>
          <div className="filter-form">
            <Field id="filter-stage" label={t.stage}>
              <select
                id="filter-stage"
                className="ui-input"
                value={draft.stage}
                onChange={(e) => setDraft({ ...draft, stage: e.target.value })}
              >
                <option value="">{t.allStages}</option>
                {stages.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </Field>
            <h3>{t.dateRange}</h3>
            {(["from", "to"] as const).map((key) => (
              <Field key={key} id={`filter-${key}`} label={t[key]}>
                <Input
                  id={`filter-${key}`}
                  type="date"
                  value={draft[key]}
                  onChange={(e) =>
                    setDraft({ ...draft, [key]: e.target.value })
                  }
                />
              </Field>
            ))}
            {invalid && (
              <p role="alert" className="field-error">
                {t.rangeInvalid}
              </p>
            )}
            <Button type="button" onClick={apply}>
              {t.apply}
            </Button>
            <Button
              type="button"
              variant="quiet"
              onClick={() => {
                onChange(emptyFilters);
                setDraft(emptyFilters);
                setOpen(false);
              }}
            >
              {t.resetFilters}
            </Button>
          </div>
        </Sheet>
      </div>
      {count > 0 && (
        <div className="filter-chips">
          {value.stage && (
            <button
              className="filter-chip"
              onClick={() => onChange({ ...value, stage: "" })}
            >
              {stages.find((s) => s.value === value.stage)?.label}
              <X size={14} aria-label={t.close} />
            </button>
          )}
          {(value.from || value.to) && (
            <button
              className="filter-chip"
              onClick={() => onChange({ ...value, from: "", to: "" })}
            >
              {t.dateRange}
              <X size={14} aria-label={t.close} />
            </button>
          )}
          <Button variant="quiet" onClick={() => onChange(emptyFilters)}>
            {t.resetFilters}
          </Button>
        </div>
      )}
    </div>
  );
}
