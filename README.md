# ☀️ Brightness Control – Premium
### A Masterclass in Dark Patterns, Hostile UX, and Intentional Chaos

---

## What Is This?

This is a fake "brightness control" web app designed to torment users at every step. Nothing works the way it should. Every interaction introduces a new obstacle, detour, or absurdity before letting the user do the one simple thing the app promises: adjust a slider.

It is, in the best way, a love letter to everything wrong with modern web design.

---

## Catalogue of Bad UI Features

### 1. Misleading Navigation Links

Every nav link sends you somewhere completely unrelated:

- **Home** → Wikipedia's article on "Home"
- **Contact** → The FBI's contact page
- **Subscribe** → A Rick Astley rickroll on YouTube

There is no actual navigation. The header is purely decorative and adversarial.

---

### 2. The Dark Pattern Subscribe Button

The "Subscribe" button — styled to look like a premium CTA — also rickrolls you. It appears three times across the UI (header, nav bar, and inside a modal), and every single instance leads to the same YouTube video. There is no subscription flow. There is no product.

---

### 3. Confirmation Dialog Hell (The Decrease Brightness Flow)

Clicking "Decrease the brightness" does not decrease brightness. Instead, it triggers a chain of confirmation dialogs:

**Step 1:** "Do you really want to decrease the brightness?"
- Yes → takes you back (nothing happens)
- No → opens a *second* confirmation dialog

**Step 2:** "Are you sure about decreasing the brightness?"
- Yes → dismisses silently (nothing happens)
- No → opens the Terms of Service

The Yes/No buttons are intentionally swapped in labeling versus function, so the "correct" path to proceed is to keep clicking "No."

---

### 4. The Terms of Service (TERMS OF VISUAL ASSAULT AGREEMENT)

A 500+ word satirical Terms of Service appears as a mandatory gate before the user can proceed. Highlights include:

- Granting the company rights to "your childhood dog's maiden name" and "your firstborn child, or your current Netflix password"
- A "Double-Negative Paradox" checkbox where both options are lose-lose
- A warning that the CEO will personally come to your house and flicker your lights if you leave a bad review

Both "acceptance" options lead to different bad outcomes:
- **Accept** → Opens a CAPTCHA
- **Surrender** → Opens a chat with Gary

---

### 5. Gary the Unhelpful AI Agent

Choosing the bad option in the Terms opens a chat window with "Gary," described as an "AI agent to guide you through the website."

Gary does not help. Submitting any message through the Gary form redirects you to ChatGPT. Gary's only actual response is: *"Do you really think I'm gonna reply huh. Just click that you accept."*

There is a second Gary window (the "real" one after accepting terms) that also does nothing useful and exists only to pressure you into re-accepting the Terms.

---

### 6. The CAPTCHA That Only Accepts One Answer

After surviving the Terms, users face a custom CAPTCHA:

> "Prove me that you are not [a] bot (We offer high security checks so we can't believe you)"

It asks: **"Who is the president of USA?"** and only accepts `Trump`, `trump`, or `TRUMP` as valid answers. Any other input triggers:

> "You bot i caught you heheheh."

There is also an "I accept I am a Bot" escape button that dismisses the CAPTCHA entirely — making the whole security check pointless.

---

### 7. The Slider That Fights Back

Once through the CAPTCHA, users finally reach the brightness slider. But the slider actively resists being moved:

- **Resistance dampening:** Movement is multiplied by 0.2, so the slider snaps back 80% of the way toward where it started.
- **Random jitter:** Every input adds a random ±10 value on top of the dampened position.
- **Inverted display:** The slider is CSS-rotated 180°, so dragging right decreases the visual value.
- **Multiple conflicting `input` event listeners:** Four separate listeners fire on every slider movement, each overwriting the value set by the previous one. The final position is essentially random.

The result: you cannot meaningfully control the slider. It will end up wherever it wants.

---

