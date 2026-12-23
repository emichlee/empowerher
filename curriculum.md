# EmpowerHER Online: Curriculum

> **Note for the app build:** This is the final curriculum. App v1 is built in **English first**, then Malay.  

Working draft for the app version of CSB's EmpowerHER Futures programme. Planned to be Malay first, English second, built around simple words, pictures and audio, so other languages can be added later. Prepared December 2026. Restructured on 21 December 2026 into **4 lessons per module**, to match the 4 sessions per module in the CSB trainer's manual and to make each lesson 10 to 15 minutes long.

## 1. How the course is organised

The course has 4 modules with 4 lessons each (16 lessons). Learner-facing names: 1 My strengths, 2 Phone and online, 3 Money, 4 My business. Each lesson matches one session of the CSB trainer's manual, so CSB trainers can run the same lesson in person.

Every lesson takes **10 to 15 minutes** and follows the same shape:

1. **Recap** (about 1 minute, from the second lesson of each module): 1 or 2 taps that bring back what she made last time.
2. **Watch or listen** (2 to 4 minutes, audio-first, captions on). In v1 the videos are **placeholders**; CSB will record them later. Each lesson below says what its video should cover.
3. **Do** (6 to 9 minutes): a worked example, then hands-on tasks at home, using what she already has or an interactive activity in the app. Most lessons have 2 or 3 short tasks.
4. **Show** (a photo, voice note or short video; private by default, share only if she wants)
5. **Feel** (one tap on a face: how confident was I today?)

**Do it again any time.** Every finished lesson and module stays open. She can redo any of them, for example Module 1 when she has a new idea, or Module 4 when she is ready to sell for real. Redoing keeps her earlier work (she can update it) and never takes away a badge.

Some lessons end with a **This week** challenge (see below). It happens over several days, outside the 10 to 15 minutes.

This keeps the manual's emoji feedback and reflection circle, and it makes confidence building part of every task instead of one separate module.

**This week challenges.** Some tasks cannot be done in one sitting, because they need other people or several days. They appear on Home as a small card she can tick off. They are always optional and never lock the next lesson.

| Lesson | This week challenge |
|---|---|
| 1.1 | Ask one person who knows you: "What am I good at?" and record the answer. |
| 1.3 | Do your first step. |
| 2.2 | WhatsApp Business days 4 and 5: labels and catalog (only if she set it up for real). |
| 2.4 | Post 3 times in a week and answer one comment. |
| 3.3 | The 4-week "small jar" saving challenge (tick each day; amounts optional). |
| Launch (after 4.2) | Her first sales, over the time she chooses (1 to 6 weeks or her own; 2 weeks by default), with one small task a day. |

**One anchor project ties the whole course together: the Business Kit.** Each learner leaves with a kit she built herself, piece by piece:

- a skills and interests map, a vision card, one personal goal and one income goal, and a first-step plan (Module 1)
- a shop profile (practice or real WhatsApp Business), three product photos and a poster (Module 2)
- a budget card, a price sheet and a saving plan (Module 3)
- a product card, a plan card, an advert (video or voice note), her launch results and a proud wall (Module 4)

She can finish with a real thing she can use, even if she never joins a group business.

**Design rules drawn from the manual's own challenges:**

- **Privacy:** most learners have their own smartphone, but some may share one with family, so every private task needs a "keep this private" default and a clear log-out. Never make her type or say her story aloud to continue.
- **Data:** CSB reports that most learners have no major connectivity problems, so keep videos short and compressed, and treat downloads and offline use as a later improvement.
- **Low literacy:** simple words, icons, voice narration and drag-and-drop on every screen, because some learners read with difficulty. No task should depend on reading a paragraph.
- **Trauma-informed:** every reflective task has a skip button, drawing as an alternative to writing, and no prompt that asks about the past directly.
- **Time:** each lesson is small enough to finish during a child's nap or a pause in housework. Progress should never be lost if she leaves halfway.
- **Language:** Malay is the main language, with English as a second language. Every instruction has audio, and text uses short, simple sentences that are easy to translate and voice.
- **Word help (user suggestion, 21 December 2026):** new or hard words (for example *profit*, *loan shark*) are underlined with a dotted line wherever she sees them. When she taps the word (or presses and holds it), a small card opens with the word, a Listen button, a one-line meaning in simple words, an example and a picture. It closes with one tap. The first time, a short tip says: "Tap a word with dots under it to hear what it means." All words and meanings live in one glossary in the strings file, so they can be translated. Module 3 has the first list (see the Module 3 reference content); other modules can add words later.
- **Mixed digital skills:** most learners already use WhatsApp, social media and Google, but skills vary with schooling and experience. Start each digital lesson with a quick skill check, let confident learners skip ahead, and offer "show me again" to everyone.

## 2. Things we need to consider while building (important)

- **AI roleplay safety.** Chatbot practice is a good idea for low-stakes rehearsal, but the app should (1) never ask for or store ID numbers, addresses or her story, (2) say plainly that AI can be wrong about prices, laws and money, and (3) offer a no-AI version (a branching "choose your reply" game) for learners with no data or who prefer it.
- **AI image apps (lesson 2.3).** The user decided on 21 December 2026 that the poster step may link out to ChatGPT or Gemini with a fill-in-the-blank prompt. The app itself sends nothing to AI. The screen must say AI can make mistakes, tell her not to type her phone number, address or real name, and keep the in-app poster maker as the no-AI version.
- **Not every learner cooks (user decision, 22 December 2026).** Mariam's Sambal stays as the worked example, always with her name on it. Everything about the learner's own work must fit her work:
  - The shop has six categories: food, sewing, crafts, a service, beauty, other.
  - Where words depend on the work, there are up to four versions: any work (neutral), food, things she makes, a service. The app picks one from her start choice in 4.1, then her shop category, then her favourite idea, then her skills. If it can't tell, it uses the neutral words. It never guesses food.
  - For a service: "jobs" and not "batches"; "things I use up" and not "ingredients" or "packaging"; "book" and not "order"; 5 jobs a week in the profit game and not 20.
  - The practice conversations (1.4) can be about food, things she makes, or a service.
  - TODO: check with CSB. The versions for things and services were written for the app. They need a check by CSB and a Malay speaker.
- **Another person may look after the money (user decision, 22 December 2026).** A husband or another family member may control the money at home, and she may not know the rent or the electricity bill. So:
  - Every amount can be answered with "I don't know" or "Another person looks after this" (3.1), or "I don't know" (3.2). Both are good answers. The line is left out, the plan still works, and the app says kindly what is not counted.
  - A plan can be small: "Even RM5 of your own is enough for a plan."
  - Say "another person", never "your husband". Never tell her to ask for the money, to argue, or to hide money from someone. If money or a person at home makes her afraid, point her to CSB or someone she trusts.
  - Never say "Only you can see this". Phones are shared. Say "It stays on this phone. If you share your phone, others may see it." Her saved total on Home is hidden until she taps to show it.
- **Third-party videos.** Most free tutorials are in English, made for a US or UK audience, and the app screens change often, so Malay learners need Malay versions. The most robust solution is to record your own 60 to 90 second screen-recordings with captions and voiceover (Malay voiceover first, English second). Good official sources are listed in section 9 as scripts and references.

### Police and hotlines

**User decision, 22 December 2026: no police websites or hotlines anywhere in the app.** Most CSB learners are Rohingya. Malaysian law treats them as undocumented, so contact with the police is a risk for them.

