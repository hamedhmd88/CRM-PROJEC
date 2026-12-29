"use client";

import { Button } from "@/components/ui/button/button";
import { usePreferences } from "@/components/providers";

/** Cursor availability comes from the server. No local slicing is applied to partial datasets. */
export function Pagination({
  hasPrevious,
  hasNext,
  onPrevious,
  onNext,
  pending = false,
}: {
  hasPrevious: boolean;
  hasNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  pending?: boolean;
}) {
  const { t } = usePreferences();
  return (
    <div className="page-toolbar">
      <Button
        variant="secondary"
        disabled={!hasPrevious || pending}
        onClick={onPrevious}
      >
        {t.previous}
      </Button>
      <Button
        variant="secondary"
        disabled={!hasNext || pending}
        onClick={onNext}
      >
        {t.next}
      </Button>
    </div>
  );
}