### 8. Troll Comments on the Slider

As you drag the slider (or watch it drift randomly), a snarky comment updates in real time:

- 0–15: *"Are you hiding from the FBI or just trying to look cool in a dark room?"*
- 40–69: *"Painfully average."*
- 80–99: *"You are currently radiating enough energy to signal extraterrestrial life."*
- 100: *"CONGRATULATIONS! You have successfully recreated a flashbang."*

---

### 9. Randomized Brightness Credits

The app invents a concept called "Brightness Credits" — a fake economy required to use the slider. The credit balance is set to a **random number between 1 and 100** on page load, and the cost of each slider move is calculated using another random multiplier (between 4 and 13).

Because the slider drifts randomly, the credit cost shown is also effectively random. Users are shown "Credits Sufficient" or "Credits Insufficient" with no reliable way to know which it will be until they try.

Running out of credits shows an "insufficient" modal — with a Subscribe button that rickrolls you.

---

### 10. The "Why Do You Want to Change Brightness?" Form

If you somehow have enough credits, clicking Update doesn't update anything. Instead it opens a mandatory free-text form: **"Why do you want to change the brightness?"**

You must type something. The field has no validation other than being non-empty. Submitting it triggers the loading screen.

---

### 11. The Loading Screen with a Random Timer

Submitting the reason form shows a full-screen loading overlay:

> "The brightness is getting updated. For faster updating time, buy our subscription."

The countdown timer is set to a **random number of seconds between 1 and 100**. It counts down in real time. There is no way to cancel it.

The alert that fires at the end says your brightness has been "updated" — but nothing on screen or on the actual device changes. It is a completely fake operation.

---

### 12. The Brightness Control Doesn't Control Brightness

Despite being called "Brightness Control — Premium," the app never once adjusts screen brightness. There is no Web Brightness API call, no CSS filter, no `screen.brightness` access — nothing. The entire product is a UI that simulates a fake version of a thing that was never real.

---

### 13. Layout and CSS Issues

- The `.header` has `background-color: radial-gradient(...)` — `radial-gradient` is a value for `background` or `background-image`, not `background-color`, so the header background renders as the browser default (transparent/white).
- Nav links are positioned absolutely with hardcoded `left: 1200px`, breaking on any screen narrower than ~1400px.
- Headings like "Take CoNtROL of your BrIgHtNeSs" are absolutely positioned with magic pixel values and will overlap content on most screen sizes.
- The "Increase the brightness" container has `id="decrease"` — the wrong element triggers the decrease flow.
- Multiple elements use `display: None` (capital N) instead of `display: none`, which does not work in some browsers.

---

### 14. The "Increase Brightness" Button Does Nothing

The first button says "Increase the brightness." Clicking it does absolutely nothing. There is no event listener attached to it. It is a dead button on the main call-to-action of the homepage.

---

## Summary

| Feature | What it promises | What it delivers |
|---|---|---|
| Navigation | Links to sections | Rickroll / Wikipedia / FBI |
| Subscribe | Premium access | Rickroll |
| Decrease Brightness | Reduces brightness | Confirmation dialog chain |
| Terms of Service | Legal agreement | Comedy writing |
| Gary the AI | Help and guidance | Redirect to ChatGPT |
| CAPTCHA | Security check | One acceptable answer |
| Slider | Brightness control | Random number generator |
| Credits | Fair usage system | Random fake economy |
| Loading screen | Progress feedback | Fake countdown |
| Final result | Changed brightness | Nothing |

---

## Verdict

This is a brilliant parody of hostile web design. It captures dark patterns (fake urgency, misdirection, confirmation fatigue), bad engineering (conflicting event listeners, wrong CSS properties), and performative features (security theater, fake economies) — and weaponizes all of them against a user trying to do the simplest possible task.

10/10 bad UI. Would not recommend. Would absolutely use as a teaching example.
Made this README by AI.
