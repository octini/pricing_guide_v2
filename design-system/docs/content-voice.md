# Content voice

This system sounds like warm paper on a quiet desk: **plain, direct, unhurried, quietly warm**. The same voice runs through marketing and product copy; tone shifts by context, but the words stay plain and the sentences stay short. This guide is the copy source of truth for agents. When shipped copy, a template, or a component demo disagrees with this guide, update the copy to match this guide, or update this guide in the same change.

## Voice

- **Plain**: use common words a grade 8 reader knows on sight. Prefer `use` to utilize or leverage, `help` to facilitate, and `start` to commence. Name the thing or the action, not a category or a claim.
- **Direct**: active voice, second person, verb first. Say what the reader can do now. One idea per sentence, and an average of 20 words or fewer per sentence across a passage.
- **Unhurried**: no urgency, no pressure, and no exclamation. Give the reader room to read. Short sentences are calm, not abrupt.
- **Quietly warm**: respectful and human, with no jokes in errors and no blame. The service owns failures, so write `We could not…` when the system failed, and never write copy that faults the reader. No hype, slang, idioms, emoji, or exclamation marks, and no over-apology for small faults. Warmth comes from clarity and restraint, not from exclamation or wordplay.

Proper names such as Trio + Punch and Alder & Ash keep their brand form. Sample names in templates, such as Harborline Bicycle Works, Fieldnote, and Tidewater Books, are labelled sample copy. Replace them with real names and real facts before publishing.

## Tone by context

| Context | Tone | Example |
|---|---|---|
| Marketing hero | Warm, confident, concrete | `Keep your bike on the road, not in the queue.` |
| Product UI | Steady, terse | `Save changes` |
| Forms and help | Precise, instructive | `Only if you prefer a call.` |
| Loading and success | Factual, brief | `Loading requests…` and `Changes saved` |
| Errors and warnings | Calm, exact cause and fix | `We could not save changes. Try again.` |
| Empty states | Neutral, situation and next step | `No requests match these filters` |
| Destructive confirmations | Plain, explicit consequence | `Delete 3 drafts? This cannot be undone.` |
| 404 and security | Helpful, serious | `Page not found` with three recovery paths |

## Mechanics

### Sentence case and punctuation

Use sentence case everywhere, with uppercase reserved for eyebrows and for proper names and brands, such as Trio + Punch and Alder & Ash. Never use ALL CAPS for emphasis. Spell an acronym out once, then use the short form after that.

Use no exclamation marks in UI or editorial copy. Use no terminal period on buttons, links, tabs, labels, legends, nav items, toasts, or most UI headings. Question marks are allowed on headings and titles that ask a question. A marketing or hero display heading may end with one deliberate period, as in `Warm paper, plum ink, and a little punch.`

Body sentences, help sentences, and form error messages take periods. Use the Unicode ellipsis `…` with no space before it, and never three dots. Write `Loading requests…`, not three dots and not a spaced form. Use the Oxford comma in lists, as in `Warm paper, plum ink, and a little punch.`

Use the em dash `—` only as a title separator, as in `Page not found — Alder & Ash`, and rarely as an editorial aside. Never use an em dash in labels, buttons, or errors. Use the en dash `–` for ranges, as in `2–3 days`.

Use the ampersand `&` only in proper names, such as `Alder & Ash`. Write `and` in prose and in labels everywhere else. Avoid slash constructions, stacked punctuation, and semicolon stacks. Use curly apostrophes and curly quotes in editorial copy. Straight apostrophes and straight quotes are fine in code and in string literals.

### Numbers, dates, and units

Use numerals for UI values, prices, dates, statistics, and steps. Spell out zero to nine only in running editorial narrative, and never in UI copy or prices. Do not start a sentence with a digit; rewrite the sentence or spell the word out in narrative prose.

Write dates as `December 18, 2026` and month with year as `December 2026`. Do not use ordinal dates, so write `December 18`, not the 18th form. Write time as `5:30 p.m.`, with a space before `p.m.`, lowercase letters, and periods.

