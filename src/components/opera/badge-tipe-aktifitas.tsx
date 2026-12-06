import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Satu sumber warna UTAMA/PENDUKUNG supaya kedua jenis aktivitas tetap kontras di semua layar. */
export function BadgeTipeAktifitas({ tipe, className, children }: {
  tipe: "UTAMA" | "PENDUKUNG"
  className?: string
  children?: ReactNode
}) {
  return (
    <span
      className={cn(
        "shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase leading-4",
        tipe === "UTAMA" ? "bg-emerald-600 text-white" : "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200",
        className,
      )}
    >
      {tipe === "UTAMA" ? "Utama" : "Pendukung"}
      {children}
    </span>
  )
}
