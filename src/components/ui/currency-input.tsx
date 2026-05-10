"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type CurrencyInputProps = {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  prefix?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
};

export const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ value, onChange, prefix = "IDR", placeholder, className, disabled }, ref) => {
    const display = typeof value === "number" && !Number.isNaN(value)
      ? value.toLocaleString("en-UG")
      : "";

    return (
      <div className={cn("relative flex items-center", className)}>
        <span className="pointer-events-none absolute left-3 text-sm font-mono text-text-mut">
          {prefix}
        </span>
        <input
          ref={ref}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={display}
          placeholder={placeholder ?? "0"}
          disabled={disabled}
          onChange={(e) => {
            const raw = e.target.value.replace(/[^0-9]/g, "");
            if (raw === "") return onChange(undefined);
            const n = parseInt(raw, 10);
            onChange(Number.isFinite(n) ? n : undefined);
          }}
          className="w-full rounded-md border border-border-custom bg-surface py-2 pr-3 pl-14 text-sm text-text-main font-mono tabular-nums text-right placeholder-text-mut focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:bg-surface-raised disabled:text-text-mut"
        />
      </div>
    );
  }
);
CurrencyInput.displayName = "CurrencyInput";
