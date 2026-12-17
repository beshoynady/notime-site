# Flow prompts: Events & Hospitality scenes

These scenes replace the weak line drawings on the Events page, which the owner rejected on 2026-12-15. Each scene gets one 8-second clip:
- **16:9** for desktop.
- **9:16** for mobile, if the free credits allow; otherwise I crop the 16:9.

## How to use this file

1. Open Flow and start a new project.
2. Choose **Text to video**. Copy the English prompt exactly as written: these tools understand English better.
3. Generate two or three tries per scene and keep the best one.
4. Download the clip (MP4) into `assets-inbox/flow/`, named with the scene number from the table, for example `ev-01-hall.mp4`.
5. Tell me when they're in, and I'll put them into the page: compressed, with a cover image, playing only when they scroll into view.

**Credit order:** if the free credits run out, do the scenes in table order. The first ones matter most.

## Rules for every clip

- **Mood only:** these clips show the idea of the service, not real NO TIME projects. They never go on Work or in the case studies.
- **No AI label:** no tag or caption saying how a clip was made.
- **No text, logos or brand names** in the frame. If one shows up, regenerate.
- **No real or famous people.** Faces must not be the subject; keep people mid-distance, from behind, or as hands at work.
- **Look:** warm and bright, matching the site:
  - cream, ivory, champagne and soft brown tones;
  - warm light;
  - no neon, no cold blue, no heavy gold.
- **Gulf setting:** guests and staff dress modestly and in a Gulf-appropriate way: kandura, abaya, formal suits, staff uniforms.

Add this line to the end of **every** prompt:

> Warm cinematic lighting, cream and ivory walls, champagne and soft brown palette, shallow depth of field, smooth slow camera movement, photorealistic, high detail, no text, no logos, no visible brand names.

## The scenes

| # | File name | Where it goes on the page | Replaces |
|---|---|---|---|
| 01 | `ev-01-hall.mp4` | Top film: «كل التفاصيل جاهزة قبل وصول أول ضيف» | The drawn hall |
| 02 | `ev-02-conference.mp4` | المؤتمرات والقمم | The chairs drawing |
| 03 | `ev-03-launch.mp4` | إطلاق المنتجات وتفعيل العلامات | The plinth and cloth drawing |
| 04 | `ev-04-stage.mp4` | الإنتاج الفني والتقني للمسرح | Beams over a photo |
| 05 | `ev-05-exhibition.mp4` | المعارض والأجنحة | Optional, the real photos are already good |
| 06 | `ev-06-majlis.mp4` | الضيافة والمجالس التراثية | Optional, the real photos are already good |

### 01 — The hall, before the first guest

> Time-lapse inside a luxurious ballroom in Dubai, seen from a high corner. The room starts empty with bare round tables. An events team in dark uniforms moves quickly: white tablecloths are spread, chairs with cream covers are placed, low floral centrepieces of white roses and pampas grass are set, candles are lit one by one, and crystal chandeliers fade up from dim to warm. The camera slowly pushes in as the room becomes fully set. The final seconds hold on the finished, glowing hall, still empty, waiting for guests.

### 02 — Conference and summit

> A modern conference hall in Dubai fills with delegates in formal suits and kanduras, walking in and taking their seats in neat rows. On stage, a wide LED screen shows soft abstract warm gradients, a podium waits at one side, and stage lights warm up. Camera glides slowly from the back of the hall toward the stage over the heads of the audience. Calm, organised, premium atmosphere.

### 03 — Product launch reveal

> A dark-cream launch stage with a single plinth covered by an ivory silk cloth. Spotlights sweep in and converge on the plinth, then the cloth is pulled away in one smooth motion and floats down, revealing a sleek abstract sculptural product with no branding. Soft sparkles of warm light drift in the air. Guests at the front, seen from behind, lift their phones to film. Slow push-in, cinematic.

### 04 — Stage and technical production

> Backstage and stage during a technical rehearsal in a large event venue. Technicians in black rig moving-head lights on a truss, warm beams sweep through light haze, an LED wall powers on behind the stage, and a sound engineer adjusts faders on a mixing desk in the foreground, hands only. Camera moves slowly from the mixing desk toward the stage. Professional, precise, warm stage lighting.

### 05 — Exhibition stand

> Time-lapse of an exhibition stand being built in a large expo hall: wall panels in cream and wood are raised, lighting is fitted, product displays are arranged. Then the hall opens and visitors in business attire walk up to the finished stand and talk with staff. Slow lateral camera move. Bright, clean, premium.

### 06 — Heritage majlis hospitality

> An Emirati heritage majlis tent at dusk with low cushioned seating, woven rugs and brass lanterns glowing. A host in a white kandura pours Arabic coffee from a brass dallah into small cups held on a tray, dates arranged nearby. Camera slowly circles the seating area. Warm, welcoming, authentic hospitality, soft lantern light.

## If a clip looks wrong

Add one short correction to the end of the prompt and regenerate. Examples:
- "slower camera movement";
- "fewer people, more focus on the table details";
- "warmer and brighter, less contrast";
- "no faces in close-up".

If the image tool in Flow (or ChatGPT) works better than video for a scene, a still image is fine. I'll add the movement in code (slow zoom and light sweep). Still images go in the same folder, named `ev-0N-….jpg`.