- Not in the app: 999, 997, Semak Mule, police pages, and government licence checks for lenders.
- **Why 997 too:** the National Scam Response Centre (997) is run by the police, and a call can count as a police report ([Malay Mail, July 2025](https://www.malaymail.com/amp/news/malaysia/2025/07/26/police-to-operate-24-hour-997-hotline-for-scam-victims-from-september-says-deputy-communications-minister/185296); [Malay Mail, March 2026](https://www.malaymail.com/news/malaysia/2026/03/03/call-997-right-away-if-you-suspect-a-scam-fahmi-tells-malaysians/211156)).
- **Instead:** don't reply and don't pay; block the number; tell CSB or someone she trusts; if she already paid, tell her own bank or e-wallet in their own app; read UNHCR Malaysia's own pages.
- TODO: check with CSB. Is there a safe number to call in an emergency? Until CSB gives one, the app has no emergency number. Also check the two UNHCR Malaysia links (scams and contact), because we could not open them while building.

## 3. Module 1: Orientation and Confidence (learner name: My strengths)

**Goal:** she finishes believing, "I know my own skills and interests, I can see how they combine into something I could sell, and I know my first step."

| Lesson | Manual session | Old lessons merged | Time | Output |
|---|---|---|---|---|
| 1.1 Welcome and my strengths | S1 Welcome and safe space; S2 My story, my strength | 1.1, 1.6, 1.2 | about 13 min | Confidence "before" chart, skills and interests map, voice note (private) |
| 1.2 From strengths to ideas | S3 Vision and goal setting ("Identify your idea") | 1.3 | about 12 min | Three idea cards and one favourite |
| 1.3 My dream and my goals | S3 Vision and goal setting | 1.4, 1.5 | about 13 min | Vision board photo, goal card, first-step plan |
| 1.4 Speak up | S4 Communication and self-expression | 1.7, 1.8 | about 14 min | Practice recording (private), practice badge |

### Lesson 1.1: Welcome and my strengths (about 13 minutes)

1. **Watch** (placeholder, 2 to 3 min): a welcome from a real mentor who says, "You don't need to be perfect. Today you do one small thing." She shows the course as a simple picture map: 4 modules, the Business Kit, and the market day at the end. (Manual S1: "Use visual roadmap. Focus on hope and opportunity.")
2. **My safe space** (about 2 min; adapted from the manual's group agreement). The app reads out its promises to her:
   - "What you make stays on your phone."
   - "You can skip any step."
   - "There are no wrong answers."
   - "You can stop and come back."

   Then she taps any promises she wants to make to herself: "I will be kind to myself." "I will try one small thing." "I can go slowly." "Mistakes help me learn." "I can ask for help." Skippable.
3. **Confidence meter, before** (about 3 min; the manual's confidence line, S1). "This helps you see how you grow. There are no right or wrong answers." She slides a bar from "not yet" to "yes" for the 8 statements below. The app repeats it at the end of the course to show growth. Any statement can be skipped.
4. **My skills and interests map** (about 4 min). She taps picture cards for the things she can do and the things she enjoys (cooking, sewing, caring for children, drawing, organising, fixing things, talking to people, using a phone), using the skills map prompts below. A new group of cards, **"Strengths people see in me"**, comes from the manual's strength mapping (S2): patience, courage, faith, kindness, hard work, staying calm. She can add her own by typing or by voice. Unlike the manual's timeline, this step never asks about past life events.
5. **Show: say it** (about 1 min): record a 20-second voice note with your name and one thing you are good at. Private. If she prefers not to record, she taps one card from her map instead.
6. **Feel.**
7. **This week:** ask one person who knows you, "What am I good at?" and record the answer. Skippable.

### Lesson 1.2: From strengths to ideas (about 12 minutes)

1. **Recap** (about 1 min): her skills map appears. "Tap the card you are most proud of."
2. **Watch** (placeholder, 2 to 3 min): Mariam's story. Her cooking, her phone and her neighbours who work long hours became weekly sambal orders through WhatsApp (see Example A).
3. **Learn from examples** (about 2 min): the three overlap examples below, each as a picture card with audio. She taps to hear each one.
4. **Do: where they overlap** (about 4 min). She drags two or three cards from her map into a circle and sees what ideas appear. She makes up to 3 idea cards. She ticks what she already has at home: a kitchen, a machine, a phone, free hours, people who can help.
5. **Idea check** (about 2 min; from the manual's "Identify your idea" steps and Example F). For each idea she answers 3 questions with yes, not sure or no:
   - "I can start this month with what I have."
   - "People near me would buy it."
   - "It is safe and legal for me to do."

   Ideas with more "yes" answers are highlighted. A "not sure" shows "Ask CSB", never "wrong". TODO: check with CSB what guidance to give about which kinds of selling are safe and legal for refugees.
6. **Show:** heart the idea that feels most doable this month, and give it a name (type, say it, or pick a suggested name).
7. **Feel.**

### Lesson 1.3: My dream and my goals (about 13 minutes)

1. **Recap** (about 1 min): her favourite idea appears. "Is this still your favourite?" Keep it or choose another.
2. **Watch** (placeholder, 2 min): "Dream without limits" (manual S3), with a mentor showing her own example vision board.
3. **Do: vision board** (about 5 min). "If nothing stopped you, what would your life look like in 3 years?" Make a board from paper, magazines or drawings and take a picture, or make it in the app with pictures, words, stickers and photos. Skippable.
4. **Do: my two goals** (about 3 min). Turn the vision and your favourite idea from 1.2 into one personal goal and one income goal, using the sentence starters below. She can speak instead of writing. Example to show: Mariam's first goal is "sell 20 jars a week for one month" (Example A). Keep goals realistic and home-based (manual S3).
5. **Do: my first-step plan** (about 2 min). This step is new. The idea is that a small step with a set time is more likely to happen. Research on personal initiative training found that action-focused training raised women's business profits far more than standard business training did.
   - "My first step is to ___." Example: take 3 photos of my product.
   - **When?** Tap a day and a time of day (morning, afternoon, evening, child's nap time).
   - **If something stops me:** she taps one picture card: no time, the children need me, no money to start, I feel shy, my phone or data. A suggested answer appears that she can keep or change. For example, "No time": "I will do it at nap time." Skippable.
6. **Show:** her goal card is saved with the vision board photo and the first-step plan.
7. **Feel.**
8. **This week:** do your first step. She ticks it off on Home.

### Lesson 1.4: Speak up (about 14 minutes)

1. **Recap** (about 1 min): her goal card is read aloud. "Now let's practise talking about your idea."
2. **Watch** (placeholder, 2 min): introducing yourself as a businesswoman (manual S4).
3. **Learn from an example** (about 1 to 2 min). She hears Mariam say: "Hello, my name is Mariam. I make fresh sambal. The price is RM12 a jar." Then she hears the manual's sample lines: "Hello, I sell homemade traditional cakes. They are freshly made every morning." "All the ingredients are halal, and I prepare everything myself at home." She can tap any line to hear it again.
4. **Body language** (about 1 min; manual S4): stand tall, shoulders back, look up, smile, one slow breath. Optional: use the front camera as a mirror. Nothing is recorded.
5. **Phrasebank** (about 2 min): listen to the selling phrases below and say each one back. Malay first, then English. Nothing is recorded.
6. **Do: say it out loud** (about 2 min). Record yourself for 30 seconds: "Hello, my name is ___. I make ___. The price is ___." Listen back. Delete or keep. Private.
7. **Do: practice conversations** (about 4 min). Text or voice roleplay with a practice partner, using the scenarios below. She picks what to talk about first: food, things I make, or a service. She picks a scenario and a level. Scenario 1 at the friendly level is suggested first. She finishes at least one conversation to complete the lesson, then can tap "Try another". All 5 scenarios at all 3 levels stay open in this lesson, so she can come back and practise again. The AI partner is hidden in v1: she uses "pick a reply" (a scripted branching chat) or "say it" (she records her answer).
8. **Feel.** Then the Module 1 badge.

### Module 1 reference content

**Skills map prompts (picture cards with audio):** what I do well at home; what people ask me for help with; what I enjoy; languages I speak (a real strength when serving customers); who I know (neighbours, community groups, WhatsApp groups); what I already have (a kitchen, a sewing machine, a phone, quiet hours in the day); strengths people see in me (patience, courage, faith, kindness, hard work, staying calm).

**Overlap examples to show learners:**

- Cooking + a phone + neighbours who work long hours = weekly ready-to-eat meal orders through WhatsApp.
- Sewing + speaking two languages = alterations and repairs for families who share those languages.
- Drawing or neat handwriting + Canva = custom name labels and greeting cards.

Each example is only a starting point, so invite learners to share their own combinations in the group, and check every idea against what is safe and legal for them (see the safety rules in `CLAUDE.md`).

**Goal sentence starters (home-based, realistic):**

- "In 3 months I want to ___. This week I will ___."
- "I want to earn RM___ a month by selling ___ to ___."
- "My first step is to ___ (for example: take 3 photos of my product)."

**Eight statements for the confidence meter (adapted from the manual):**

1. I believe my voice matters.
2. I have skills I can use to earn money.
3. I am willing to try new things.
4. I am not afraid of making mistakes.
5. I can manage my own money.
6. I can learn new skills.
7. I am ready to take a first step.
8. My future can be better.

**Practice conversation scenarios** (each at three levels: friendly, unsure, tough):

1. A customer is unsure whether to buy. (introduce yourself and your product)
2. A customer asks to pay RM7 for a RM10 item. (hold your price kindly, offer a bundle)
3. A customer says the food was too spicy or delivery was late. (apologise, offer a fix)
4. Many orders arrive at once. (confirm, set a realistic time)
5. Asking a supplier for a price. (ask, compare, build a good relationship)

After every roleplay, show a feedback card: **one thing you did well** and **one thing to try next time**, always in that order.

Run the practice conversations in Malay by default, with a switch to English. Test the chatbot's Malay with native speakers before launch, since quality can vary.

**Phrasebank to teach alongside (selling phrases in Malay and English):** "Hello, welcome." "This is made fresh." "The price is RM___." "If you buy three, it is RM___." "Thank you for your order." "It will be ready on ___." "I'm sorry about that. I can replace it." Each phrase appears in Malay first, then English, with audio so she can say it back (for example, "Harganya RM___" for "The price is RM___"). Have a Malay speaker check the wording.

## 4. Module 2: Digital Literacy for Life and Business (learner name: Phone and online)

**Goal:** she finishes believing, "I can use my phone safely, I can spot a scam, and I have a shop, photos and a poster that I can share with customers."

**How Module 2 works.** Most Module 2 tasks happen in other apps (WhatsApp Business, Facebook, the camera, an AI image app). The app cannot see or check those apps, and they need data and sometimes an account. So every task in another app has two paths:

- **Practise here:** a pretend version inside the app. Everyone does it. No data, no accounts, nothing public.
- **Do it for real (optional):** a button that opens the real app (its Google Play or App Store page), and a link to the official instructions, plus our own short picture steps. A screenshot of the real thing can be her Show.

Restructured on 21 December 2026 with the user: Facebook moved from 2.2 to 2.4, where she posts; an in-app poster maker replaces Canva, with an optional AI image prompt; WhatsApp Business is taught with a clear warning about using one number on one phone; how to take a screenshot was added to 2.1; a short comments practice was added to 2.4.

| Lesson | Manual session | Old lessons merged | Time | Output |
|---|---|---|---|---|
| 2.1 Phone basics and staying safe | S5 Smartphone basics and safety | 2.1, 2.2 | about 14 min | Skill check, privacy checklist, scam game score |
| 2.2 Set up my shop on WhatsApp | S5 (WhatsApp Business intro) | 2.3 | about 15 min | Shop profile (practice or real) |
| 2.3 Photos and poster | S7 AI for simple design; S8 Content creation (photos) | 2.5, 2.6 | about 15 min | 3 photos, poster |
| 2.4 Post and sell safely | S6 Facebook Marketplace and social media; S8 Content creation | 2.4, 2.7, 2.8 | about 15 min | Caption, first post (optional) |

### Lesson 2.1: Phone basics and staying safe (about 14 minutes)

1. **Watch** (placeholder, 2 min): using your phone safely for your business.
2. **Skill check** (about 3 min). For each skill she taps "Yes, I can" or "Show me". "Show me" opens 3 or 4 picture steps. If she can do them all, she skips to step 3.
   - Take a photo.
   - Find it in your gallery.
   - **Take a screenshot** (a picture of your screen). Most Android phones: press the power and volume-down buttons together. iPhone with Face ID: press the side and volume-up buttons together. iPhone with a Home button: press the Home button and the side or top button together. The screenshot goes into the gallery, in "Screenshots". Links: [Android help](https://support.google.com/android/answer/9075928), [iPhone help](https://support.apple.com/102616). She uses screenshots as her Show in later lessons.
   - Send a WhatsApp voice note.
   - Search on Google.
3. **Keep my phone private** (about 3 min). The manual says: "Many may share phones with family. Discuss privacy gently." The app says: "Many families share a phone. That is normal." A checklist, each with "Show me" picture steps; she ticks "Done" or "Not now":
   - Set a screen lock on your phone.
   - Lock a private chat in WhatsApp (**Chat Lock**: press and hold a chat, then "Lock chat"). A secret code can also hide locked chats. [WhatsApp help: Chat Lock](https://whatsapp.com/faq/en/android/28000010) (Android page; TODO: add the iPhone page).
   - Log out of apps on a shared phone.
   - This app has "Delete my data" in Settings.
4. **Real or scam?** (about 4 min). A game with 8 message cards. She taps "Real" or "Scam". After each one, the app shows the warning sign, kindly ("Good eye!" or "This one is tricky. Look at..."). Never "wrong".
   - Scam: "Your bank account is blocked. Send me the TAC to fix it."
   - Scam: a caller says he is from the police or the bank and tells her to move money to a "safe account".
   - Scam: a buyer sends a **payment screenshot** but no money is in her account. (Common in Malaysia: the screenshot is edited.)
   - Scam: "I paid RM300 too much. Please send it back."
   - Scam: a job offer that pays a lot for easy work, with a fee to start.
   - Scam: someone asks for money to help with UNHCR. UNHCR Malaysia says all its services are free and anyone asking for money is a scammer.
   - Real: a customer asks, "How much is one jar?"
   - Real: a message from her CSB group about the next session.
5. **What to do** (about 1 min). The 3 warning signs: someone asks for your TAC, OTP or PIN; someone rushes you to pay; someone asks you to pay into a personal account. Then what to do: don't reply and don't pay; block the number; tell CSB or someone you trust; if she already paid, tell her bank or e-wallet quickly, inside their own app. A link opens [UNHCR Malaysia's page on scams](https://help.unhcr.org/malaysia/support/beware-of-scams/). **No police websites or hotlines** (user decision, 22 December 2026; see [Police and hotlines](#police-and-hotlines)). TODO: check with CSB who learners should contact first.
6. **Show:** her skill check, checklist and game score are saved.
7. **Feel.**

### Lesson 2.2: Set up my shop on WhatsApp (about 15 minutes)

1. **Recap** (about 1 min): her favourite idea from lesson 1.2 appears. "This could be your shop name. Keep it or change it."
2. **Watch** (placeholder, 2 min): what WhatsApp Business is, and how sellers use it.
3. **One phone, one number: think first** (about 2 min). WhatsApp Business is a separate app from normal WhatsApp. On one phone, one number can only be in one of them at a time. If she moves her number to WhatsApp Business:
   - her normal WhatsApp chats move into WhatsApp Business;
   - **everyone who chats with her**, family and friends too, sees her business profile: shop name, description, hours and catalog;
   - customer chats and family chats are in the same place;
   - if the phone is shared, everyone who uses it sees the business.

   Three choices, with picture cards (she picks one, or "Not sure yet"):
   - Use normal WhatsApp for now. Many small sellers do. She can still sell.
   - Use a second number (a second SIM) for the business.
   - Move her number to WhatsApp Business.

   Source: [WhatsApp help: you can't use one number in both apps at the same time](https://faq.whatsapp.com/663543925287107/). TODO: check with CSB what they advise learners (own number, second SIM, or normal WhatsApp).
4. **What customers will see** (about 1 min): her number, shop name and profile picture. Use a shop name, not her full name. Use a product photo, not her face. Give a **pickup area**, never her home address.
5. **Practise here** (about 5 min): build a pretend shop profile inside the app. Shop name; a category (picture cards: food, sewing, crafts, a service, beauty, other); a description from a template that fits her work (food: "Fresh ___ made at home. Order on WhatsApp."; a service: "I offer ___. Message me on WhatsApp to book."); opening hours; a pickup area. Then a greeting message and an away message from templates, and 3 quick replies (price, pickup, payment), using the wording in Example E. A preview card shows how her profile would look.
6. **Do it for real** (optional): buttons to get WhatsApp Business ([Google Play](https://play.google.com/store/apps/details?id=com.whatsapp.w4b), [App Store](https://apps.apple.com/app/id1386412985)) and the official [onboarding guide](https://whatsappbusiness.com/resources/resource-library/onboarding-success-whatsapp-business-app/?lang=en_US). Our picture steps cover days 1 to 3 of the 5-day plan below, copying her practice profile and messages across.
7. **Show:** a screenshot of her real profile, or her practice profile card.
8. **Feel.**
9. **This week** (only if she set it up for real): days 4 and 5, labels and catalog.

### Lesson 2.3: Photos and poster (about 15 minutes)

1. **Recap** (about 1 min): her shop name card.
2. **Watch** (placeholder, 2 min): taking good product photos with a phone.
3. **Which photo is better?** (about 2 min): 4 pairs of photos. She taps the better one. Kind feedback for each, using the product photo rules below: window light, not flash; plain background; no direct sun; a white card to bounce light.
4. **Safe photos** (about 1 min), new: don't show children's faces; don't show anything that shows where you live (house number, street sign, the view from your window); turn off location for your camera. TODO: write picture steps for turning off camera location on Android and iPhone.
5. **Take 3 photos** (about 4 min): whole product, close-up, in use. She uses the camera inside the app, or picks from her gallery. A checklist for each photo. If she has no product yet, she can photograph anything she has made.
6. **Make a poster** (about 4 min). An in-app poster maker, following the curriculum's poster checklist: pick a layout; add her photo; fill in only 3 pieces of text (product, price, how to order); check it is easy to read on a small screen. It saves to her phone.
7. **Or ask AI for a picture** (optional). Buttons open [ChatGPT](https://chatgpt.com) or [Gemini](https://gemini.google.com), with a ready prompt she can copy (one tap) and fill in:

   > Make a simple, bright poster for a small home business. Business name: [SHOP NAME]. I sell: [PRODUCT]. Price: [PRICE, for example RM12 a jar]. Add the words "Order on WhatsApp". Use clean, big letters that are easy to read on a phone. Colours: [COLOURS]. Square shape.

   Rules shown on screen before she leaves the app:
   - "AI can make mistakes. Check every word and the price."
   - "AI apps often spell words wrong on pictures."
   - "Do not type your phone number, address or real name into AI. Add your number yourself after."
   - "These apps need data and you may need to sign in."

   The in-app poster maker is the no-AI version. TODO: check with CSB whether free AI images may be used for selling (one report says ChatGPT's free images are for non-commercial use only; not confirmed on OpenAI's site).
8. **Show:** 3 photos and the poster. Private unless she shares them with the phone's share button.
9. **Feel.**

### Lesson 2.4: Post and sell safely (about 15 minutes)

1. **Recap** (about 1 min): her poster.
2. **Watch** (placeholder, 2 min): where to post, and selling safely.
3. **Where to sell** (about 2 min): picture cards with one line each: WhatsApp Status; WhatsApp groups; a Facebook page; local Facebook groups; Facebook Marketplace. For food, WhatsApp and groups are the main route; Marketplace is meant for physical items and its rules on homemade food are unclear (see the safety notes below).
4. **Write a caption** (about 3 min): fill in a template from Example E: "Fresh [product]! RM[price] each. Order by [day]. Collect at [pickup area]." Then a check: price shown? how to order? no home address? This is the no-AI version.
5. **Answer comments** (about 2 min): she picks a reply to 3 comments: "How much?", "Is it halal?", "Can you deliver to my house?" Feedback card: one thing you did well, then one thing to try.
6. **Safe selling quiz** (about 2 min): pickup point, not your home; meet in a public place, in daytime, and bring someone; **wait until the money is in your account: a screenshot is not payment**; wait and ask someone you trust before sending money to a stranger, and pay only when you have what you are buying.
7. **Post it for real** (optional, about 3 min): buttons that open WhatsApp or Facebook ([Google Play](https://play.google.com/store/apps/details?id=com.facebook.katana), [App Store](https://apps.apple.com/app/id284882215)) and our picture steps for: posting to WhatsApp Status, sharing in a group, and making a Facebook page. A Facebook page needs a personal Facebook account first. TODO: add the official Facebook Help link for making a page (not found in research). Her caption can be copied with one tap.
8. **Show:** a screenshot of her post, or her caption card.
9. **Feel.** Then the Module 2 badge.
10. **This week:** post 3 times and answer one comment.

### Module 2 reference content

**WhatsApp Business 5-day plan (based on WhatsApp's own onboarding guide):**

- Day 1: business profile and photo.
- Day 2: greeting and away messages.
- Day 3: five quick replies for common questions (price, delivery, ingredients, location, payment).
- Day 4: labels to sort chats.
- Day 5: add your top 5 to 10 products to the catalog.

**Product photo rules (simple enough to remember):** use window light, never the flash; keep direct sun off the product; use a plain background (a white sheet or paper); place a white card on the dark side to bounce light back; take whole, close-up and in-use shots.

**Poster checklist (in-app poster maker):** start from a layout; change the photo; keep only 3 pieces of text (product, price, how to contact you); save it to the phone; check that you can still read it on a small phone screen.

**Safety notes to include in Facebook and WhatsApp lessons:** Marketplace is meant for physical items, and its policies on homemade food may be strict (check the current rules and teach groups and WhatsApp as the main route for food). Do not publish a home address; offer a pickup point. Meet buyers in public, daytime places and bring someone. Before sending money to a stranger, stop and ask CSB or someone you trust. A payment screenshot is not payment: check the account first.

## 5. Module 3: Financial Literacy and Money Management (learner name: Money)

**Goal:** she finishes believing, "I know where my money goes, I know how to set a fair price, I have a small jar for hard weeks, and I can pay and get paid safely."

Written in full on 21 December 2026 with the user. Decisions:
- 3.1 has the practice family first, then an optional "my own plan".
- The saving jar records ticks; she can add amounts if she wants.
- The price she sets in 3.2 fills in her Module 2 poster and practice shop.
- 3.4 has an optional "Do it for real" with the Touch 'n Go download links.
- Loan sharks are taught with our own short game; Shady Sam moves to the library.
- The "two purses" rule is added to 3.3.

**How Module 3 works.** Money is private, and some learners have unstable income (manual, session 9: "Be sensitive: some may have unstable income"). So:
- every task works first with the **practice family** or **Mariam's Sambal**, with pretend numbers;
- her own numbers are always optional, rough amounts are fine, and they stay on her phone;
- the app does all the maths, so she never has to calculate on paper;
- money in the practice wallet is pretend. The app never moves real money and never asks for a real PIN, TAC or OTP.

All numbers are examples. TODO: check with CSB that the prices feel right for learners in Klang Valley today.

| Lesson | Manual session | Old lessons merged | Time | Output |
|---|---|---|---|---|
| 3.1 Needs, wants and my money plan | S9 Needs vs wants | 3.1, 3.2 | about 14 min | Sorting game, budget card |
| 3.2 Price my product | S10 Business pricing | 3.5, 3.6 | about 15 min | Price sheet, chosen strategy |
| 3.3 Saving for good and bad weeks | S11 Saving and emergency planning | 3.3, 3.4 | about 13 min | Two-purses plan, good-week and bad-week plan, named jar |
| 3.4 Safe money | S12 Digital payments (Touch 'n Go) | 3.7, 3.8 | about 15 min | Practice wallet done, loan game, red-flag card |

### Lesson 3.1: Needs, wants and my money plan (about 14 minutes)

1. **Watch** (placeholder, 2 min): where does our money go? Needs, wants and a simple plan.
2. **Needs and wants: what they mean** (about 1 min, 3 picture cards with audio):
   - A **need** is something we must have to live, stay well, or keep working: food, a home, water and electricity, medicine, basic school things.
   - A **want** is nice to have, but we can live without it, or wait: snacks, new clothes for a party, a new phone case.
   - Some things **depend**. Phone data is a want for watching videos, but a need if you sell on WhatsApp. New shoes are a want, but school shoes that are too small are a need.
3. **Sorting game** (about 3 min). 12 picture cards. She drags each one into **Need**, **Want** or **It depends**: rice and cooking oil; rent; electricity and water bill; medicine; school uniform; phone data; snacks; a new tudung for Eid; takeaway food; bus or Grab to the clinic; a new phone; gas for cooking. After each card, a short kind line ("Yes, many families put that here. Some put it in 'It depends'."). No answer is wrong; "It depends" is always accepted. At the end: "Talk to someone: which card surprised you?" (a voice note, optional).
4. **A money plan has 4 parts** (about 1 min, picture cards):
   - **Money in:** all the money that comes in this month (work, sales, help from family).
   - **Fixed costs:** the same every month. Rent, phone plan.
   - **Flexible costs:** they change. Food, transport, gas.
   - **Saving:** a small amount for hard weeks (lesson 3.3).

   Three simple rules:
   - Pay for needs first.
   - Put a little in saving, even RM1.
   - Use what is left for wants.
5. **Practice family budget** (about 3 min). The practice family (Example C). Money in is shown. She drags the money-out cards into place, and a bar fills up. The app shows "Money in RM1,440, money out RM1,280, left RM160." A question: "Food costs went up by RM100. What can this family do?" Three picture answers, all accepted:
   - cut a want;
   - spend less on a flexible cost;
   - earn a little more.
6. **My own plan** (optional, about 3 min). "Plan only the money you look after. Rough numbers are fine." It is private and stays on this phone, and she can skip. Each line also has **"Or leave this part out: I don't know / Another person looks after this"** (user decision, 22 December 2026): that line is left out, with its **own** kind note for that part (for example Food: "Do you buy some of it? Then write only your part."). There are two different ways to skip: leave out one part (inside the card), or **"Skip this activity"** (the link at the bottom). The practice family's numbers are never offered here, because she has already seen their plan. TODO: check with CSB, the wording of the 7 notes. The same 4 parts, with picture cards and a number pad. She can choose "about" amounts with quick buttons (RM50, RM100, RM200, more). If money changes a lot from month to month: "Use a low month. Then a good month feels like a bonus."
7. **Show:** the practice family budget card, or her own budget card if she made one.
8. **Feel.**

### Lesson 3.2: Price my product (about 15 minutes)

This lesson has the most teaching. The main message: **a price is not a guess. Look at 3 things: your costs, what others charge, and what customers value.**

1. **Recap** (about 1 min): her product from lesson 1.2 and her poster from 2.3. "Today you find the right price."
2. **Watch** (placeholder, 2 min): how Mariam priced her sambal.
3. **Costs: what you spend to make it** (about 3 min). Teaching cards, each with a picture and audio:
   - **Things inside each item:** ingredients, the jar, the label, the bag. The more you make, the more you spend.
   - **Things for the whole batch:** gas or electricity for cooking, transport to buy ingredients or meet buyers, phone data. Share these across all the items in the batch.
   - **Your time.** Your time has value. If you don't count it, you work for free. Mariam counts RM5 an hour (TODO: check with CSB what hourly amount to suggest).
   - **Costs people forget:** free samples for tasting, items that break or don't sell, packaging, the bus to the market.

   **Worked example** (Example B): Mariam's batch of 10 jars. She taps each line to see it. Total RM75. "Cost of the batch ÷ number of jars = cost of one jar." RM75 ÷ 10 = **RM7.50 a jar**.
4. **My costs** (about 3 min). A cost calculator for her own product (or Mariam's, if she has no product yet):
   - she picks her product;
   - she taps cost cards (ingredients, packaging, gas or electricity, transport, my time, other; the cards change for a service) and types an amount or picks a rough one. **"I don't know"** gives a simple way to find out and a small number to start with, or "Leave it for now" (user decision, 22 December 2026). TODO: check with CSB the small guesses for electricity (RM1 or RM2) and gas (RM3, from Mariam's sheet);
   - she says how many items one batch makes.
   - The app shows: "One [item] costs you about RM__ to make."
   - Kind note: "Not sure of a cost? Make your best guess. You can change it after you buy things next time."
5. **Price strategies** (about 3 min). One card per strategy, with Mariam's example. She swipes through, then picks the one or two she will use.
   - **Cost plus profit.** Add the profit you want to your cost. Mariam: RM7.50 cost + RM4.50 profit = **RM12**. Start here, so you never sell below cost.
   - **Look at the market.** What do others charge for something like this? Mariam sees sambal at RM10 to RM15 a jar. RM12 is in the middle, so it's fair. If your price is much higher, explain why on your poster. If your cost is higher than other sellers' prices, try a smaller size, buy ingredients in bulk, or choose a different product.
   - **Bundle deal.** A lower price for more. Mariam: 1 jar RM12, **3 jars RM33** (the buyer saves RM3). She still makes RM10.50 profit on 3 jars (RM33 − RM22.50), sells more at once, and makes fewer trips.
   - **Regular customer price.** A small thank-you for people who come back. Mariam: **RM11 a jar** for regulars, or "buy 5, the 6th is RM6". Keep it small: she still makes a profit (RM11 − RM7.50 = RM3.50).
   - **Special or premium price.** Something special can cost more: handmade, a family recipe, extra fresh, halal ingredients, a gift box. Mariam's "extra spicy, big jar" is **RM15**. Say what makes it special.
   - **Easy numbers.** Round to a simple price: RM12, not RM11.80. It's easier to say, and easier to give change.
6. **Profit game** (about 2 min). A slider moves Mariam's price from RM6 to RM18 (then her own product). The app shows:
   - profit on one item;
   - profit in a week, if she sells 20.

   Kind feedback:
   - Below cost: "At RM7 you lose 50 sen on every jar. You're paying to work!"
   - Profit near zero: "You're working for free. Count your time."
   - Fair: "RM4.50 a jar. 20 jars a week = RM90 profit."
   - Very high: "Check the market. Will people pay this? Tell them why it's special."
7. **My price** (about 1 min). She sets her price and picks her strategy. The price starts as the one she set on her own slider in the profit game, every time she changes it (user decision, 22 December 2026). The app saves her **price sheet** (cost per item, price, profit per item, strategy, bundle price if any). Her price fills in her Module 2 poster and practice shop; she can change it there.
8. **Hold your price** (about 2 min). This is the manual's pricing role play. A customer says: "Your jar is RM10. Can I pay RM7?" She picks a reply:
   - "OK, RM7." Feedback: "You were kind. But at RM7 you may lose money. Try offering something else."
   - "No." Feedback: "You kept your price, well done. Try saying it kindly, and give another choice."
   - The manual's reply: "Sorry, the price already includes the cost of ingredients and preparation. However, if you buy three, I can offer them for RM27." Feedback: "Kind, clear, and you kept your value."

   Then she says the good reply out loud (record or just practise). Teaching points:
   - Be polite, and stay firm.
   - Say why: the price covers ingredients and your work.
   - Offer something else instead of a lower price: a bundle, a smaller size, or a small gift for regulars.
   - Friends and family pay too. "Family price" can be a small thank-you, not free.
   - **When costs go up** (chillies get more expensive), it's OK to raise your price. Tell customers early and kindly: "From next week, sambal is RM13, because chillies cost more. Thank you for supporting me!"
9. **Show:** her price sheet.
10. **Feel.**

### Lesson 3.3: Saving for good and bad weeks (about 13 minutes)

1. **Recap** (about 1 min): her price and profit per item from 3.2.
2. **Watch** (placeholder, 2 min): why save? A story.
3. **Why save? A story** (about 1 min, audio with pictures). "Mariam sells sambal every Saturday. One month it rained every weekend and the market was quiet. She sold only 5 jars. But she had saved RM2 every good day in a small jar. She used it to buy gas and rice. She did not need to borrow." Teaching points:
   - Small amounts add up: RM1 a day is about RM30 a month.
   - Saving is for the hard weeks and the big things you know are coming (school things, Eid, rent).
   - When you have saved a little, you don't need to borrow from someone who charges too much (lesson 3.4).
4. **Two purses** (about 3 min). From research on small businesses (see `research.md`, A12): one simple rule helps more than accounting lessons.
   - **Business purse:** all money from sales goes in here. It pays for the next batch: ingredients, jars, gas.
   - **Home purse:** money for the family.
   - **Pay yourself a fixed amount.** Each week, move the same amount from the business purse to the home purse, for example RM70. Don't take more on a good week; leave it for the next batch.
   - If another person looks after the home money, she can start with her own small purse for the business (user decision, 22 December 2026).
   - Why? If all the money is mixed, sales money gets spent at home, and then there is no money to buy ingredients. You also can't see if your business is making money.

   Activity: Mariam sold 20 jars for RM240. She taps to split it: RM120 for the next batch (ingredients, jars, labels, gas) stays in the business purse; RM70 goes to the home purse as her pay (her time plus a fixed amount); RM50 stays in the business purse as profit for later. Then a quick quiz: "A customer pays RM12. Which purse?" "You need RM5 for your child's school trip. Which purse?"

   It can be 2 real purses, 2 envelopes, or 2 jars. Many people keep the business purse in an e-wallet (lesson 3.4).
5. **Good week, bad week** (about 2 min). Two columns of picture cards. She taps what she will do.
   - **Good week:** save a little first, before spending; buy jars or ingredients in bulk if it's cheaper; keep extra in the business purse.
   - **Bad week:** use the small jar; make a smaller batch; sell what's left at a bundle price; ask regular customers to pre-order; talk to CSB or someone she trusts. Not: borrow from a loan shark.
6. **Name my jar** (about 1 min). She names her small jar with a picture card or her own words: "For hard weeks", "School things", "Eid", "My business", "Other". A name helps money stay in the jar.
7. **Start my jar** (about 1 min). She picks a small daily or weekly goal with quick buttons (any amount, RM1 a day, RM5 a week, or her own). "Any amount counts. Even 50 sen."
8. **Show:** her two-purses plan, good-week and bad-week plan, and jar card.
9. **Feel.**
10. **This week: the small jar challenge (4 weeks).** A card on Home with a 4-week calendar. She ticks each day she saves any amount. **Amounts are optional:** she can tick only, or add how much she saved; if she adds amounts, the card can show a total. It is hidden until she taps to show it, because others may see her phone. Missed days are not shown as failures ("Every tick counts. Start again any day.").

### Lesson 3.4: Safe money (about 15 minutes)

1. **Recap** (about 1 min): her jar and how many days she has ticked.
2. **Watch** (placeholder, 2 min): paying and getting paid with an e-wallet, safely.
3. **What is an e-wallet?** (about 1 min). "An e-wallet is money in an app on your phone. You can pay in shops by scanning a QR code, send money to people, and get paid by customers." Touch 'n Go eWallet is one; refugees with a UNHCR card can use it (see 3.4 step 7). Good for the business purse: you can see every payment.
4. **Practice wallet** (about 4 min). A pretend wallet inside the app, with **pretend money** and a clear "Practice" label on every screen. Tasks, one at a time with a tick:
   - see the balance (RM50 pretend);
   - pay in a shop: scan a pretend QR code, check the shop name and amount, pay RM8;
   - send RM5 to a friend: pick the name, **check the name before you send**, send;
   - get paid: a customer sends RM12 for one jar. She checks the money is in the wallet (not just a screenshot, from lesson 2.4);
   - see the receipt and the history.

   The practice PIN is any 6 digits she taps; the screen says: "This is practice. Never tell anyone your real PIN."
5. **Real or scam: money** (about 2 min). 6 new cards; she taps Real or Scam; kind feedback each time.
   - Scam: "Loan approved in 5 minutes! No documents needed. WhatsApp only."
   - Scam: "I sent RM200 to your number by mistake. Please send it back to this other number." (Feedback: don't send money back yourself; tell them to contact their e-wallet or bank. Check your history.)
   - Scam: "Invest RM100, get RM300 in one week!"
   - Scam: a caller says he is from Touch 'n Go and asks for the code sent to her phone. (Touch 'n Go will never ask for your PIN or code.)
   - Real: a payment shows in her wallet history from a customer.
   - Real: a shop QR code at the counter with the shop's name.
6. **Borrowing game: "Aisha's hard week"** (about 3 min, our own story). Aisha needs RM200 for rent this week. She can choose (each choice plays a short scene):
   - **A WhatsApp loan ad** ("easy money, no documents"). The scene shows what happens: she gets RM200, but in a few weeks she owes much more than she borrowed, they ask for a photo of her UNHCR card and her family's photos, and they send scary messages. Feedback: "This is a loan shark (Ah Long). They are against the law and they can be dangerous."
   - **Her small jar** plus a smaller batch this week. Feedback: "Your saving helped!"
   - **Ask family or a friend she trusts**, and agree when to pay back. Feedback: "Agree on the amount and the day. Write it down."
   - **Ask CSB** what help there is. Feedback: "It's OK to ask for help." (TODO: check with CSB what help they can offer, and what to say here.)

   **Warning signs of a loan shark:**
   - "No documents needed", "approved in minutes".
   - Loans offered by WhatsApp, SMS, flyers or stickers on lamp posts.
   - They want a copy of your ID or UNHCR card, your bank card, or photos of your family.
   - They ask for a fee before you get the loan.
   - You end up owing much more than you borrowed.
   - Threats if you pay late.

   **What to do:** don't borrow from them; don't send your card or photos. Talk to CSB or someone you trust before you borrow. If someone threatens you: go to a safe place with people you trust, and tell CSB as soon as you can; a link opens [UNHCR Malaysia's contact page](https://help.unhcr.org/malaysia/contact-us/). No police or government contacts (user decision, 22 December 2026; see [Police and hotlines](#police-and-hotlines)). TODO: check with CSB who a learner can contact, day and night, when she is in danger.
7. **Do it for real (optional, about 2 min): Touch 'n Go eWallet.**
   - Who can use it: refugees and asylum seekers with a **UNHCR card**, or an Under Consideration (UC) letter valid for 6 months, aged 12 and over.
   - It is **free** to sign up.
   - **Use your own** phone number, email and UNHCR card. Never use someone else's card, or UNHCR's phone number or email.
   - **Never share your PIN, TAC or OTP**, with anyone, even someone who says they are from Touch 'n Go, the bank, the police or UNHCR.
   - Buttons: get the app ([Google Play](https://play.google.com/store/apps/details?id=my.com.tngdigital.ewallet), [App Store](https://apps.apple.com/app/id1344696702)); read the official guides ([UNHCR Malaysia: TNG eWallet](https://help.unhcr.org/malaysia/assistance-and-support/tng-ewallet/), [TNG Digital Handbook](https://support.tngdigital.com.my/hc/ms-my/article_attachments/41434928798489)).
   - TODO: check with CSB that these rules are still current (Malaysia started a new refugee registration system in 2026).
8. **Show:** her practice wallet tasks and red-flag card.
9. **Feel.** Then the Module 3 badge.

### Module 3 reference content

**Pricing formula:** cost of one item (ingredients + packaging + a share of gas, transport and data + a fair value for your time) + profit = price.

**Price checklist (on her price sheet):**
- Is my price higher than my cost? (If not, I lose money.)
- Did I count my time?
- Is it close to what others charge? If higher, do I say why?
- Is it an easy number?
- Do I have a bundle or regular-customer price that still makes a profit?

**Money rules of thumb (repeat across lessons):**
- Needs first, then a little saving, then wants.
- Two purses: business money and home money. Pay yourself a fixed amount.
- Any amount counts when you save.
- A screenshot is not payment.
- Never share a PIN, TAC or OTP.
- Never borrow from someone who says "no documents needed".

**Word help list (Module 3).** Each word has a meaning and an example. TODO: a Malay speaker to check the Malay words.

| Word | Meaning (simple words) | Example |
|---|---|---|
| Need | Something you must have to live, stay well or work. | Rice, rent, medicine. |
| Want | Something nice to have, but you can live without it or wait. | Snacks, a new phone case. |
| Budget (money plan) | A plan for your money: what comes in and what goes out. | "This month, RM600 for rent." |
| Fixed cost | A cost that is the same every month. | Rent, phone plan. |
| Flexible cost | A cost that changes. | Food, transport. |
| Saving | Money you keep for later. | RM1 a day in a jar. |
| Emergency | Something bad and sudden that needs money fast. | The rice cooker breaks. |
| Cost | The money you spend to make or buy something. | One jar costs Mariam RM7.50 to make. |
| Batch | All the items you make in one go. | 10 jars of sambal. |
| Profit | The money left after you pay all your costs. Price minus cost. | RM12 − RM7.50 = RM4.50 profit. |
| Price | What the customer pays. | RM12 a jar. |
| Strategy | A plan for how to do something. | "I will sell 3 for RM33." |
| Bundle | A few items together, for a lower price. | 3 jars for RM33. |
| Discount | A smaller price, as a thank-you or a deal. | RM11 for regular customers. |
| Premium | Special, so it costs more. | Big extra-spicy jar, RM15. |
| Market price | What other sellers charge for the same thing. | Sambal is RM10 to RM15. |
| E-wallet | Money in an app on your phone. | Touch 'n Go eWallet. |
| Balance | How much money is in your wallet now. | RM50. |
| QR code | A square picture you scan with your phone to pay. | At the shop counter. |
| Transfer | Sending money from your wallet to someone else. | Send RM5 to a friend. |
| Receipt | A record that shows you paid. | It shows the name, amount and time. |
| PIN, TAC, OTP | Secret numbers that keep your money safe. Never share them. | A 6-digit code sent to your phone. |
| Loan | Money you borrow and must pay back. | Borrow RM200, pay back RM200. |
| Interest | Extra money you pay back for borrowing. | Borrow RM200, pay back RM260. |
| Loan shark (Ah Long) | Someone who lends money against the law. They want much more back, and they can threaten you. | "Loan in 5 minutes, no documents!" |
| Licensed | Allowed by the government. | A licensed moneylender. |
| Scam | A trick to take your money or your secret numbers. | "Send me your TAC." |
| Invest | Putting money into something to get more back later. Be careful: "double your money fast" is a scam. | |

**Games:** our own "Aisha's hard week" borrowing game (3.4) replaces [Shady Sam](https://shadysam.com/) in the lesson. Shady Sam (US) and the [Play Money Magic](https://playmoneymagic.com/) budget game stay in the resource library for trainers.

## 6. Module 4: My first sales (learner name: My business)

**Goal:** she finishes believing, "I planned a small test, I sold to real customers, I know what worked, and I know my next step."

Redesigned on 22 December 2026 with the user, moving away from the manual's classroom plan (business plan, market mapping, pitch). By Module 4 she already has an idea (1.2), a shop and a poster (Module 2) and a price (Module 3). What she is missing is **real sales**. So Module 4 is a coach for her first sales: 4 short lessons, plus a **launch** of real selling between lessons 4.2 and 4.3. She picks how long the launch lasts (default 2 weeks). The user also chose a **product card** and a **proud wall**, and a pitch that is a **video if she is comfortable filming, or a voice note if not**. A "find work" path is planned for a later module (see section 7).

Why: training that teaches women to act (start small, try, fix, try again) raised profits much more than classic business training (Togo study, `research.md` A10). See `research.md` A13 for the sources behind this module.

The lesson numbers are now 4.1 to 4.4, to match the app ("Module 4: My business"). The manual's business sessions are still covered: S1 (what is a business: the 5 parts in 4.1), S2 (simple plan: the plan card in 4.1), S3 (customer and marketing: first customers and the advert in 4.1, orders in 4.2) and S4 (pitch and mock market: the advert in 4.1 and showing her results in 4.3). The vocational sessions' "test with others" and "improve" ideas are in 4.3.

| Lesson | Time | Output |
|---|---|---|
| 4.1 Plan a small test | about 15 min | Product card, plan card, launch length, advert (video or voice note) |
| 4.2 Take orders without stress | about 14 min | Order board ready, message templates |
| Launch (her chosen weeks) | about 5 min a day | Orders, sales, customer feedback |
| 4.3 Look back and improve | about 14 min | Results card, keep-stop-try, proud wall (learning for now: a "What I learned" card) |
| 4.4 What's next for me? | about 14 min | Next-round plan, confidence then and now, Business Kit page, certificate |

**Privacy on this module.** Customers are saved by **nickname only** (for example "Kak Siti", "Neighbour 3B"). The app never asks for or stores a customer's phone number or address; chats happen in her own WhatsApp. A pickup area is fine; a home address never.

**If she is not ready to sell yet.** That is completely OK. Some women want to learn about business as one option for later, and that is a good reason to take this module. At the start of 4.1 she chooses one of:
- **"I want to start selling"**: the full module with a real launch.
- **"I'm learning for now"**: 4.1 and 4.2 work as practice with Mariam's Sambal. **There is no launch, and nothing waits for one** (user decision, 22 December 2026, replacing the pretend 1-week launch). "How a launch works" is optional reading: the launch steps, as something to learn from if she chooses to try one day. Lessons 4.3 and 4.4 have their own version for her: she looks back at what she learned about business in the whole course, not at sales (see "4.3 for learners" and "4.4 for learners"). The app says: "That's OK. Learning about business is a great first step. When you have an idea, or want to start for real, you can do this module again, or any module."
- **"I want to offer a service"** (sewing repairs, henna, cooking for a neighbour's event): the full module, with "service" wording and no stock or batch.
She can change her choice any time from the Module 4 page. Her plan and kit are always saved. If she changes from learning to selling (or a service), the Module 4 lessons open again for her own work, and her first real launch is round 1. Changing back brings her finished lessons back.

### Lesson 4.1: Plan a small test (about 15 minutes)

1. **Recap** (about 1 min): her Business Kit so far: idea, shop, poster, price.
2. **Watch** (placeholder, 2 min): Mariam's first 2 weeks of selling.
3. **Start small** (about 2 min). Teaching cards:
   - **Test first.** Don't make 50 jars. Make 10 and sell them first. Then you know what people like, and you don't waste money.
   - **Sell first to people you know and trust:** neighbours, friends, your CSB group. They give honest feedback and they pay.
   - **A small goal you can reach.** "Sell 10 jars in 2 weeks" is better than "sell 100". When you reach it, set the next one.
   - **Every business has 5 parts:** what I sell (product), who buys (customer), how much (price), what it costs me (cost), and how people hear about it (marketing). Her plan card (step 6) has all 5.
4. **My product card** (about 3 min). A card that says what makes her product special, used in her advert and posts.
   - Her product photo (from 2.3) and name.
   - **What makes it special?** (user decision, 22 December 2026: not every product is food, so there are no ready-made words for her own product.)
     - **"Learning for now" (practice with Mariam's Sambal):** Mariam's card already has "fresh", "homemade" and "halal ingredients", as an example.
     - **"Start selling" or "Offer a service":** the list starts **empty**. She taps **+ Add** and types each one herself (for example "strong stitching", "same-day repair", "soft and light"). She adds **at least 2** (up to 5), **or says it** in a short voice note that stays on her phone, or taps **Skip for now** (changed 22 December 2026, so typing is never the only way on). A tip says: "You can use the microphone on your phone's keyboard to speak instead of typing." She can remove one with a tap.
   - One line, from a template, using her first 2 words: "[Product]: [special 1] and [special 2]." (for example "Sewing repairs: strong stitching and same-day repair").
   - Price from 3.2.
   - It's about the product only. It never asks where she or the recipe comes from.
   - It saves as an image she can share with the phone's share button.
5. **My first customers** (about 2 min). She adds 3 to 5 people she could ask first, by **nickname only**, with a picture tag (neighbour, friend, family, CSB group, school mums, other). "You don't need to ask them yet. Just think who."
6. **My plan card** (about 2 min). One card, **filled in for her** from earlier lessons, which she checks and changes:
   - Product (1.2, product card), customer (step 5), price and cost (3.2), how people will hear about it (2.4: WhatsApp Status, groups, Facebook);
   - **My goal:** "Sell [10] [jars]". She picks the number;
   - **My batch:** how many she will make first (it suggests the goal number, so nothing is wasted).
   This is the manual's 5-part business plan (Example A), made short.
7. **How long is my launch?** (about 1 min; not shown when she is learning for now). A slider in weeks: **1, 2, 3, 4, 5, 6, then "My own"**. The default is **2 weeks**. "My own" opens a picker for any number of days or weeks (from 3 days to 12 weeks). Under the slider: "You can change this later." The app then spreads her daily tasks across that time (see "Launch" below).
8. **My advert: video or voice note?** (about 3 min). First, Mariam's example (Example D, as audio, and as a short video with only her hands and the jars). Then she builds her own with 5 blocks, filled in from her product card:
   1. **Hello and a question** that makes people listen: "Do you come home tired and want something tasty with your rice?"
   2. **What I sell:** "I make fresh sambal at home every week."
   3. **Why it's special:** from her product card.
   4. **Price:** from her price sheet, plus a bundle if she has one.
   5. **How to order:** "Message me on WhatsApp. Collect near the market."

   Then she chooses how to record it:
   - **Video**, if she is comfortable filming. Tip: "You don't have to show your face. You can film your hands and your product."
   - **Voice note**, if not. This is just as good: many people listen to voice notes on WhatsApp.
   - **Not now** (Skip). The words are saved as text, so she can copy them.

   Keep it under 1 minute. She can listen back and record again. Private until she shares it.
9. **Show:** product card, plan card and advert.
10. **Feel.**

### Lesson 4.2: Take orders without stress (about 14 minutes)

1. **Recap** (about 1 min): her plan card and launch length.
2. **Watch** (placeholder, 2 min): how Mariam keeps track of orders.
3. **My order board** (about 3 min). A simple board in the app with 3 columns of picture cards: **New**, **Ready**, **Done**. Each order card: customer nickname, what and how many, pickup day, and **Paid? yes / not yet**. She practises with 3 sample orders: add one, move one to Ready, mark one Paid and Done. Teaching points:
   - Write every order down the moment it comes, so you don't forget.
   - **Paid means the money is really there.** Check your e-wallet or purse; a screenshot is not payment (2.4, 3.4).
   - The money goes in the business purse (3.3).
4. **Messages ready to send** (about 2 min). Templates she can copy with one tap, from Example E and new ones:
   - Order confirmed: "Thank you! Your [2 jars] will be ready on [Saturday]. Pickup at [the market] at [10am]."
   - Ready: "Your order is ready! See you at [place] at [time]."
   - Payment: "The total is RM[24]. You can pay by Touch 'n Go or cash at pickup."
   - Follow-up (a few days later): "Did you like the sambal? Would you like more next week?"
5. **Big orders and deposits** (about 2 min). Teaching cards:
   - For a **big order** (an event, a party, 10 jars or more), ask for a **deposit** first: half the money before you start. Then if they don't come, you haven't lost your ingredients.
   - Say it kindly and clearly: "For big orders, I need half first, RM60. The rest when you collect. Thank you!"
   - Agree on the day, time and place in writing (WhatsApp is fine).
   - Quick quiz: "Someone orders 20 jars for a wedding. What do you do?" (Answers with kind feedback; best: ask for a deposit and agree the details.)
6. **It's OK to say no** (about 2 min). A phrasebank she can copy or hear:
   - "Sorry, I'm full this week. Can I make it for you next week?"
   - "I need payment before I make it."
   - "I only meet at [the market], in the daytime."
   - "Sorry, I can't deliver. Pickup is at [place]."
   - If a buyer asks personal questions: "Let's talk only about the order, thank you."
   Teaching point: you choose how much you make. Your family time and your rest matter too.
7. **Ready to launch** (about 1 min). A summary: goal, batch, launch length, first customers, advert. Button: "Start my launch". The launch card appears on Home. **Learning for now:** the screen is called "A practice plan" and has no start button. It has a link to "How a launch works", and lesson 4.3 opens straight away.
8. **Feel.**

### Launch (her chosen time frame, about 5 minutes a day)

A card on Home shows **today's task**, a progress bar for her goal ("4 of 10 sold"), and the order board. Each task is one tap to tick, with an optional voice note or photo. Missed days are never shown as failures ("Every step counts. Pick up again today."). She can pause, change the length, or end early; ending early goes straight to 4.3.

**Core tasks** (in this order; the app spreads them across her time frame):
1. Send your advert to 3 first customers.
2. Post your poster or product card (WhatsApp Status, a group, or Facebook).
3. Make your first batch.
4. Write down every order on the order board.
5. Hand over your first order. Check the money is really there.
6. Ask one customer: "What did you like? What one thing would you change?" (voice note).
7. Send a follow-up: "Would you like more?"
8. Post again, with a photo of a happy customer's order (no faces unless they agree; no children).
9. Add a photo to your proud wall.
10. Count what's left, and get ready to look back (opens 4.3).

**How the time frame changes the tasks:**
- **1 week:** the 10 core tasks, about 1 or 2 a day.
- **2 weeks (default):** the 10 core tasks spread out, plus "Post again" and "Follow up" in week 2.
- **Longer:** the core tasks in the first 2 weeks, then 2 or 3 small tasks each extra week ("Post twice", "Follow up with 2 customers", "Update your order board", "Add to your proud wall").
- **Custom under 1 week:** only tasks 1, 2, 3, 5, 6 and 10.

These steps are for the **first** launch only. The cooking pot picture shows only for food; a service has "Get your tools ready" instead of "Make your first batch".

**Next rounds** (user decision, 22 December 2026). From round 2 she writes her own plan. The app gives only an empty template, and never the first-launch steps:
1. **My next goal:** a number ("Sell 15 jars", "8 customers"), or her own goal in her own words (tap one, say it or write it). She can skip it.
2. **How long?** The same week slider.
3. **How do I want to plan?** "Day by day" or "Week by week" (two big cards), with "Both" a little smaller below. The app marks the one that suits her time.
4. **My plan:** a box for each day ("On Monday, I will…") or each week ("In week 1, I will…"). She writes a step, says it, or opens "Need an idea?" (her own "try" picks from 4.3 first, then short ideas for her kind of work). Empty boxes are OK. For more than 1 week, day by day means she plans one week and it comes back every week.
5. **Ready:** her plan in short, then "Start my next round".

Home then shows **her** steps for today and this week. Steps she has not done stay in "From before, if you want", and are never shown as missed. With a number goal the bar counts sales; with her own goal it counts the steps she did. She can change the plan any time. Afterwards, 4.3 asks "Did you reach your goal?" (Yes / Almost / Not yet) when the goal was her own words, with a kind reply for each. TODO: check with CSB, the step ideas and the replies.

### Lesson 4.3: Look back and improve (about 14 minutes)

1. **Celebrate first** (about 1 min): "You did it! You started selling." Confetti-style shapes (no emoji) and her numbers.
2. **My results** (about 3 min). The app adds up her order board:
   - items sold, compared with her goal;
   - money in (paid orders only);
   - cost (items sold × her cost per item from 3.2);
   - **profit** (money in − cost);
   - not paid yet (a gentle reminder).
   If she sold nothing, or very little: "That's normal for a first try. Many sellers start like this. Let's find out why and try again." Then it goes straight to step 4.
3. **What customers said** (about 2 min). Her feedback voice notes play back. She taps what she heard most: "tasty", "good price", "too spicy", "too expensive", "nice packing", "late", other.
4. **Keep, stop, try** (about 3 min). Three columns of picture cards; she picks one or more in each, or records her own:
   - **Keep:** the same product; the same price; the same pickup place; posting on Status.
   - **Stop:** making too many; selling on credit; posting at night.
   - **Try:** a smaller or bigger batch; a bundle price; a new flavour or size; a new customer group; better packing; a new pickup time.
   Feedback: "One thing you did well: [her best result]. One thing to try next: [her 'try' pick]."
5. **Make it better** (about 2 min), from the manual's vocational sessions (peer testing and product improvement). Short teaching cards:
   - **Ask 3 people to try it** before you change a recipe.
   - **Same every time:** the same size, taste and packing, so customers trust you.
   - **Clean and safe:** clean hands, clean space, fresh ingredients, packed well. TODO: check with CSB on food hygiene guidance for home sellers.
   - **A simple label:** shop name, what's inside, date made, "Order on WhatsApp". Never your address.
   - **If you change something, check the cost again** (it opens her 3.2 price sheet).
6. **My proud wall** (about 2 min). A private wall of photos of things she has made and sold. She adds her launch photos and can add more any time (from Home and the Business Kit). Each photo can have an optional short label (date, "First order!", "20 jars"). It never asks about her past; it is only about what she makes now. Private unless she shares a photo with the phone's share button.
7. **Show:** her results card (she can share it with her CSB group if she wants, with the phone's share button).
8. **Feel.**

**4.3 for learners ("I'm learning for now"): Look back at what I learned** (user decision, 22 December 2026). It opens after 4.2, with no launch. Every step can be skipped, and none needs writing. TODO: check with CSB, all the wording here is new.
1. **Celebrate first:** "Well done! You learned how a small business works", with the lessons she finished and the things she made.
2. **What I know now:** 9 topics from Modules 1 to 4 (finding an idea, talking to customers, a shop on WhatsApp, photos and a poster, a fair price, saving, keeping money safe, starting small, taking orders). For each: "I know this" or "See it again".
3. **My thoughts:** one thing I learned, one thing that surprised me, one thing I want to try one day. Tap an idea, say it or write it.
4. **Is business for me?** Yes, soon / Maybe later / If I don't find a job / Not sure yet / Not for me. Every answer is OK and gets a kind reply. "Not for me" goes straight to her card.
5. **What would help me start?** A clear idea, more practice, more time, someone to help me, a little money.
6. **If you start one day:** the "Make it better" cards from step 5 above.
7. **Show:** a "What I learned" card. It goes in her Business Kit in place of the results card.
8. **Feel.**

### Lesson 4.4: What's next for me? (about 14 minutes)

1. **Recap** (about 1 min): her keep-stop-try.
2. **Choose my next step** (about 3 min). Picture cards; she picks one (she can change it later):
   - **Do another round:** she picks a new goal and a new time, and writes her own steps (see "Next rounds" above).
   - **Grow a little:** a few more customers, a second product, or a bundle. One first step.
   - **Take a break:** "Rest is OK. Your plan and your kit are saved. Come back any time."
   (A "find work" option is planned for a later module.)
   Under the cards: "You can redo any lesson or module, any time. Your work is saved."
3. **My confidence, then and now** (about 3 min). **Every learner, on every path, answers the same 8 confidence questions from lesson 1.1 again** (user decision, 22 December 2026: "this step is crucial"). One question per screen, with the same faces. She can skip one. Then the app shows her Module 1 answers next to today's, all together and question by question: "Look how far you've come." Only questions she answered both times are compared. If her score is lower, the message is kind: "Some weeks are hard. You still finished the course."
4. **My Business Kit** (about 3 min). One page with everything she made, in sections: My strengths (Module 1), My shop (Module 2), My money (Module 3), My first sales (Module 4: product card, plan card, advert, results, proud wall). She can open each piece and share any of them with the phone's share button.
5. **Course certificate** (about 2 min). A certificate image: "EmpowerHER Online: I finished the course", the date, the 4 module badges, and the CSB logo (TODO: check with CSB that the logo may be used). Her nickname is on it, with a switch to hide it. She can save it to her phone or share it.
6. **Feel,** then the Module 4 badge and the course-complete screen.

**4.4 for learners ("I'm learning for now")** (user decision, 22 December 2026). The recap is her "What I learned" card. Her next step is one of:
- **Try it for real:** she picks selling or a service. When she has finished the course, "Start for real" opens lesson 4.1 for her own work.
- **Keep learning:** the lessons she marked "See it again" are listed, and wait for her on Home.
- **Keep it for later:** everything is saved.

Steps 3 to 6 are the same for everyone, including the 8 confidence questions. TODO: check with CSB, the wording of the three choices.

### Module 4 reference content

**Small-test rules:** start small; sell first to people you trust; set a goal you can reach; write down every order; paid means the money is there; ask for a deposit for big orders; ask customers what they liked and what to change; keep, stop, try.

**Advert (pitch) structure, under 1 minute:** hello and a question; what I sell; why it's special; price; how to order. Example D is the model.

**Word help words for Module 4** (same format as Module 3): test, goal, batch, order, deposit, follow-up, feedback, advert, results, profit (from Module 3), label, quality.

| Word | Meaning (simple words) | Example |
|---|---|---|
| Test | A small try, to learn before you do more. | Make 10 jars first. |
| Goal | What you want to reach. | Sell 10 jars in 2 weeks. |
| Order | When a customer asks to buy something. | 2 jars for Saturday. |
| Deposit | Part of the money, paid before you start. | Half first for a big order. |
| Follow-up | A message later, to ask how it was or if they want more. | "Would you like more next week?" |
| Feedback | What people tell you they liked, or would change. | "Tasty, but a bit spicy." |
| Advert | A short message that tells people what you sell. | A 1-minute voice note. |
| Results | What happened: what you sold and earned. | 8 jars, RM36 profit. |
| Label | A small sticker on the product with its name and details. | "Mariam's Sambal, made 20 Dec." |
| Quality | How good it is, every time. | The same taste in every jar. |

## 7. Modules not yet covered in this draft

**Find work (later module, user decision 22 December 2026):** a path for learners who want a job rather than a business: what a fair job looks like, warning signs of an unfair one (unpaid wages, an employer keeping documents), practising interview answers (building on 1.4), and who to ask. TODO: check with CSB what the 2026 DPP registration means for refugees' right to work before writing it.

**Module 4 (Vocational Skills):** vocational skills can mostly be handled by short demonstration videos made with local trainers (a tailoring or food lesson recorded by CSB trainers is better than anything generic).

## 8. Worked examples library

Original examples written for the audience (fictional, illustrative numbers). Check with CSB and replace numbers with local prices.

### Example A: One-page business plan ("Mariam's Sambal")

- **What I sell:** homemade sambal in small jars, made fresh each week.
- **Who buys:** neighbours, families and working people who want a quick home-style meal.
- **Price:** RM12 per jar, RM33 for three.
- **Cost:** about RM7.50 per jar (ingredients, jar, label, gas, my time).
- **How I sell:** WhatsApp Business catalog, a poster, word of mouth. Pickup at a set time.
- **First goal:** sell 20 jars a week for one month.
- **First step this week:** make 10 jars and test them with 5 neighbours.

### Example B: Cost and price sheet (one batch of 10 jars)

| Item | Cost (RM) |
|---|---|
| Chillies, shallots, garlic | 23 |
| Oil, sugar, salt, tamarind | 9 |
| Jars and lids | 20 |
| Labels and printing | 5 |
| Gas | 3 |
| My time (3 hours at RM5 an hour) | 15 |
| **Total** | **75** |
| **Cost per jar** | **7.50** |
| **Price per jar** | **12.00** |
| **Profit per jar** | **4.50** |

### Example C: Simple monthly budget (practice family)

| Money in | RM | Money out | RM |
|---|---|---|---|
| Family member's work | 1,200 | Rent | 600 |
| Sambal sales | 240 | Food | 450 |
| | | Phone and data | 60 |
| | | Transport | 120 |
| | | Saving (small jar) | 50 |
| | | Left for emergencies | 160 |

### Example D: Pitch script (60 seconds)

> "Hello! My name is Mariam. Do you ever come home tired and wish there was something tasty to add to your rice? I make fresh sambal at home every week, with halal ingredients. It is not too sweet and not too hot. One jar is RM12, or three for RM33. You can order on WhatsApp and collect it near the market. Try one and tell me what you think. Thank you!"

### Example E: WhatsApp messages

- **Promotion:** "Hi everyone! Fresh homemade sambal, RM12 per jar. Order by Thursday, collect on Saturday. Message me to order."
- **Order confirmation:** "Thank you for your order! It will be ready on Saturday. I'll message you when it's ready."
- **Complaint reply:** "I'm sorry about that. Thank you for telling me. I can replace it or give a discount on your next order."

### Example F: Good plan vs weak plan (for the idea check in 1.2)

- **Good:** a clear product, a named customer group, a price that covers costs, a simple way to sell, a small first step.
- **Weak:** "I'll sell to everyone," no price, no idea what it costs, no way for customers to reach me.

In the app's Examples page this is said kindly: "A good plan" and "A plan that needs more", with "Not ready yet? That is OK. Add one thing at a time."

### Example G: A service ("Salma's Repairs")

New, approved by the user on 23 December 2026. TODO: check with CSB that the words and prices feel right.

- **What she sells:** clothes repairs: hems, zips and buttons.
- **Who buys:** neighbours and families.
- **Costs for 5 jobs:** thread and zips RM10, electricity RM2, bus RM3, her time (5 hours at RM5 an hour) RM25. Total RM40, so RM8 a job.
- **Price:** RM13 a job (profit RM5), or 3 jobs for RM36 (profit RM12).
- **First goal:** 5 jobs a week for one month.
- **First step:** repair one thing for 3 neighbours.
- **Advert:** "Hello! Do you have clothes you can't wear because of a broken zip? I repair clothes at home. My stitching is strong, and I finish on time. One repair is RM13, or 3 for RM36. Message me on WhatsApp to book. We can meet near the market."
- **When someone books:** "Thank you! You are booked for Saturday at 10am. We meet at the market."
- **If there is a problem:** "I'm sorry about that. Can you send me a photo? If I made a mistake, I will fix it."

### Example H: Things she makes ("Hana's Cards")

New, approved by the user on 23 December 2026. TODO: check with CSB that the words and prices feel right.

- **What she sells:** greeting cards and name labels, made by hand.
- **Who buys:** mothers, teachers, and small sellers who need labels.
- **Costs for 10 cards:** paper and envelopes RM8, pens and printing RM7, bags RM3, bus RM2, her time (3 hours at RM5 an hour) RM15. Total RM35, so RM3.50 a card.
- **Price:** RM6 a card (profit RM2.50), or 5 cards for RM28 (profit RM10.50).
- **First goal:** sell 20 cards in one month.
- **First step:** make 10 cards and show 5 people.
- **Advert:** "Hello! Do you need a card for someone special? I make each card by hand. You choose the colours and the name. One card is RM6, or 5 for RM28. Message me on WhatsApp to order. Collect near the market."
- **When someone orders:** "Thank you for your order! Your 5 cards will be ready on Saturday. I'll message you when they are ready."
- **If there is a problem:** "I'm sorry about that. Can you send me a photo? If I made a mistake, I can give you a discount on your next order."

## 9. Resource library (videos, guides and templates)

**In the app (user decision, 23 December 2026):** the Library has 9 short guides that work without internet: My phone, My shop on WhatsApp, Photos and posters, Sell safely, Price and saving, Scams and loan sharks, Touch 'n Go, AI helpers, and Words. They reuse the lessons' own words. Only official links are shown (Google, Apple, WhatsApp, Canva, UNHCR Malaysia, Touch 'n Go), plus ChatGPT and Gemini after the AI warnings. The US-based pages below and WhatsApp's page about paid ads are for trainers only, not in the app. TODO: tap every link on a phone before learners use it.

| Skill | Resource | Notes |
|---|---|---|
| Canva on a phone | [How to start designing from your phone](https://www.canva.com/design-school/resources/start-designing-from-your-phone) (Canva Design School) | About 2 minutes, beginner |
| Canva poster | [Designing your poster in Canva](https://www.canva.com/design-school/resources/designing-your-poster-in-canva) and [How to make a poster](https://www.canva.com/design-school/resources/how-to-make-a-poster) | About 7 and 5 minutes, beginner. Library only: lesson 2.3 uses the in-app poster maker since 21 December 2026 |
| WhatsApp Business | [Catalog guide and video](https://whatsappbusiness.com/resources/resource-library/whatsapp-business-app-resources/whatsapp-business-catalog), [Profile, catalog and greeting video](https://whatsappbusiness.com/resources/resource-library/how-to-create-an-ad-whatsapp-business-app/), [Onboarding plan](https://whatsappbusiness.com/resources/resource-library/onboarding-success-whatsapp-business-app/?lang=en_US) | Official; skip the ads part |
| Product photos | [Shopify's phone photography guide](https://www.shopify.com/blog/15163633-how-to-capture-high-quality-product-photos-with-your-smartphone), [Big Cartel's handmade product photo guide](https://www.bigcartel.com/resources/blog/article/how-to-take-product-photos) | Window light, backdrops, no flash |
| Facebook Marketplace | [Remitly's seller guide](https://www.remitly.com/blog/business/how-to-sell-on-facebook-marketplace/) | No vetted official video found, so it may be worth recording our own |
| Touch 'n Go (refugee ID) | [UNHCR Malaysia TNG eWallet page](https://help.unhcr.org/malaysia/assistance-and-support/tng-ewallet/) and [TNG Digital Handbook](https://support.tngdigital.com.my/hc/ms-my/article_attachments/41434928798489). App: [Google Play](https://play.google.com/store/apps/details?id=my.com.tngdigital.ewallet), [App Store](https://apps.apple.com/app/id1344696702) | Written steps with screens; make your own video. For UNHCR card or UC letter holders aged 12 and over; free to sign up. Download links are for the optional "Do it for real" in 3.4 (user decision, 21 December 2026). |
| Loan sharks | [UNHCR Malaysia: contact](https://help.unhcr.org/malaysia/contact-us/); [Shady Sam](https://shadysam.com/) (US game, library only) | No police or government contacts in the app (see [Police and hotlines](#police-and-hotlines)). |
| Scams | [UNHCR Malaysia: beware of scams](https://help.unhcr.org/malaysia/support/beware-of-scams/) | UNHCR says all its services are free. No police websites or hotlines in the app (see [Police and hotlines](#police-and-hotlines)). |
| Screenshots | [Android help](https://support.google.com/android/answer/9075928), [iPhone help](https://support.apple.com/102616) | Lesson 2.1 |
| WhatsApp privacy | [Chat Lock (Android)](https://whatsapp.com/faq/en/android/28000010), [One number in one app at a time](https://faq.whatsapp.com/663543925287107/) | Lessons 2.1 and 2.2 |
| App downloads | WhatsApp Business: [Google Play](https://play.google.com/store/apps/details?id=com.whatsapp.w4b), [App Store](https://apps.apple.com/app/id1386412985). Facebook: [Google Play](https://play.google.com/store/apps/details?id=com.facebook.katana), [App Store](https://apps.apple.com/app/id284882215) | "Do it for real" buttons in 2.2 and 2.4 |
| AI image apps | [ChatGPT](https://chatgpt.com), [Gemini](https://gemini.google.com) | Optional in 2.3. Need data and usually a sign-in. Check terms for selling use with CSB. |
| One-page plans | [Fit Small Business: home bakery plan](https://cdn.fitsmallbusiness.com/FSB-Home-Bakery-Business-Plan-78961ac4.pdf), [SCORE template](https://www.score.org/resource/template/one-page-business-plan-template), [Homebase examples](https://joinhomebase.com/blog/one-page-business-plan/) | US-based; use as format inspiration only |
| Refugee livelihoods and rights | [refugeemalaysia.org: livelihoods](https://refugeemalaysia.org/support/livelihoods/) | Link in the know-your-rights lesson |

### About CSB (in the app)

- A group in Johor that helps refugees.
- They run schools for refugee children.
- They help families and keep children safe.
- This course comes from CSB.
- **About the JOCC:** JOCC means Johor Outreach and Community Centre. It is a safe place for refugees to meet. People there work together to help the community in Johor.
  - These are simple words for the user's sentence, chosen by the user on 23 December 2026: "The Johor Outreach and Community Centre (JOCC) is a safe space and platform for refugees to get together and build initiatives towards community development in Johor."
- **How to reach them:** Ask your CSB trainer, or a friend who knows CSB. More ways to reach them are coming soon.

No address, phone number, email or hours for CSB or the JOCC until CSB confirms them (`EmpowerHER/src/data/csb.ts`). TODO: check with CSB: contact details, whether they are happy with this description, what learners can ask for, a safe number for emergencies, and whether learners are in Johor or Klang Valley (section 5 says Klang Valley for prices).
