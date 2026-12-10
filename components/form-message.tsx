export type FormState = { error?: string; success?: string; values?: Record<string, string>; at?: number } | undefined;

/** Valores enviados (sem senhas), para preencher o formulário de novo após um erro. */
export function keep(form: FormData, ...names: string[]) {
  return Object.fromEntries(names.map((n) => [n, String(form.get(n) ?? "")]));
}

export function FormMessage({ state }: { state: FormState }) {
  if (!state?.error && !state?.success) return null;
  return (
    <div role={state.error ? "alert" : "status"} className={`rounded-xl p-3 text-sm ${state.error ? "bg-[#fbecea] text-[#8c2f23]" : "bg-[#e3efe7] text-[#1f4d33]"}`}>
      {state.error ?? state.success}
    </div>
  );
}
