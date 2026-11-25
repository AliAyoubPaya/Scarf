import { AccountForm } from "@/components/local/account/account-form";

export default function AccountResetPage() {
  return <>
    <h1 className="mb-8 text-center font-heading text-4xl">My Account</h1>
    <AccountForm initialMode="reset" />
  </>;
}
