# EmpowerHER Online: Research Notes

Prepared 21 December 2026, before any design or build work.

This file keeps three kinds of information apart:

- **Part A: what the EmpowerHER Online Curriculum Draft says.** Taken from `curriculum.md` and the PDF "EmpowerHER Online: Curriculum Draft". Where the two versions differ, the difference is noted.
- **Part B: what the EmpowerHER Futures Trainer's Manual says.** Taken from the CSB trainer's manual (37 pages).
- **Part C: my guesses and interpretations.** Everything here is inference, not something either document states. Treat it as open questions to confirm with you or CSB.

Part D lists the gaps and contradictions I found between and within the documents.

---

> **Not used in the app (user decision, 22 December 2026):** this research names police and government contacts (999, NSRC 997, Semak Mule, KPKT licence checks). They stay here as research only. The app must not show them, because contact with the police is a risk for most CSB learners. See "Police and hotlines" in `curriculum.md`.

## What you asked for (my understanding of the brief)

From your message, not from the documents:

- Build the **EmpowerHER Online curriculum** (`curriculum.md` is the final version) as a working app, so that more women can take the EmpowerHER lessons from home.
- **Users:** refugee women in Malaysia from the Cahaya Surya Bakti (CSB) community. The focus is the **women in the community**, not CSB's students, who are more advanced.
- **English first.** Other languages (Malay first among them) come later.
- **A mobile-first web app**, built **offline-first**, structured cleanly so it can later be **wrapped as a native Android app**. A web app is chosen because it is easier to iterate on.
- **Accessible to a range of language and literacy levels:** many visuals, simple vocabulary, easy to use, encouraging.
- The trainer's manual is background: its facilitator tips, research basis and programme description can shape the app.
- This step is research only: no design and no build yet.

---

## Part A: What the EmpowerHER Online Curriculum Draft says

### A1. Purpose and audience

- It is the app version of CSB's EmpowerHER Futures programme.
- The body text plans Malay first, English second, built around simple words, pictures and audio so other languages can be added later. The note at the top of `curriculum.md` overrides this for v1: **English first, then Malay.**
- Learners are referred to as "she". They learn at home.

### A2. The lesson rhythm (every lesson, 10 to 15 minutes)

1. **Watch or listen:** 2 to 4 minutes, audio-first, captions on.
2. **Do:** a hands-on task at home with what she already has, or an interactive activity in the app.
3. **Show:** a photo, voice note or short video. Private by default; shared only if she wants.
4. **Feel:** one emoji tap: "How confident was I today?"

This keeps the manual's emoji feedback and reflection circle and builds confidence into every lesson.

### A3. The anchor project: the Business Kit

Each learner builds a kit, piece by piece, that she can use even if she never joins a group business:

| Module | Kit pieces |
|---|---|
| 1 | Skills and interests map, vision card, one personal goal and one income goal |
| 2 | Three product photos, a WhatsApp Business profile, a Canva poster |
| 3 | A price sheet and a simple budget |
| 6 | A one-page business plan and a 60-second recorded pitch |

### A4. Design rules (drawn from the manual's challenges)

- **Privacy:** most learners have their own phone, but some share with family. Every private task defaults to "keep this private", and there is a clear log-out. She is never made to type or say her story aloud to continue.
- **Data:** CSB reports most learners have no major connectivity problems. Keep videos short and compressed. Downloads and offline use are listed as **a later improvement** (see D1: your brief now makes offline-first a starting requirement).
- **Low literacy:** simple words, icons, voice narration and drag-and-drop on every screen. No task depends on reading a paragraph.
- **Trauma-informed:** every reflective task has a skip button and drawing as an alternative to writing. No prompt asks about the past directly.
- **Time:** each lesson fits into a child's nap or a pause in housework. Progress is never lost if she leaves halfway.
- **Language:** every instruction has audio. Text uses short, simple sentences that are easy to translate and voice.
- **Mixed digital skills:** most learners already use WhatsApp, social media and Google. Each digital lesson starts with a quick skill check, confident learners can skip ahead, and "show me again" is offered to everyone.

### A5. Things to consider while building

- **AI roleplay safety:** the app must (1) never ask for or store ID numbers, addresses or her story; (2) say plainly that AI can be wrong about prices, laws and money; (3) offer a no-AI version, a branching "choose your reply" game, for learners with no data or who prefer it.
- **Third-party videos:** most free tutorials are English, made for US or UK audiences, and app screens change often. The recommended fix is to record your own 60 to 90 second screen recordings with captions and voiceover. The section 9 resources are scripts and references, not finished lesson videos.

