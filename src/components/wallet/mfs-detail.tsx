import type { MfsWallet } from "@/types/wallet";
import { CopyField } from "@/components/ui/copy-field";

type MfsDetailProps = {
  wallet: MfsWallet;
};

export function MfsDetail({ wallet }: MfsDetailProps) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-stone-600">Account holder</p>
        <p className="font-display text-xl text-stone-900">{wallet.userName}</p>
      </div>
      <CopyField label="Mobile number" value={wallet.number} />
    </div>
  );
}