import type { IconName } from '@/components';

// How to reach CSB. Shown on About CSB when it is not empty; until then the page says "coming soon".
// TODO: check with CSB — phone or WhatsApp, email, address and hours. Organisation details only: no names or
// personal numbers (this code is public). Confirm each one before adding it (CLAUDE.md, "Scam safety").
export const CSB_CONTACTS: { icon: IconName; title: string; sub?: string; url: string }[] = [];
