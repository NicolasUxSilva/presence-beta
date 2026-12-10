"use client";
import { useActionState, useState } from "react";
import { updateProfile, deleteAccount } from "./actions";
import { ProfileFields } from "@/components/profile-fields";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export function ProfileForm({ values }: { values: React.ComponentProps<typeof ProfileFields>["values"] }) {
  const [state, action] = useActionState(updateProfile, undefined);
  return (
    <form key={`${state?.at ?? ""}${JSON.stringify(state?.values)}`} action={action} className="space-y-5">
      <ProfileFields values={state?.values ?? values} />
      <FormMessage state={state} />
      <SubmitButton pendingText="Salvando..." className="btn">Salvar alterações</SubmitButton>
    </form>
  );
}

export function DeleteAccountForm() {
  const [state, action] = useActionState(deleteAccount, undefined);
  const [open, setOpen] = useState(false);
  if (!open) return <button type="button" className="btn-ghost text-sm mt-4 !text-[#8c2f23]" onClick={() => setOpen(true)}>Quero excluir minha conta</button>;
  return (
    <form action={action} className="mt-4 space-y-3">
      <label className="block"><span className="label">Digite EXCLUIR para confirmar</span><input name="confirm" className="input max-w-xs" autoComplete="off" required /></label>
      <FormMessage state={state} />
      <div className="flex gap-2">
        <SubmitButton pendingText="Excluindo..." className="btn-danger">Excluir permanentemente</SubmitButton>
        <button type="button" className="btn-ghost text-sm" onClick={() => setOpen(false)}>Cancelar</button>
      </div>
    </form>
  );
}
