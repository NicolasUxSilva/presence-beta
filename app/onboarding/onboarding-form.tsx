"use client";
import { useActionState } from "react";
import { completeOnboarding } from "./actions";
import { ProfileFields } from "@/components/profile-fields";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export function OnboardingForm({ values }: { values: React.ComponentProps<typeof ProfileFields>["values"] }) {
  const [state, action] = useActionState(completeOnboarding, undefined);
  return (
    <form key={`${state?.at ?? ""}${JSON.stringify(state?.values)}`} action={action} className="space-y-5">
      <ProfileFields values={state?.values ?? values} />
      <FormMessage state={state} />
      <SubmitButton pendingText="Salvando...">Começar minha jornada</SubmitButton>
    </form>
  );
}
