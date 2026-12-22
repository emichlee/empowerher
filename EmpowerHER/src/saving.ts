import { create } from 'zustand';

// Did the last save work? Not saved itself. The app shows a kind note when it did not (components/SaveNotice.tsx).
export const useSaving = create<{ failed: boolean; hidden: boolean }>()(() => ({ failed: false, hidden: false }));

export function saveWorked(ok: boolean) {
  const { failed } = useSaving.getState();
  // One note is enough: it comes back only if saving worked again in between.
  if (ok ? failed : !failed) useSaving.setState({ failed: !ok, hidden: false });
}