### A6. The four modules (32 lessons)

> **Superseded on 21 December 2026.** `curriculum.md` now has 4 lessons per module (16 in all). This table records the earlier 8-lessons-per-module version. See A10 for what changed.

**Module 1: Orientation and Confidence ("hope and opportunity")**
Goal: "I know my own skills and interests, I can see how they combine into something I could sell, and I know my first step."

| Lesson | Task | Output |
|---|---|---|
| 1.1 Welcome video | 2 to 3 minute welcome from a real mentor ("You don't need to be perfect. Today you do one small thing."), then a 20-second voice note: name and one thing she is good at | Voice note (private) |
| 1.2 Skills and interests map | Tap picture cards (cooking, sewing, caring for children, drawing, organising, fixing things, talking to people, using a phone); add her own by typing; optionally ask someone "What am I good at?" and record it (skippable) | Map (private) |
| 1.3 Where they overlap | Drag 2 or 3 cards into a circle to see ideas; tick what she has at home; title the idea; choose the most doable one this month | Three idea cards and one favourite |
| 1.4 Vision board | "If nothing stopped you, what would your life look like in 3 years?" On paper (then photograph) or in the app with text boxes and photos | Photo of board |
| 1.5 My two goals | Turn the vision and favourite idea into one personal and one income goal with sentence starters | Goal card |
| 1.6 Confidence meter | Slider from "not yet" to "yes" for 8 statements; repeat at the end of the course | Before and after chart |
| 1.7 Say it out loud | 30-second recording: "Hello, my name is ___. I make ___. The price is ___." Listen back, delete or keep | Practice recording (private) |
| 1.8 Practice conversations | Text or voice roleplay with an AI or scripted partner | Practice badge |

Supporting content:
- **Skills map prompts:** what I do well at home; what people ask me for help with; what I enjoy; languages I speak; who I know; what I already have.
- **Overlap examples:** cooking + phone + busy neighbours = weekly meal orders on WhatsApp; sewing + two languages = alterations for families who share those languages; drawing or neat handwriting + Canva = name labels and greeting cards. Each idea must be checked against what is safe and legal for her.
- **Goal sentence starters:** "In 3 months I want to ___. This week I will ___." / "I want to earn RM___ a month by selling ___ to ___." / "My first step is to ___."
- **Confidence statements (8):** I believe my voice matters. I have skills I can use to earn money. I am willing to try new things. I am not afraid of making mistakes. I can manage my own money. I can learn new skills. I am ready to take a first step. My future can be better.
- **Roleplay scenarios (5), each at three levels (friendly, unsure, tough):** unsure customer; customer wants RM7 for a RM10 item; complaint (too spicy, late); many orders at once; asking a supplier for a price.
- **Feedback card after every roleplay:** one thing you did well, then one thing to try next time, always in that order.
- **Phrasebank:** "Hello, welcome." "This is made fresh." "The price is RM___." "If you buy three, it is RM___." "Thank you for your order." "It will be ready on ___." "I'm sorry about that. I can replace it." Each with audio so she can say it back. Malay wording to be checked by a Malay speaker.

**Module 2: Digital Literacy for Life and Business**

| Lesson | Task | Output |
|---|---|---|
| 2.1 Skill check and privacy | Skill check (camera, gallery, WhatsApp, search); set a screen lock; hide chats; log out of apps. Confident learners skip basics | Checklist |
| 2.2 Stay safe online | Game: real message or scam? Warning signs: request for TAC, OTP or PIN; a rush to pay; payment to a personal account | Quiz score |
| 2.3 WhatsApp Business | Install and set up using a 5-day plan | Screenshot of profile |
| 2.4 Facebook page and selling | Set up a business page or profile, post one item; how Marketplace and local groups work; meet-up safety | Screenshot of first post |
| 2.5 Product photos | Whole product, close-up, in use | 3 photos |
| 2.6 Canva poster | Poster with product, price, contact | Downloaded poster |
| 2.7 AI as a helper | Ask a chatbot for a caption, name idea or translation; check it yourself | Saved caption |
| 2.8 Content challenge | Post 3 times in a week, answer one comment | 3 posts |

