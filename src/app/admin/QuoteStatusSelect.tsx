"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { QUOTE_STATUS_LABEL, type QuoteStatus } from "@/lib/types";

/** Seletor de status do orçamento — salva via server action. */
export default function QuoteStatusSelect({
  quoteId,
  current,
}: {
  quoteId: string;
  current: QuoteStatus;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  async function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const status = e.target.value;
    const formData = new FormData();
    formData.set("quoteId", quoteId);
    formData.set("status", status);

    const { updateQuoteStatus } = await import("@/app/admin/quote-actions");
    startTransition(async () => {
      await updateQuoteStatus(null, formData);
      router.refresh();
    });
  }

  return (
    <select
      defaultValue={current}
      onChange={onChange}
      disabled={pending}
      className="field !w-auto !py-1.5 text-xs"
      aria-label="Alterar status do orçamento"
    >
      {Object.entries(QUOTE_STATUS_LABEL).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}