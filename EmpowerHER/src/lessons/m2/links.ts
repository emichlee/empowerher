import { Platform } from 'react-native';

// Official links for "Do it for real" (curriculum.md section 4 and section 9). Checked 21 December 2026.
// Store links are picked for her phone: App Store on iPhone, Google Play otherwise.

const store = (android: string, ios: string) => (Platform.OS === 'ios' ? ios : android);

export const LINKS = {
  screenshotHelp: store('https://support.google.com/android/answer/9075928', 'https://support.apple.com/102616'),
  // TODO: check with CSB — add the iPhone Chat Lock help page (curriculum.md 2.1). This is the Android page.
  chatLock: 'https://whatsapp.com/faq/en/android/28000010',
  // No police websites or hotlines (user decision, 22 December 2026): contact with the police can be risky for refugees.
  // TODO: check with CSB — open both UNHCR pages on a phone and confirm them. No phone numbers here until CSB confirms them.
  unhcrScams: 'https://help.unhcr.org/malaysia/support/beware-of-scams/',
  unhcrContact: 'https://help.unhcr.org/malaysia/contact-us/',
  oneNumber: 'https://faq.whatsapp.com/663543925287107/',
  waBusinessApp: store('https://play.google.com/store/apps/details?id=com.whatsapp.w4b', 'https://apps.apple.com/app/id1386412985'),
  waBusinessGuide: 'https://whatsappbusiness.com/resources/resource-library/onboarding-success-whatsapp-business-app/?lang=en_US',
  waCatalogGuide: 'https://whatsappbusiness.com/resources/resource-library/whatsapp-business-app-resources/whatsapp-business-catalog',
  // Library only (curriculum.md section 9). Lesson 2.3 uses the poster maker in the app.
  canvaPhone: 'https://www.canva.com/design-school/resources/start-designing-from-your-phone',
  canvaPoster: 'https://www.canva.com/design-school/resources/designing-your-poster-in-canva',
  // TODO: check with CSB whether free AI images may be used for selling (curriculum.md 2.3).
  chatgpt: 'https://chatgpt.com',
  gemini: 'https://gemini.google.com',
  facebookApp: store('https://play.google.com/store/apps/details?id=com.facebook.katana', 'https://apps.apple.com/app/id284882215'),
  // Opens the WhatsApp app if she has it. Nothing is sent.
  whatsapp: 'whatsapp://',
  // TODO: check with CSB — the official Facebook Help link for making a page was not found (curriculum.md 2.4).
  // Lesson 3.4 (curriculum.md 3.4 step 6 and 7). Nothing in the app connects to a real e-wallet.
  tngApp: store('https://play.google.com/store/apps/details?id=my.com.tngdigital.ewallet', 'https://apps.apple.com/app/id1344696702'),
  tngUnhcr: 'https://help.unhcr.org/malaysia/assistance-and-support/tng-ewallet/',
  tngGuide: 'https://support.tngdigital.com.my/hc/ms-my/article_attachments/41434928798489',
} as const;