Supporting content:
- **WhatsApp Business 5-day plan:** Day 1 profile and photo; Day 2 greeting and away messages; Day 3 five quick replies (price, delivery, ingredients, location, payment); Day 4 labels; Day 5 top 5 to 10 products in the catalog.
- **Photo rules:** window light, never flash; no direct sun; plain background; white card to bounce light; whole, close-up and in-use shots.
- **Canva checklist:** start from a template; change the photo; only 3 pieces of text; download as PNG; check it reads on a small screen.
- **Safety notes:** Marketplace may be strict about homemade food, so teach groups and WhatsApp as the main route for food. Never publish a home address; use a pickup point. Meet buyers in public, in daytime, with someone. Check numbers and bank accounts on Semak Mule before sending money or goods. National Scam Response Centre: **997**.

**Module 3: Financial Literacy and Money Management**

| Lesson | Task | Output |
|---|---|---|
| 3.1 Needs vs wants | Drag picture cards into "need" and "want"; discuss one surprising card | Game score |
| 3.2 Household budget | Picture budget: money in, fixed costs, flexible costs, saving. "Practice family" option avoids real numbers | Budget card |
| 3.3 Good week, bad week | Plan for irregular income | Two-column plan |
| 3.4 Saving habit | 4-week "small jar" challenge; tick each day she saves any amount | Streak chart |
| 3.5 Price a product | Cost one item and choose a price | Price sheet |
| 3.6 Price strategies | Cost-plus, bundles, premium (handmade, halal-friendly), loyalty discounts | Pick a strategy |
| 3.7 Unfair lenders | Warning signs of loan sharks and scams; who to call | Red-flag checklist |
| 3.8 Digital payments | Practice wallet in the app first; optional real Touch 'n Go setup | Practice complete |

Supporting content:
- **Pricing formula:** ingredients + packaging + gas or electricity + a fair value for your time + profit = price per item.
- **Games to review:** Shady Sam (loan sharks, US-focused) and Play Money Magic. A local version mirroring illegal moneylending in Malaysia may work better.

**Module 6: Business Skills and Marketing**

| Lesson | Task | Output |
|---|---|---|
| 6.1 What is a business? | 2-minute story about a neighbour who sells something; name the five parts (product, customer, price, cost, marketing) | 5-part card |
| 6.2 Good idea or bad idea? | Swipe game with reasons (too many sellers nearby, needs equipment I don't have, customers can't reach me) | Game score |
| 6.3 Know your customer | Ask 3 people what they would buy and pay; voice notes | 3 voice notes |
| 6.4 Look at the competition | Compare 2 similar sellers | Comparison card |
| 6.5 One-page plan | From the favourite idea in 1.3, fill 5 boxes | One-page plan |
| 6.6 What catches the eye? | Game: which of two posts would you tap? Then plan a week of posts | Post calendar |
| 6.7 Your pitch | 60-second pitch, then a 2-minute version | Pitch video |
| 6.8 Online market day | Share poster and pitch in the group; vote with a heart or a short voice note | Showcase |

- **Pitch structure:** hook, the need, my product, my price, how to contact me. Under 150 words.

**Module 4 (Vocational Skills)** is not covered. The draft suggests short demonstration videos recorded with CSB's local trainers (tailoring, food).

### A7. Worked examples (fictional "Mariam's Sambal")

