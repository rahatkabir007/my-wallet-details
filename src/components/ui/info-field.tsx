import { MapPin } from "lucide-react";

type InfoFieldProps = {
  label: string;
  value: string;
};

export function InfoField({ label, value }: InfoFieldProps) {
  return (
    <div className="funky-field-plain">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
        <MapPin className="h-3.5 w-3.5 text-teal" />
        {label}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink">{value}</p>
    </div>
  );
}