/** Shared by inputs, text areas and selects so every form field looks and behaves the same */
export const inputStyles = [
  'block w-full rounded-md border border-ink/20 bg-white px-3.5 py-3 font-secondary text-body text-ink outline-none',
  'transition-[border-color,box-shadow] duration-200 placeholder:text-muted/70 hover:border-ink/35 motion-reduce:transition-none',
  'focus:border-brand-teal focus:ring-3 focus:ring-brand-teal/20',
  // Set by FormField when the value needs fixing
  'aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/20',
  'disabled:cursor-not-allowed disabled:bg-panel',
].join(' ')