- **A. One-page plan:** homemade sambal; neighbours and working families; RM12 a jar or RM33 for three; cost about RM7 a jar; sold by WhatsApp catalog, poster and word of mouth, with pickup; goal 20 jars a week; first step 10 jars tested with 5 neighbours.
- **B. Cost sheet (10 jars):** ingredients 23 + 9, jars 20, labels 5, gas 3, her time 15 (3 hours at RM5) = RM75; RM7.50 cost per jar; RM12 price; RM4.50 profit.
- **C. Practice family budget:** in RM1,200 (husband's work) + RM240 (sambal); out rent 600, food 450, phone 60, transport 120, saving 50, emergencies 160.
- **D. 60-second pitch script** for Mariam.
- **E. WhatsApp messages:** promotion, order confirmation, complaint reply.
- **F. Good plan vs weak plan** for the swipe game.

Numbers are illustrative; CSB should replace them with local prices.

### A8. Resource library

Canva Design School (phone and poster videos), WhatsApp Business official guides, Shopify and Big Cartel photo guides, Remitly's Marketplace guide (no official video found), UNHCR Malaysia Touch 'n Go page and TNG handbook, Semak Mule and NSRC 997, one-page plan templates (US-based, format only), refugeemalaysia.org livelihoods.

### A9. Where the PDF and `curriculum.md` differ

`curriculum.md` is the newer, final version. Changes from the PDF:

| Item | PDF | `curriculum.md` (final) |
|---|---|---|
| Language order | Malay first | Note at top: English first for app v1 (body text still says Malay first) |
| "Do" beat | Task at home only | Task at home **or an interactive activity in the app** |
| 1.2 add own skills | By voice | By typing; asking another person is skippable |
| 1.3 | No title step | She titles her business idea |
| 1.4 vision board | Paper or a Canva template | Paper or built in the app (text boxes, photos) |
| 1.5 and 6.5 | Favourite idea "from 1.4" (a slip) | Correctly "from 1.3" |
| Safety rule references | "section 2a", "section 2b" | "the safety rules in `CLAUDE.md`" |

### A10. Restructure to 4 lessons per module (21 December 2026)

The 8 lessons per module took about a minute each in the app. With the user, `curriculum.md` was restructured into 4 lessons of 10 to 15 minutes per module, one for each session of the trainer's manual. Each lesson now has a recap, a placeholder video, 2 or 3 short tasks, Show and Feel, and some have a "This week" challenge.

Where the new Module 1 content comes from:

| New content | Source |
|---|---|
| Confidence meter moved into lesson 1.1 | Manual S1 (Confidence Line comes in the first session); it also makes the "before" score a true baseline |
| My safe space promises | Adapted from the manual's S1 group agreement ("What makes you feel safe?": respect, no judgment, confidentiality). The wording is new. |
| "Strengths people see in me" cards | Manual S2 strength mapping (patience, courage, faith); kindness, hard work and staying calm are new. The manual's personal timeline is left out, because the app must not ask about her past. |
| Idea check questions | Manual S3 "Identify your idea" steps and curriculum Example F; the 3 questions are new wording |
| First-step plan (when, and "if something stops me") | New. Based on the personal initiative training trial in Togo, where action-focused training raised women's profits by about 40% against about 5% for standard business training (World Bank, 2018). The barrier cards echo the manual's "Challenges and Barriers" statements, kept practical. |
| Example intro and sample lines in 1.4 | Curriculum Example A and the manual's role play 1 sample dialogue |
| Body language step | Manual S4 ("standing tall, eye contact") |
| Practice conversations all stay in 1.4 | User decision; the other modules do not repeat them |
| Module 3 order (pricing before saving) | Manual S9 to S12 |

Still to check with CSB: the safe-space and barrier wording, and what to say about which kinds of selling are safe and legal for refugees (a `TODO` in lesson 1.2).

### A11. Module 2 detail (21 December 2026)

Decisions with the user: "Practise here" in the app plus optional "Do it for real" with links to the real apps and official instructions; Facebook moved to lesson 2.4; an in-app poster maker, with an optional ChatGPT or Gemini prompt instead of Canva; WhatsApp Business taught with a warning about one number on one phone; screenshots added to 2.1; a short comments practice in 2.4.

| New content | Source |
|---|---|
| Seller scams: fake payment screenshot, "I paid too much, send it back" | Malaysian news reports, e.g. [The Star, Dec 2025](https://www.thestar.com.my/news/nation/2025/12/23/personal-shopper-duped-by-fake-payment-screencaps), [The Vibes](https://www.thevibes.com/articles/news/112870/trader-loses-rm780-in-online-payment-receipt-scam-at-local-supermarket), [TheSmartLocal](https://thesmartlocal.com/malaysia/mudah-buyer-scammer/) |
| Caller pretending to be police or bank | Police data: phone scams (including "Macau scams") were the largest category in 2025 ([Lowyat](https://www.lowyat.net/2025/375543/malaysians-lose-rm2-7-billion-from-online-scams-says-ccid/)) |
| UNHCR money scam | [UNHCR Malaysia: all services are free](https://help.unhcr.org/malaysia/support/beware-of-scams/) |
| 997 open 24 hours | [Government NSRC page](https://www.malaysia.gov.my/en/topics/nsrc-997-hotline); this settles the curriculum's earlier note on conflicting hours |
| One number in one app | [WhatsApp help](https://faq.whatsapp.com/663543925287107/) |
| Chat Lock | [WhatsApp help](https://whatsapp.com/faq/en/android/28000010), [WhatsApp blog](https://blog.whatsapp.com/introducing-secret-code-for-chat-lock?lang=en) |
| Screenshots | [Android help](https://support.google.com/android/answer/9075928), [iPhone help](https://support.apple.com/102616) |
| Safe photos (no children's faces, nothing that shows where you live, camera location off) | New, following the selling-safety rules in `CLAUDE.md` |

Still to check with CSB: what learners should do about WhatsApp Business and their number; whether free AI images may be used for selling (a tech site says ChatGPT's free images are non-commercial only; not confirmed on OpenAI's site); the official Facebook Help link for making a page.

### A12. Module 3 detail (21 December 2026)

Decisions with the user: the practice family first, then an optional private "my own plan" (3.1); saving ticks, with optional amounts (3.3); her 3.2 price fills in the Module 2 poster and practice shop; 3.4 shows the Touch 'n Go download links in an optional "Do it for real"; our own loan shark game instead of Shady Sam; the "two purses" rule added to 3.3. The user asked for real teaching points in every lesson, especially on pricing (strategies, examples, costs).

| New content | Source |
|---|---|
| Manual sessions 9 to 12 (sorting game, budget sheet, costing exercise, profit game, pricing role play RM10 vs RM7 with the "three for RM27" reply, why-save story, savings worksheet, Touch 'n Go demo and simulated sending) | Trainer's manual, Module 3 and the role plays in Module 1 |
| Two purses and paying yourself a fixed wage: simple rules of thumb improved business practices and record accuracy; standard accounting training had no significant effect; the effect was largest for those with the weakest starting skills | Drexler, Fischer and Schoar, "Keeping It Simple", AEJ: Applied Economics 2014 ([AEA](https://www.aeaweb.org/articles?id=10.1257/app.6.2.1), [J-PAL summary](https://www.povertyactionlab.org/evaluation/small-and-medium-enterprise-financing-and-mentoring-services-emerging-markets-dominican?lang=en)) |
| Naming the jar: a simple, unlockable box labelled for health raised health spending by 66%; labelling the money was enough | Dupas and Robinson, Kenya ([J-PAL](https://www.povertyactionlab.org/evaluation/constraints-saving-health-expenditures-kenya)) |
| Touch 'n Go for refugees: UNHCR card or UC letter valid 6 months, aged 12 and over; free; use your own details | [UNHCR Malaysia](https://help.unhcr.org/malaysia/assistance-and-support/tng-ewallet/), [FMT, Feb 2025](https://www.freemalaysiatoday.com/category/nation/2025/02/12/refugees-can-now-use-touch-n-go-e-wallet) |
| App IDs: Google Play `my.com.tngdigital.ewallet`, App Store id1344696702 | App Store listing; package name from APKMirror (the Play page itself was not checked) |
| Loan sharks are a police matter; licensed lenders can be checked through KPKT's i-Kredit portal and i-KrediKom app | [Bernama](https://bernama.com/en/news.php?id=2439180) and Malaysian news reports |
| Pricing strategies (cost plus, market, bundle, regular customer, premium, easy numbers) and the price checklist | Common small-business practice, written for this course with Mariam's numbers from Example B; not from an official source, so CSB should review |

Still to check with CSB: local prices in the examples; the hourly value of her time (Example B uses RM5); what to say in "Ask CSB" in the borrowing game and who learners should contact first; the official KPKT licence-check link; whether the Touch 'n Go rules are still current after the 2026 registration changes ([HRW, May 2026](https://www.hrw.org/news/2026/05/04/malaysia-new-refugee-registration-system-raises-concerns)).

Small change: Example C's "Husband's work" is now "Family member's work", because not every learner has a husband.

### A13. Module 4 redesign: "My first sales" (22 December 2026)

The user asked for a fresh idea, free from the manual and the draft. I offered 4 versions (A "My first sales", B "Grow together", C "Customers who come back", D "My path"). The user chose **Version A**, plus a **product card** and a **proud wall**; a **launch length slider** in weeks with a custom option (default 2 weeks); a pitch as **video if she is comfortable, voice note if not**; and "find work" moved to a later module.

| Idea | Source |
|---|---|
| Act, try, fix, try again (a small test and a real launch, not a written plan) | Personal initiative training in Togo: women's profits rose about 40% vs about 5% for classic training (see A10) |
| Learning with a friend raises business activity, most for women with restricted mobility (not chosen for v1, kept for later) | Field, Jayachandran, Pande and Rigol, "Friendship at Work", AEJ: Economic Policy 2016 ([NBER](https://www.nber.org/papers/w21093), [AEA summary](https://www.aeaweb.org/research/can-strong-peer-networks-gender-gap-entrepreneurship)) |
| Ask customers about what they did, not what they would do | "The Mom Test" by Rob Fitzpatrick ([summary](https://www.indiehackers.com/post/how-to-nail-customer-conversations-and-validate-your-business-idea-5-simple-steps-from-the-mom-test-e8eb0cccfe)); used in the follow-up and feedback questions |
| Refugees' right to work is limited to the informal sector; a conditional formal-work route came with the 2026 DPP registration; self-employment is unclear | [Bernama](https://bernama.com/en/bfokus/news.php?id=2601181), [SCMP](https://www.scmp.com/week-asia/economics/article/3374464/malaysian-plan-let-refugees-work-spurs-advocates-call-safeguards), [HRW, May 2026](https://www.hrw.org/news/2026/05/04/malaysia-new-refugee-registration-system-raises-concerns). So the manual's "register with SSM" step is left out, pending CSB advice. |
| Deposits for big orders, order tracking, saying no, keep-stop-try, quality and labels | Common small-business practice, written for this course; the manual's vocational sessions (peer testing, label design, quality checklist, cost again) |

Ideas kept for later: business buddy, selling calendar for Malaysia (Ramadan, Hari Raya, Deepavali, Chinese New Year, school start, weddings), selling through shops with a written agreement, group buying, teach-back and peer mentoring, the "find work" path.

Still to check with CSB: food hygiene guidance for home sellers; using the CSB logo on the certificate; what learners may legally do (business registration, the DPP rules).

---

## Part B: What the EmpowerHER Futures Trainer's Manual says

### B1. Programme background

- Prepared by **Pertubuhan Kebajikan Cahaya Surya Bakti (CSB)**.
- Adapted from three models: the **FIT (Financial Independence Training) Manual** by the DIESIS Network, **UN Women's Second Chance Education** programme, and the **Global Women's Empowerment Initiative**.
- Redesigned for refugees in Malaysia through: simplified multilingual content (**Malay, English, Rohingya, Burmese**) for low-literacy learners; peer-led learning via **Train-the-Trainer**; **trauma-informed** facilitation; hands-on, culturally relevant, **group-based entrepreneurship**.

### B2. Objectives and outcomes

- Empower refugee women **aged 18+ in Johor** through digital literacy, vocational training and entrepreneurship.
- Foster economic independence, financial literacy and gender equality; build a peer mentoring system.
- Expected: 20 participants trained; able to use digital tools (Facebook Marketplace, Canva, Blogspot), start small businesses or find work, manage money with Touch 'n Go; a mentor network; better confidence, leadership and social inclusion. Linked to SDGs 4, 5, 8 and 10.
- Focus beneficiaries: 20 women with **basic** language and digital literacy.

### B3. Challenges and mitigations named by the manual

| Challenge | Description |
|---|---|
| Language barriers | Varying literacy levels affect comprehension |
| Cultural norms | Gender roles or religious obligations may limit participation |
| Digital access | Limited internet or devices |
| Economic pressure | Income-earning may come before training |
| Security and mobility | Refugee status may restrict travel or public participation |

Mitigations: multilingual support and visuals with interpreters; planning with a refugee women's support group; no-cost participation (materials, stipends, internet support); flexible scheduling; **women-only safe spaces**; peer mentoring.

### B4. Delivery

- In person: 20 weekly sessions of 3.5 hours (Modules 1 to 4 and 6), then 8 ToT sessions, 3 months of mentoring, and a final showcase. Five phases across January to December 2026.
- 10 mentors are chosen for attendance, leadership and digital confidence; each co-facilitates 8 simplified sessions for new women.
- Business groups of 4 to 6 women (or individuals) receive a startup grant (see D5 for the conflicting amounts).
- Ends with a **community exhibition / market day** and certificate ceremony.

### B5. Module overview (manual's numbering)

1. Orientation and Confidence Building
2. Digital Literacy for Life and Business
3. Financial Literacy and Money Management
4. Vocational Skills Development
5. Train-the-Trainer
6. Business Skills and Marketing
7. Showcase and Community Launch

### B6. Session content that the online curriculum draws on

**Module 1**
- *Session 1, Welcome and Safe Space:* icebreaker "My Name and One Strength" (source of lesson 1.1); visual roadmap of the journey; group agreement ("What makes you feel safe?": respect, no judgment, confidentiality); Confidence Line activity; reflection circle.
- *Confidence Line:* stand along a line from "Yes" to "No" for statements. Tone: "There are no right or wrong answers." Close with "Confidence grows with practice. Today is one step forward." The manual lists 25 statements in five groups (self-confidence; working and earning; economic independence; challenges and barriers; aspirations). The online curriculum's 8 statements are drawn from these, leaving out the "challenges and barriers" group.
- *Session 2, My Story, My Strength:* personal timeline of 5 life moments and strength mapping. Facilitator note: **"Do NOT push trauma disclosure."** (The online curriculum drops the timeline entirely and forbids prompts about the past.)
- *Session 3, Vision and Goal Setting:* "If nothing stops you, what would your life look like in 3 years?"; vision board; SMART goals: 1 personal + 1 economic. Note: keep goals realistic (home-based income). Also includes a generic 11-step "start a business" guide (see D4).
- *Session 4, Communication:* body language, introducing yourself as a businesswoman, "This is my product." "The price is…". Seven roleplays with sample dialogue: selling to new customers; price negotiation (RM10 vs RM7, "if you buy three, I can offer them for RM27"); promoting on WhatsApp (sambal at RM12 a jar, delivery around Johor Bahru); complaints; pitching to friends (sewing business example); managing many orders; talking to suppliers.

**Module 2**
- Smartphone basics and safety (phone parts, internet, fake vs real messages, WhatsApp Business intro). Facilitator note: **"Many may share phones with family. Discuss privacy gently."**
- Facebook page, profile picture and bio, first product post (each participant posts one).
- "AI for Simple Design": branding, product poster, peer feedback. Note: pair stronger learners with beginners.
- Content creation: photos, captions, posting and commenting on each other's posts.

**Module 3**
- Needs vs wants sorting game and household budget. Note: **"Be sensitive — some may have unstable income."**
- Pricing: costing exercise, profit game, pricing roleplay.
- Saving and emergency planning: a story, a savings worksheet, sharing.
- Touch 'n Go: demo, practice sending a small amount (simulated if possible), safety discussion.

**Module 4 (vocational):** skill demo with hygiene briefing; full product and peer testing; packaging and labels; quality checklist and costing again. Adapted to tailoring, food or handicraft.

**Business module** (labelled Module 5 in the sessions section, Module 6 in the overview): what is a business and types of small business; the 5-part plan (product, customer, price, cost, marketing); market mapping (customer, competitors, marketing plan); a 2-minute pitch, pair practice and mock market day. Note: encourage supportive applause after each pitch.

### B7. Facilitator tips worth carrying into the app

- Model vulnerability first; use simple language; **affirm every response positively**.
- Don't overwhelm with information; **focus on hope and opportunity**.
- No judgment; emphasise the growth journey; participation is voluntary.
- Avoid sensitive or triggering statements; encourage, never force.
- Adapt language to the learner's level; use translation when needed.
- Roleplays: **start simple, then increase difficulty**; **positive feedback first**; let learners use their preferred language; **repeat** scenarios to build confidence.
- Pair stronger learners with beginners; supportive applause after pitches.

### B8. Assessment and evaluation

- Assessment across modules: observation checklist, weekly reflection circle, **emoji feedback forms**, product review, digital task completion, business plan draft.
- M&E plan: baseline survey, weekly emoji feedback, attendance tracking, trainer observation, midline review, peer training evaluation, business group monitoring, endline survey and focus groups, success stories (photo and audio), final review.

### B9. Sustainability plan

ToT model; **WhatsApp peer mentorship circles**; group-based enterprises; CSB premises as a community hub; **resource toolkit (soft or hard copy) in Malay or English** for independent learning after the project; local partnerships (NGOs, market vendors, microfinance); follow-up fundraising using success stories and data.

---

## Part C: My guesses and interpretations (not in either document)

### C1. About the learners

- The target women are likely at the lower end of the manual's "basic literacy" range: some may read English slowly or not at all, and English may be their third or fourth language after Rohingya, Burmese, Malay or another mother tongue. That makes **audio and pictures the primary channel and text the backup**, even in an English-first v1.
- They likely use mid- to low-end Android phones with limited storage, and some share phones. Prepaid data may be watched closely even if connectivity is "fine".
- Many will be mothers fitting learning around childcare and housework, so sessions will be short and often interrupted.
- Some will have experienced trauma, so the tone everywhere should be warm, never test-like, and never shaming (no "wrong!" buzzers, no red crosses, no failing grades).

### C2. About the product

- The app replaces the facilitator for most of the journey, so the manual's facilitator voice (positive first, hope-focused, no pressure) needs to be built into the copy, feedback cards and audio.
- "Progress is never lost" plus "offline-first" suggests saving every step on the device as she goes, with no account needed to start.
- Because phones may be shared, I expect we'll need an optional app lock (simple PIN or picture pattern), a nickname or avatar instead of her real name, and private items stored only on the device unless she chooses to share.
- Voice notes, photos and videos will fill a cheap phone quickly, so the app will likely need to keep media small and let her delete items easily.
- Some lessons happen in other apps (WhatsApp Business, Facebook, Canva, Touch 'n Go). The web app can only guide her step by step and let her mark the task done or attach a screenshot. It cannot check her work in those apps.
- Group features (6.8 online market day, "share in the group") imply either a backend or a hand-off to WhatsApp. Using the phone's share button to send to CSB's WhatsApp groups is the likely simplest v1, and it matches the manual's peer mentorship circles.
- The AI roleplay (1.8) and AI helper (2.7) need internet and a server holding an API key. The scripted "choose your reply" version can work fully offline, so it is probably the default for v1, with AI as an optional add-on.
- Lesson content (text, audio, images, quiz items) should be stored as data separate from screens, so English can be swapped for Malay, Rohingya or Burmese later without rewriting the app.
- For the Android wrap, a Progressive Web App (installable, service worker cache, on-device storage) that can later be packaged with a tool like Capacitor or a Trusted Web Activity seems the natural route. This is a technical guess to confirm at design stage.
- Audio narration for every screen is a large production job. For early iterations, recorded placeholders or device text-to-speech could stand in until CSB records real voices.
- CSB may want anonymous progress and emoji data for its M&E (B8). That would need explicit, simple consent and should never include private content.

### C3. About content safety and legal context

- Refugees in Malaysia generally cannot register a business with SSM or easily open a bank account, and their right to work is restricted. This is my understanding of the context, not stated in either document. The manual's generic 11-step business guide (SSM registration, business bank account, taxes) probably should **not** be carried into the app as written.
- Touch 'n Go has a route for UNHCR card holders (the curriculum's resource list points to a UNHCR page). The app should teach the practice wallet first and treat real setup as optional and guided.
- Example C's "husband's work" assumes a two-parent household. Some learners may be single heads of household or widowed, so the practice family may need to be more neutral or offer choices.
- Pictures need to show women who look like the learners (for example, women in hijab, South and Southeast Asian appearance, home kitchens) without showing real identifiable refugees.

---

## Part D: Gaps and contradictions to resolve

1. **Offline.** The curriculum says offline use is "a later improvement". Your brief makes offline-first a starting requirement. I'm following your brief.
2. **Language order.** `curriculum.md`'s top note says English first for v1; its body text (design rules, roleplay, phrasebank, videos) still says Malay first. Some content, like the phrasebank and "Harganya RM___", is about Malay as a selling language, so it may stay bilingual even in an English-first app.
3. **The "safety rules in `CLAUDE.md`" don't exist yet.** `curriculum.md` refers to them three times (idea checks in 1.3, Touch 'n Go in 3.8), but `CLAUDE.md` in the repository is empty. The PDF pointed to "section 2a/2b", which also don't exist. These rules need writing: what is safe and legal for refugee women to sell, how to handle money, and what the app must never ask for.
4. **Business registration advice.** The manual's step-by-step guide includes SSM registration, a business bank account and paying taxes. This may not apply to refugees (see C3) and isn't in the online curriculum.
5. **Startup grant amount.** The manual says AUD 250 per group in one place and AUD 350 per group or AUD 70 per individual in another. Not needed for v1 unless the app mentions grants.
6. **Module numbering.** The manual numbers the business module 6 in its overview and 5 in its session section. The curriculum follows the overview (Module 6), which leaves gaps (no 4, 5 or 7). Learners may find "Module 1, 2, 3, 6" confusing, so the app may need its own learner-facing names or numbers.
7. **Missing modules.** Module 4 (vocational) is not in the curriculum yet. Module 5 (ToT) and Module 7 (showcase) aren't either, though lesson 6.8 covers part of the showcase.
8. **A "know-your-rights lesson" is mentioned** in the resource library but doesn't exist in any module.
9. **Small number mismatches.** Example A says cost is "about RM7" a jar; Example B works out RM7.50. The manual's bundle is 3 for RM27 at RM10 each; the curriculum's is 3 for RM33 at RM12. Neither is wrong, but the app's examples should be consistent.
10. **Scam hotline hours.** The curriculum notes that NSRC 997's operating hours differ across sources and must be confirmed before teaching.
11. **Real mentor video and voices (1.1, 6.1, demonstration videos).** These need CSB to record content. Until then, the app needs placeholders.
12. **Group sharing (6.8) and "invite learners to share in the group".** No group exists inside the app. We need to decide whether this means CSB's WhatsApp groups or an in-app feature.