Write prices as `$180` and `$1,500`. Add cents only when cents matter, as in `$180.50`. Use the locale currency symbol and grouping. Write percent as `40%` with no space. Write ranges with an en dash, as in `2–3 days`. Write units with a space, as in `2 kg`. Format phone numbers and addresses in the form local readers expect.

Keep consistent terms across the system: use `Sign in` and `Sign out`, write `Email address` rather than `Email` for the field label, and mark optional fields with the `(optional)` suffix in the label.

### Sentence style and contractions

Write in the active voice and the second person. Keep the average at 20 words or fewer per sentence, and target grade 8 reading level, which also supports WCAG 3.1.5 plain language. Use plain replacements: `use` not utilize or leverage, `help` not facilitate, and `start` not commence.

Avoid double negatives, gendered language, idioms, wordplay, and cultural references that a reader may not share. Do not add `please` or `thank you` clutter to controls or messages. Do not write `sorry` for a validation fault. Reserve an honest apology for a serious service failure only.

Contractions read naturally in editorial and marketing copy, as in `You're ready to publish.` Keep errors, status messages, and destructive consequences short and literal, as in `We could not sign you in with those details.` Do not mix `we` and `you` blame in one message. Name the failure from the service side and give the next step from the reader side.

Descriptive link text names the destination or the action, as in `View the request form`. Never use `Click here`, and never use `Learn more` on its own. Alt text describes the purpose or content of an image. Decorative images take empty alt text, and alt text never starts with the words image of.

### Localization readiness

Write complete sentences that a translator can carry over whole. Never build sentences by concatenation in code. Use clear placeholders with nouns, as in `[thing]`, so word order can change. Plan for plurals instead of adding a literal s to a word. Avoid idioms, wordplay, and cultural references for the same reason.

## Message formulas

### Errors and validation

Use this formula for errors: `[What happened]. [What to try next].` For field validation, use `Enter [thing].` or `Enter [thing] in [format].`, or `Choose [thing].` for a choice field. For a rule, use `[Thing] must be [constraint].`

Mirror the field label language in the message. Use sentence case and end validation messages with a period. Head the summary `There is a problem`, and keep the summary text and the inline text identical for each field. For a service failure, write `We could not [action]. [Next step].`

Keep jargon and error codes out of the main copy. Never blame the reader, and never use `Oops`, `invalid`, `please`, or `sorry` here.

Shipped validation messages include `Enter your name.`, `Enter your email address.`, `Enter an email address in the format name@example.com.`, `Enter your password.`, `Choose a topic.`, and `Enter a message about your project.` Shipped generic sign-in failure: `We could not sign you in with those details.`

### Empty states

Give the situation as the title, then why it happened or one next step in a body of two sentences or fewer, then one action. Add a second action only when two real paths exist. Keep first-run, no-results, and cleared-queue states separate. First run: `No requests yet` with a `New request` action. No results: `No requests match these filters` with `Clear filters`. Cleared queue: `Nothing to review` with a `Back to drafts` action. Never blame the reader for an empty result.

### Loading

Write `Loading [thing]…` with the Unicode ellipsis and no space before it. Shipped examples: `Loading requests…`, `Loading files…`, and `Loading page…`. Buttons keep their action label while loading, show a spinner, and set aria-busy. Never write `Please wait`, and never write three dots. Static skeletons pair with a visible loading status label, so the wait is named in words and not shown alone.

### Success

Write the past-tense outcome in four words or fewer, as in `Changes saved`, `Request received`, `Invite sent`, `File uploaded`, `Link copied`, and `Project archived`. Add one short next step only when the reader needs one. Never write `Success!`, never write hype, never show confetti, and never add an exclamation mark to a success message.

### Confirmations and destructive actions

Ask the consequence in the title, with the count or the object. Shipped forms: `Delete 3 drafts?`, `Discard changes?`, and `Archive 12 requests?` State the consequence and whether the action can be reversed in the body, as in `This cannot be undone.` and `Your edits will be lost.`

