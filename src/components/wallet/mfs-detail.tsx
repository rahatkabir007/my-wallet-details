import type { MfsWallet } from "@/types/wallet";
import { CopyField } from "@/components/ui/copy-field";
import { UserRound } from "lucide-react";

type MfsDetailProps = {
  wallet: MfsWallet;
};

export function MfsDetail({ wallet }: MfsDetailProps) {
  return (
    <div className="space-y-4">
      <div className="funky-field-plain">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
          <UserRound className="h-3.5 w-3.5 text-rust" />
          Account holder
        </p>
        <p className="font-display mt-2 text-xl text-ink">{wallet.userName}</p>
      </div>
      <CopyField label="Mobile number" value={wallet.number} />
    </div>
  );
}