import type { BankWallet } from "@/types/wallet";
import { CopyField } from "@/components/ui/copy-field";
import { InfoField } from "@/components/ui/info-field";

type BankDetailProps = {
  wallet: BankWallet;
};

export function BankDetail({ wallet }: BankDetailProps) {
  return (
    <div className="space-y-3">
      <CopyField label="Account number" value={wallet.accountNumber} />
      <CopyField label="Account name" value={wallet.accountName} />
      <InfoField label="Branch" value={wallet.branch} />
      {wallet.subBranch ? (
        <InfoField label="Sub-branch" value={wallet.subBranch} />
      ) : null}
      {wallet.routingNumber ? (
        <CopyField label="Routing number" value={wallet.routingNumber} />
      ) : null}
    </div>
  );
}