Repeat the verb in the confirm action, as in `Delete 3 drafts`, `Discard changes`, and `Archive 12 requests`. Cancel reads `Cancel` or `Keep editing`. Never use Yes, No, or OK. A danger label names the action in words. Never use an icon alone for a destructive action.

### Warnings and information

Make the title a fact or a risk: `Storage almost full`, `Session expired`, `Unsaved changes`, or `Update ready`. Put the next step in the body. A warning is not an error, so do not borrow error wording for a warning. Pair a visible status word with an icon, and never carry status by color alone.

### Not found pages

Title the page `Page not found`. Write a body of two or three sentences that names the likely causes and then the recovery paths. Make every recovery link descriptive. An optional small muted `Error 404` caption may sit below the actions.

Canonical sample body: `The page you asked for is not here. The address may have a typo, or the page may have moved. Go back to the home page, send a quote request, or check the project list.`

## Component copy

| Component | Canonical copy or rule |
|---|---|
| Button | Verb first, sentence case, usually three words or fewer: `Save changes`, `Sign in`, `Send request`, `Try again`, `Clear filters`, `Delete 3 drafts` |
| Link | Name the destination or action: `View the request form`. Never `Click here` or bare `Learn more` |
| Input | Persistent sentence-case label. Help is one sentence: `Only if you prefer a call.` Errors end with a period |
| Textarea | Help names what helps: `Size, quantity, wood species, and deadline help us quote faster.` |
| Select | Empty-value placeholder asks for the choice, as in `Choose a topic`. Help can read `Pick the closest match.` |
| Checkbox | Label names the choice in plain words. Help and errors link to the control and end with a period |
| RadioGroup | Legend is sentence case. Option labels parallel each other. One help or error line serves the group |
| Switch | Label names the setting, not the mechanics. Use only for settings that take effect at once |
| AuthForm | `Welcome back`, `All fields are required.`, summary `There is a problem`, shipped errors above, one generic sign-in failure |
| Alert | Title is a fact: `Storage almost full`, `Session expired`, `Unsaved changes`. Body gives the next step |
| Toast | Short outcome: `Changes saved`, `Copied to clipboard`. Error toast: `We could not send the invite. Check the email address and try again.` |
| EmptyState | Situation title, one next step, verb action: `No requests match these filters` with `Clear filters` |
| ErrorState | `We couldn’t load requests`, body `Check your connection and try again.`, action `Try again` |
| Table | Caption names the data: `Project requests`. Column headings use sentence case: `Estimate (CAD)`, `Due date` |
| Tooltip | Ten words or fewer, sentence case, no period. Plain help for one control, never essential content |
| Menu | Action labels in sentence case: `Export CSV`, `Print summary`, `Archive closed requests` |
| Tabs and Accordion | Plain sentence-case labels that match the content they open |
| Modal | Title asks the outcome, as in `Delete 3 drafts?` Body states the consequence |
| Badge | Visible status word, never color alone: `New`, `Quoted`, `Won`, `Closed` |
| Breadcrumbs | Labels match page titles exactly, in sentence case where the title is |
| Pagination | Component-managed accessible labels: `Previous page`, `Next page`, `Page 3`. Visible labels stay short |

## Page templates

### Homepage and marketing

Lead with a concrete subject and a place. The hero display headline names the outcome: `Keep your bike on the road, not in the queue.` Follow it with a one-sentence lede. Keep section headings plain and in sentence case. Give each section one primary action. Show real proof only, and label samples plainly, as in `Sample service prices` and `From a customer`. Never invent reviews, statistics, prices, or client names, and never present sample copy as proof. Replace sample facts with real facts before publishing.

### Content and articles

Use a descriptive title, as in `Publishing your first guide`. Open with a one-sentence lede. Table of contents labels match the sentence-case headings exactly. Metadata reads, for example, `Updated December 2026 · 6 minute read`. Introduce each figure, code block, and table with the outcome it supports. Links name their destination. Never use `Click here`.

