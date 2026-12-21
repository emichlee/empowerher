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
| 6.2 | Ask 3 people what they would buy and what they would pay. |
| 6.4 | Online market day: share your poster and pitch, and vote on others'. |

**One anchor project ties the whole course together: the Business Kit.** Each learner leaves with a kit she built herself, piece by piece:

- a skills and interests map, a vision card, one personal goal and one income goal, and a first-step plan (Module 1)
- a shop profile (practice or real WhatsApp Business), three product photos and a poster (Module 2)
- a budget card, a price sheet and a saving plan (Module 3)
- a one-page business plan and a 60-second recorded pitch (Module 6)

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
- **Third-party videos.** Most free tutorials are in English, made for a US or UK audience, and the app screens change often, so Malay learners need Malay versions. The most robust solution is to record your own 60 to 90 second screen-recordings with captions and voiceover (Malay voiceover first, English second). Good official sources are listed in section 9 as scripts and references.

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
7. **Do: practice conversations** (about 4 min). Text or voice roleplay with a practice partner, using the scenarios below. She picks a scenario and a level. Scenario 1 at the friendly level is suggested first. She finishes at least one conversation to complete the lesson, then can tap "Try another". All 5 scenarios at all 3 levels stay open in this lesson, so she can come back and practise again. The AI partner is hidden in v1: she uses "pick a reply" (a scripted branching chat) or "say it" (she records her answer).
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
5. **What to do** (about 1 min). The 3 warning signs: someone asks for your TAC, OTP or PIN; someone rushes you to pay; someone asks you to pay into a personal account. Then what to do: don't reply and don't pay; check the phone number or bank account on [Semak Mule](https://semakmule.rmp.gov.my); call the National Scam Response Centre on **997** (open 24 hours, every day, according to the [government's NSRC page](https://www.malaysia.gov.my/en/topics/nsrc-997-hotline)).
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
5. **Practise here** (about 5 min): build a pretend shop profile inside the app. Shop name; a category (picture cards: food, sewing, crafts, beauty, other); a description from a template ("Fresh ___ made at home. Order on WhatsApp."); opening hours; a pickup area. Then a greeting message and an away message from templates, and 3 quick replies (price, pickup, payment), using the wording in Example E. A preview card shows how her profile would look.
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
6. **Safe selling quiz** (about 2 min): pickup point, not your home; meet in a public place, in daytime, and bring someone; **wait until the money is in your account: a screenshot is not payment**; check numbers and accounts on Semak Mule before sending money or goods.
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

**Safety notes to include in Facebook and WhatsApp lessons:** Marketplace is meant for physical items, and its policies on homemade food may be strict (check the current rules and teach groups and WhatsApp as the main route for food). Do not publish a home address; offer a pickup point. Meet buyers in public, daytime places and bring someone. Before sending money or goods to a stranger, check the phone number or bank account on the police's [Semak Mule](https://semakmule.rmp.gov.my) portal, and know that the National Scam Response Centre is on **997**. A payment screenshot is not payment: check the account first.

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
6. **My own plan** (optional, about 3 min). "This is private. Only you can see it. You can use rough numbers, or skip." The same 4 parts, with picture cards and a number pad. She can choose "about" amounts with quick buttons (RM50, RM100, RM200, more). If money changes a lot from month to month: "Use a low month. Then a good month feels like a bonus."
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
   - she taps cost cards (ingredients, packaging, gas or electricity, transport, my time, other) and types an amount or picks a rough one;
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
7. **My price** (about 1 min). She sets her price and picks her strategy. The app saves her **price sheet** (cost per item, price, profit per item, strategy, bundle price if any). Her price fills in her Module 2 poster and practice shop; she can change it there.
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
10. **This week: the small jar challenge (4 weeks).** A card on Home with a 4-week calendar. She ticks each day she saves any amount. **Amounts are optional:** she can tick only, or add how much she saved; if she adds amounts, the card shows a private total. Missed days are not shown as failures ("Every tick counts. Start again any day.").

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

   **What to do:** don't borrow from them; don't send your card or photos. Licensed moneylenders can be checked on the KPKT (Ministry of Local Government Development) licence check (TODO: add the official i-Kredit link after checking). If someone threatens you, you are in danger: call **999**. For scams, call **997**. TODO: check with CSB what learners should do and who they can contact first.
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

## 6. Module 6: Business Skills and Marketing (learner name: My business)

Outline only. Write the step-by-step detail, in the same format as Module 1, when this module is designed. This is module 4 in the app; the manual numbers it Module 5 in the session pages and Module 6 in its overview table.

| Lesson | Manual session | Old lessons merged | At-home tasks | Output |
|---|---|---|---|---|
| 6.1 What is a business? | S1 What is a business? | 6.1, 6.2 | Watch a 2-minute story about a neighbour who sells something, and name the five parts: product, customer, price, cost, marketing. Then a swipe game: decide whether each idea is good or bad and see why (too many sellers nearby, needs equipment I don't have, customers can't reach me). | 5-part card, game score |
| 6.2 My customers and competition | S3 Market mapping | 6.3, 6.4 | Plan the 3 questions to ask customers, and ask the first person now if she can (skippable). Look at 2 sellers of something similar: what do they do well, and what's missing? **This week:** ask 3 people what they would buy and what they would pay, and record voice notes. | Comparison card; 3 voice notes |
| 6.3 My plan and my posts | S2 Simple business plan; S3 Marketing strategy planning | 6.5, 6.6 | Start from your favourite idea in lesson 1.2 and fill in 5 boxes (product, customer, price, cost, marketing) on paper or in the app (Example A). Then a game: which of two posts would you tap? Then plan one week of posts. | One-page plan, post calendar |
| 6.4 My pitch | S4 Sales pitch and practice | 6.7, 6.8 | Hear the example pitch (Example D). Record a 60-second pitch, then a 2-minute version. **This week:** online market day; share your poster and pitch in the group, and vote on others' with a heart or a short voice note. | Pitch video, showcase |

The manual puts the business plan before market mapping. This outline puts customers first, so the plan can use what she learned from them.

**60-second pitch structure:** hook (a sentence that makes me look up), the need I solve, my product, my price, how to contact me. Keep it under 150 words.

## 7. Modules not yet covered in this draft

**Module 4 (Vocational Skills):** vocational skills can mostly be handled by short demonstration videos made with local trainers (a tailoring or food lesson recorded by CSB trainers is better than anything generic).

## 8. Worked examples library

Original examples written for the audience (fictional, illustrative numbers). Check with CSB and replace numbers with local prices.

### Example A: One-page business plan ("Mariam's Sambal")

- **What I sell:** homemade sambal in small jars, made fresh each week.
- **Who buys:** neighbours, families and working people who want a quick home-style meal.
- **Price:** RM12 per jar, RM33 for three.
- **Cost:** about RM7 per jar (ingredients, jar, label, gas, my time).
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

### Example F: Good plan vs weak plan (for the swipe game)

- **Good:** a clear product, a named customer group, a price that covers costs, a simple way to sell, a small first step.
- **Weak:** "I'll sell to everyone," no price, no idea what it costs, no way for customers to reach me.

## 9. Resource library (videos, guides and templates)

| Skill | Resource | Notes |
|---|---|---|
| Canva on a phone | [How to start designing from your phone](https://www.canva.com/design-school/resources/start-designing-from-your-phone) (Canva Design School) | About 2 minutes, beginner |
| Canva poster | [Designing your poster in Canva](https://www.canva.com/design-school/resources/designing-your-poster-in-canva) and [How to make a poster](https://www.canva.com/design-school/resources/how-to-make-a-poster) | About 7 and 5 minutes, beginner. Library only: lesson 2.3 uses the in-app poster maker since 21 December 2026 |
| WhatsApp Business | [Catalog guide and video](https://whatsappbusiness.com/resources/resource-library/whatsapp-business-app-resources/whatsapp-business-catalog), [Profile, catalog and greeting video](https://whatsappbusiness.com/resources/resource-library/how-to-create-an-ad-whatsapp-business-app/), [Onboarding plan](https://whatsappbusiness.com/resources/resource-library/onboarding-success-whatsapp-business-app/?lang=en_US) | Official; skip the ads part |
| Product photos | [Shopify's phone photography guide](https://www.shopify.com/blog/15163633-how-to-capture-high-quality-product-photos-with-your-smartphone), [Big Cartel's handmade product photo guide](https://www.bigcartel.com/resources/blog/article/how-to-take-product-photos) | Window light, backdrops, no flash |
| Facebook Marketplace | [Remitly's seller guide](https://www.remitly.com/blog/business/how-to-sell-on-facebook-marketplace/) | No vetted official video found, so it may be worth recording our own |
| Touch 'n Go (refugee ID) | [UNHCR Malaysia TNG eWallet page](https://help.unhcr.org/malaysia/assistance-and-support/tng-ewallet/) and [TNG Digital Handbook](https://support.tngdigital.com.my/hc/ms-my/article_attachments/41434928798489). App: [Google Play](https://play.google.com/store/apps/details?id=my.com.tngdigital.ewallet), [App Store](https://apps.apple.com/app/id1344696702) | Written steps with screens; make your own video. For UNHCR card or UC letter holders aged 12 and over; free to sign up. Download links are for the optional "Do it for real" in 3.4 (user decision, 21 December 2026). |
| Loan sharks | KPKT licence check for moneylenders (i-Kredit portal, i-KrediKom app; TODO: add the official link); police 999 if threatened; [Shady Sam](https://shadysam.com/) (US game, library only) | Unlicensed lenders are a police matter ([Bernama](https://bernama.com/en/news.php?id=2439180)). |
| Scams | [Semak Mule](https://semakmule.rmp.gov.my), [NSRC 997 page](https://www.malaysia.gov.my/en/topics/nsrc-997-hotline), [UNHCR Malaysia: beware of scams](https://help.unhcr.org/malaysia/support/beware-of-scams/) | The government page lists 997 as open 24 hours, daily (checked 21 December 2026). UNHCR says all its services are free. |
| Screenshots | [Android help](https://support.google.com/android/answer/9075928), [iPhone help](https://support.apple.com/102616) | Lesson 2.1 |
| WhatsApp privacy | [Chat Lock (Android)](https://whatsapp.com/faq/en/android/28000010), [One number in one app at a time](https://faq.whatsapp.com/663543925287107/) | Lessons 2.1 and 2.2 |
| App downloads | WhatsApp Business: [Google Play](https://play.google.com/store/apps/details?id=com.whatsapp.w4b), [App Store](https://apps.apple.com/app/id1386412985). Facebook: [Google Play](https://play.google.com/store/apps/details?id=com.facebook.katana), [App Store](https://apps.apple.com/app/id284882215) | "Do it for real" buttons in 2.2 and 2.4 |
| AI image apps | [ChatGPT](https://chatgpt.com), [Gemini](https://gemini.google.com) | Optional in 2.3. Need data and usually a sign-in. Check terms for selling use with CSB. |
| One-page plans | [Fit Small Business: home bakery plan](https://cdn.fitsmallbusiness.com/FSB-Home-Bakery-Business-Plan-78961ac4.pdf), [SCORE template](https://www.score.org/resource/template/one-page-business-plan-template), [Homebase examples](https://joinhomebase.com/blog/one-page-business-plan/) | US-based; use as format inspiration only |
| Refugee livelihoods and rights | [refugeemalaysia.org: livelihoods](https://refugeemalaysia.org/support/livelihoods/) | Link in the know-your-rights lesson |