### Forms

Keep labels persistent, visible, and in sentence case. Put `(optional)` inside the label, as in `Phone (optional)` and `Budget (optional)`. Keep help to one sentence, as in `Only if you prefer a call.` A placeholder shows an example, never a label: a required select starts with the empty-value placeholder `Choose a topic`. Show the note `Fields marked * are required. Optional fields are labelled (optional).`

On error, show the summary `There is a problem` with linked errors, and show identical inline errors under the fields. On success, show `Request received`. Offer a secondary path, as in `Email us instead`. A generic failure message never reveals which part of the input failed.

### Data lists

Title the page with a noun, as in `Project requests`. Label the toolbar in plain words: `Search requests`, `Status`, `Apply filters`, and `Clear filters`. Summarize the result in words, as in `Showing 6 of 42 requests · Page 2 of 7`. Render one state at a time: `Loading requests…` while loading, `No requests match these filters` when nothing matches, and `We couldn’t load requests` when the fetch fails. Keep status words visible in every row. Give destructive bulk actions a clear zero state. Row actions start with a verb.

### 404 and errors

Title the page `Page not found`. Name the likely causes in two or three sentences, then offer two or three recovery paths, as in `Go to the homepage`, `Request a quote`, `Project requests`, and `Email Alder & Ash`. A small muted `Error 404` caption is optional. Use no humor at this moment. The canonical sample body sits under Message formulas above. Keep the recovery links descriptive and keep the primary recovery path first.

### Auth

Greet the reader plainly with `Welcome back`. Use `Sign in` for the returning action and `Create account` for the new action. Label the fields `Email address` and `Password`. Show the note `All fields are required.` Head the error summary `There is a problem`, and use the shipped validation messages above. For a failed sign-in, show one generic message: `We could not sign you in with those details.` Never reveal whether the email address exists in the account system.

## AI-tell blocklist

Delete the phrases in the middle column. Write the plain form in the right column, or cut the sentence and name the concrete outcome.

| Category | Avoid | Write instead |
|---|---|---|
| Hype verbs | `unleash`, `elevate`, `supercharge`, `revolutionize`, `transform your workflow` | Name the concrete outcome for this reader |
| AI filler | `seamlessly`, `effortlessly`, `next-level`, `cutting-edge`, `game-changing`, `world-class`, `all-in-one solution` | A plain adjective or a verifiable fact |
| Cliché openers | `In today's fast-paced world`, `Whether you're a…`, `It's not just X, it's Y`, `Look no further`, `Ready to level up?`, `Say goodbye to` | Start with the subject or the outcome |
| Fake proof | `Trusted by thousands`, `Crafted with passion`, `Built for modern teams`, `Your journey starts here` | A real number or name, or delete the claim |
| Rude or vague errors | `Oops`, `Whoops`, `Uh oh`, `Something went wrong` alone, `Invalid input`, `Please enter`, `An error occurred`, `Please note` | Cause and fix, as in `Enter your email address.` |
| Filler links | `Click here`, `Learn more` alone | The destination or action, as in `View the request form` |
| Style tells | Emoji, rocket or star spam, ALL CAPS, exclamation stacks, em dash stacks, three dots, Title Case Everywhere, fake urgency | Sentence case, plain punctuation, no emoji, no pressure |
| Vague calls to action | `Get started`, `Explore` with no object | A specific action with its object, as in `Send request` |

Brand exceptions stay narrow. `Trio + Punch` keeps its brand form, the em dash `—` stays allowed as a title separator, and sample fictional names in templates stay labelled as samples until real copy replaces them. None of these exceptions licenses the phrases above in product copy.

## Copy bank

Copy these strings verbatim where the situation matches. Adapt the bracketed noun where a formula shows one, and keep the punctuation.

### Actions

`Save changes`, `Create account`, `Sign in`, `Send request`, `Request a quote`, `New request`, `Try again`, `Clear filters`, `View details`, `View project`, `Add [thing]`, `Edit [thing]`, `Delete [thing]`, `Discard changes`, `Keep editing`, `Copy link`, `Download [file]`, `Sign out`, `Email us`.

### Links

`Read the setup guide`, `View the request form`, `Go to the homepage`, `Project requests`, `Email Alder & Ash`.

### Labels and help

`Email address`, `Password`, `Full name`, `Phone (optional)`, `Topic`, `Message`, `Work email`. Help: `Only if you prefer a call.`, `Pick the closest match.`, `Size, quantity, wood species, and deadline help us quote faster.`

### Empty states

`No requests yet` — `New requests will appear here.` — `New request`.

`No requests match these filters` — `Try a different reference, client, or status.` — `Clear filters`.

`No files added` — `Add a file to share it with the team.` — `Add file`.

`Nothing to review` — `New drafts will appear here.` — `Back to drafts`.

`No pages match “[query]”` — `Check the spelling or try a shorter search.` — `Clear search`.

### Loading

`Loading requests…`, `Loading files…`, `Loading page…`, `Loading [thing]…`.

### Success

`Changes saved`, `Request received`, `Invite sent`, `File uploaded`, `Link copied`, `Project archived`.

### Errors

`Enter your name.`, `Enter your email address.`, `Enter an email address in the format name@example.com.`, `Enter your password.`, `Choose a topic.`, `Enter a message about your project.`, `We could not sign you in with those details.`, `We could not load requests. Check your connection and try again.`, `We could not save changes. Try again.`, `We could not send the email. Try again or email us directly.`

### Warnings and info

`Storage almost full` — next step names what to remove or review.

`Session expired` — next step asks the reader to sign in again.

`Unsaved changes` — next step asks the reader to save or discard.

`Update ready` — next step says when the update takes effect.

### Destructive confirmations

`Delete 3 drafts?` — `This cannot be undone.` — `Delete 3 drafts` — `Cancel`.

`Discard changes?` — `Your edits will be lost.` — `Discard changes` — `Keep editing`.

`Archive 12 requests?` — `Archived requests stay available in the archive.` — `Archive 12 requests` — `Cancel`.

`Remove team member?` — `This person will lose access at once.` — `Remove team member` — `Cancel`.

### 404 and recovery

`Page not found`, `Go to the homepage`, `Request a quote`, `Project requests`, `Email Alder & Ash`, `Error 404`. Body: `The page you asked for is not here. The address may have a typo, or the page may have moved. Go back to the home page, send a quote request, or check the project list.`

### Marketing lines

Eyebrow: `Portable design system`. Display headline: `Warm paper, plum ink, and a little punch.` Hero headline: `Keep your bike on the road, not in the queue.` Service headline samples stay labelled, as in `Sample service prices`. Sample proof stays labelled, as in `From a customer`. Call to action: `Send request`, `Request a quote`, `Email us`. Replace every sample name, price, quote, and statistic with a real fact before publishing, and remove the sample notice at that point.

## QA checklist

- [ ] Voice traits hold: plain, direct, unhurried, quietly warm
- [ ] Sentence case throughout, and no exclamation marks anywhere
- [ ] Buttons and links start with a verb and name their object
- [ ] Errors state the cause and the fix, with no blame or jargon
- [ ] Summary and inline error wording match exactly
- [ ] Empty states name the situation and offer one next step
- [ ] Loading states name the thing with the Unicode ellipsis
- [ ] Success messages stay to four words or fewer
- [ ] Destructive actions name the consequence and repeat the verb
- [ ] Numbers, dates, prices, and units follow the mechanics rules
- [ ] Links describe their destination and work out of context
- [ ] Blocklist phrases score zero hits in the new copy
- [ ] Copy bank strings match verbatim where the situation matches
- [ ] Sample notices, placeholder names, and dummy facts are removed
- [ ] Status carries a visible word and an icon, never color alone
- [ ] Read aloud comfortably at grade 8, with complete sentences for localization
