# ✦ Glint Relay Controls

**Light in motion.** 145 original standalone UI controls with cel-inspired optical animation. Every control is one JavaScript module: native input state, inline CSS, original vector artwork, reversible choreography and no runtime dependencies. The controls are individual building blocks rather than application templates.

[Live interactive gallery](https://brajesh31-dev.github.io/glint-relay-controls/) · [Source and packages](https://github.com/brajesh31-dev/glint-relay-controls) · [Install commands](docs/INSTALL.md) · [Choreography](docs/CHOREOGRAPHY.md)

| | Release design |
|---|---|
| Controls | 145 distinct reusable modules |
| Runtime | Standard custom elements and Shadow DOM |
| Dependencies | Zero at runtime, no external artwork or audio |
| Delivery | Static GitHub Pages via Actions; GitHub release archives and individual + umbrella GitHub Packages |
| Interaction | Native semantics, true form values, explicit local actions |
| Motion | State-controlled optical effects with reduced-motion handling |

## Contents

- [Quick start](#quick-start)
- [Control anatomy](#control-anatomy)
- [Component catalog](#component-catalog)
- [Verification](#verification)
- [Contributing and license](#contributing-and-license)

## Quick start

Copy the module directly or install the matching GitHub Packages package after the release is published. GitHub Packages requires the registry mapping and authentication appropriate to your account.

```
@brajesh31-dev:registry=https://npm.pkg.github.com
```

```bash
npm install @brajesh31-dev/glint-relay-switch
# or one umbrella package:
npm install @brajesh31-dev/glint-relay-controls
```

```html
<script type="module" src="./glint-relay-switch.js"></script>
<form id="preferences">
  <glint-relay-switch name="relay" label="Relay power"></glint-relay-switch>
  <button type="reset">Reset</button>
</form>
<script type="module">
  const form = document.querySelector('#preferences');
  form.addEventListener('change', () =>
    console.log(new FormData(form).get('relay')));
</script>
```

With a bundler or module-aware setup, import the component package directly:

```js
import '@brajesh31-dev/glint-relay-switch';
// Or an individual export from the umbrella:
import '@brajesh31-dev/glint-relay-controls/glint-prism-seek';
```

See [all 145 individual install commands](docs/INSTALL.md). The gallery is optional; individual controls work without it.

## Control anatomy

```mermaid
flowchart LR
  A[Pointer or keyboard] --> B[Native input]
  B --> C[Component state]
  C --> D[Form value and event]
  C --> E[Light choreography]
  E --> F[Reversal on state change]
```

Motion follows genuine state. A checkbox closes an optical energy path; a range refracts a beam at the actual value; a frame control seeks an exact pose. Draft/commit controls never report an external action, and file selection stays local. See [architecture](docs/ARCHITECTURE.md), [accessibility](docs/ACCESSIBILITY.md), and the complete [choreography matrix](docs/CHOREOGRAPHY.md).

## Component catalog

Each name opens its individually interactive hosted preview. Each JS link opens the single-file implementation. The gallery supports discovery without importing the whole runtime into an application.

### Actions and preferences (15)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 1 | [Relay Switch](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-relay-switch) | A crescent-energy thumb crosses the native track; the wake reverses with actual switch state. | [JS](controls/glint-relay-switch.js) |
| 2 | [Arc Clamp Checkbox](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-arc-clamp-checkbox) | Two energy paths close to form the selected check, then separate when cleared. | [JS](controls/glint-arc-clamp-checkbox.js) |
| 3 | [Prism Seek](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-prism-seek) | A traveling glass prism splits light at the exact native slider position. | [JS](controls/glint-prism-seek.js) |
| 4 | [Crescent Action Button](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-crescent-action-button) | A crescent blade pivots with a true native button activation; the impact cut is contained. | [JS](controls/glint-crescent-action-button.js) |
| 5 | [Charge Hold Button](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-charge-hold-button) | A 650 ms continuous hold charges the orbital ring, then release activates once. | [JS](controls/glint-charge-hold-button.js) |
| 6 | [Double Pulse Action](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-double-pulse-action) | Two distinct light pulses require two real presses within 900 ms. | [JS](controls/glint-double-pulse-action.js) |
| 7 | [Lens Press Toggle](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-lens-press-toggle) | Iris blades open around an illuminated core in response to actual pressed state. | [JS](controls/glint-lens-press-toggle.js) |
| 8 | [Spark Favorite](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-spark-favorite) | A restrained two-point spark accompanies the real favorite selection. | [JS](controls/glint-spark-favorite.js) |
| 9 | [Orbit Bookmark](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-orbit-bookmark) | An orbit dot completes half a turn as a real bookmark state settles. | [JS](controls/glint-orbit-bookmark.js) |
| 10 | [Mute Preference](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-mute-preference) | The light waves retract and a diagonal yellow beam marks actual local mute state. | [JS](controls/glint-mute-preference.js) |
| 11 | [Visibility Iris](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-visibility-iris) | Optical eyelids open as real slotted details are disclosed, then close in reverse. | [JS](controls/glint-visibility-iris.js) |
| 12 | [Lock Preference](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-lock-preference) | A shackle rotates closed with a light pulse on the actual local switch preference. | [JS](controls/glint-lock-preference.js) |
| 13 | [Rewind Action](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-rewind-action) | A light-trail arrow flips direction when local undo or redo is actually applied. | [JS](controls/glint-rewind-action.js) |
| 14 | [Keyboard Motion Preference](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-keyboard-motion-preference) | A keyboard lightning bolt shrinks as the actual local reduced-effects preference changes. | [JS](controls/glint-keyboard-motion-preference.js) |
| 15 | [Reset Lens](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-reset-lens) | A lens pupil scales with a native range and restores its actual default on command. | [JS](controls/glint-reset-lens.js) |

### Choices and selections (15)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 16 | [Lens Radio Group](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-lens-radio-group) | An optical selection ring moves beneath the exact native radio. | [JS](controls/glint-lens-radio-group.js) |
| 17 | [Three-way Relay](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-three-way-relay) | A relay carrier travels between actual low, auto and high modes. | [JS](controls/glint-three-way-relay.js) |
| 18 | [Segmented Spectrum](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-segmented-spectrum) | A chromatic light sweep moves between real color-treatment choices. | [JS](controls/glint-segmented-spectrum.js) |
| 19 | [Dropdown Beam](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-dropdown-beam) | The optical arrow pivots and a light beam unfolds real selection options. | [JS](controls/glint-dropdown-beam.js) |
| 20 | [Color Swatch Relay](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-color-swatch-relay) | A light ring travels between the chosen actual color swatches. | [JS](controls/glint-color-swatch-relay.js) |
| 21 | [Star Rating Burst](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-star-rating-burst) | A precise impact-burst ray tracks the true native star rating. | [JS](controls/glint-star-rating-burst.js) |
| 22 | [Fractional Rating](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-fractional-rating) | Half-filled native rating stars follow exact half-step input and a traveling light ray. | [JS](controls/glint-fractional-rating.js) |
| 23 | [Grid Position](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-grid-position) | A glint travels across the true nine-position anchor grid. | [JS](controls/glint-grid-position.js) |
| 24 | [Compass Choice](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-compass-choice) | The two-color needle pivots to an actual native direction selection. | [JS](controls/glint-compass-choice.js) |
| 25 | [Choice Tokens](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-choice-tokens) | Each selected light sigil rotates and brightens on a real independent choice. | [JS](controls/glint-choice-tokens.js) |
| 26 | [Select All Beam](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-select-all-beam) | A light beam extends to the true selected count and supports native mixed-state selection. | [JS](controls/glint-select-all-beam.js) |
| 27 | [Mixed-state Check](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-mixed-state-check) | Two light strokes join, retract or remain partial according to true three-state selection. | [JS](controls/glint-mixed-state-check.js) |
| 28 | [Option Chips](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-option-chips) | Light-layer chips gain a glowing inner point only when the actual native checkbox is selected. | [JS](controls/glint-option-chips.js) |
| 29 | [Category Filter](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-category-filter) | Actual local category selection filters the small sample list; matching shapes appear in a light sweep. | [JS](controls/glint-category-filter.js) |
| 30 | [Multi-select Counter](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-multi-select-counter) | Three luminous count cells track the bounded actual selection set, disabling unavailable options. | [JS](controls/glint-multi-select-counter.js) |

### Ranges and numerical controls (15)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 31 | [Step Interval](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-step-interval) | An optical carrier moves between exact five-second steps while the cells illuminate. | [JS](controls/glint-step-interval.js) |
| 32 | [Paired Bound Range](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-paired-bound-range) | A gradient light beam spans two independently constrained real bounds. | [JS](controls/glint-paired-bound-range.js) |
| 33 | [Hue Prism](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-hue-prism) | Refracted light rays adopt the actual native hue value. | [JS](controls/glint-hue-prism.js) |
| 34 | [Saturation Beam](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-saturation-beam) | Original diamond and light rays take the true saturation value. | [JS](controls/glint-saturation-beam.js) |
| 35 | [Lightness Range](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-lightness-range) | A cel-lit sphere brightens or darkens with the exact lightness value. | [JS](controls/glint-lightness-range.js) |
| 36 | [Opacity Shutter](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-opacity-shutter) | A real cel overlay changes transparency over a checkerboard at the selected opacity. | [JS](controls/glint-opacity-shutter.js) |
| 37 | [Contrast Slider](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-contrast-slider) | A real grayscale foreground changes against white with a computed WCAG contrast ratio. | [JS](controls/glint-contrast-slider.js) |
| 38 | [Zoom Lens](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-zoom-lens) | An original cel glint enlarges within an optical lens at the true magnification. | [JS](controls/glint-zoom-lens.js) |
| 39 | [Quantity Stepper](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-quantity-stepper) | Light packets rise and fall with the actual bounded quantity. | [JS](controls/glint-quantity-stepper.js) |
| 40 | [Coordinate Picker](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-coordinate-picker) | The actual two-axis crosshair moves under pointer or native slider input. | [JS](controls/glint-coordinate-picker.js) |
| 41 | [Angle Dial](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-angle-dial) | A light-tipped needle follows the actual angle selection. | [JS](controls/glint-angle-dial.js) |
| 42 | [Two-value Balance](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-two-value-balance) | A light beam tips with an actual conserved 100-point allocation. | [JS](controls/glint-two-value-balance.js) |
| 43 | [Volume Preference](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-volume-preference) | The speaker's optical waves appear in proportion to actual selected volume. | [JS](controls/glint-volume-preference.js) |
| 44 | [Speed Selector](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-speed-selector) | Choose a real playback rate; speed lines expand and contract with the choice. | [JS](controls/glint-speed-selector.js) |
| 45 | [Aspect Ratio Choice](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-aspect-ratio-choice) | An illustrated framing aperture changes with the selected aspect ratio. | [JS](controls/glint-aspect-ratio-choice.js) |

### Media and comparison (15)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 46 | [Prism Split Compare](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-prism-split-compare) | A true sliding before-and-after mask reveals two color grades of the same original vector artwork. | [JS](controls/glint-prism-split-compare.js) |
| 47 | [Frame Scrubber](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-frame-scrubber) | Scrub through twelve actual cel poses of a ball arcing across a stage. | [JS](controls/glint-frame-scrubber.js) |
| 48 | [Clip Start](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-clip-start) | Set a real start timestamp while the left editing blade trims a filmstrip. | [JS](controls/glint-clip-start.js) |
| 49 | [Clip End](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-clip-end) | A true ending timestamp trims the right side of an illustrated waveform. | [JS](controls/glint-clip-end.js) |
| 50 | [Frame Stepper](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-frame-stepper) | Advance or reverse an exact frame number with a rotating exposure iris. | [JS](controls/glint-frame-stepper.js) |
| 51 | [Play/Pause Motion](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-play-pause-motion) | A real pausable looping optical pulse, silent and idle until chosen. | [JS](controls/glint-play-pause-motion.js) |
| 52 | [Loop Preference](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-loop-preference) | Enable repeat playback; an optical arrow traces and closes the loop. | [JS](controls/glint-loop-preference.js) |
| 53 | [Playback Direction](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-playback-direction) | Choose actual forward or reverse playback; the entire motion arrow flips. | [JS](controls/glint-playback-direction.js) |
| 54 | [Timeline Zoom](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-timeline-zoom) | Adjust a real timeline scale; ruler labels express seconds per tick. | [JS](controls/glint-timeline-zoom.js) |
| 55 | [Subtitle Preference](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-subtitle-preference) | A genuine caption preference. The lower-third caption moves into the illustrated frame when enabled. | [JS](controls/glint-subtitle-preference.js) |
| 56 | [Image Fit Choice](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-image-fit-choice) | Set actual contain, cover or fill on an original portrait-format SVG preview. | [JS](controls/glint-image-fit-choice.js) |
| 57 | [Caption Position](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-caption-position) | Choose where captions sit; the original lower-third travels to the matching anchor. | [JS](controls/glint-caption-position.js) |
| 58 | [Color Layer Reveal](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-color-layer-reveal) | Toggle a distinct original color overlay independently of its matching ink outlines. | [JS](controls/glint-color-layer-reveal.js) |
| 59 | [Pan Position](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-pan-position) | Move a genuine horizontal panorama viewport with a native range. | [JS](controls/glint-pan-position.js) |
| 60 | [Focus Distance](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-focus-distance) | Set real optical focus plane and change blur across three scene depths. | [JS](controls/glint-focus-distance.js) |

### Navigation and disclosure (15)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 61 | [Accordion Iris](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-accordion-iris) | A real mutually exclusive disclosure control; each open panel rotates its optical iris. | [JS](controls/glint-accordion-iris.js) |
| 62 | [Disclosure Lens](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-disclosure-lens) | A single reusable disclosure of real specifications, using an enlarging magnifier. | [JS](controls/glint-disclosure-lens.js) |
| 63 | [Edge Drawer](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-edge-drawer) | A true modal side drawer with native focus containment and Escape close. | [JS](controls/glint-edge-drawer.js) |
| 64 | [Local Menu](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-local-menu) | A native keyboard-capable action menu that emits the selected action without executing it. | [JS](controls/glint-local-menu.js) |
| 65 | [Context Popover](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-context-popover) | Native contextual popover with light-dismiss, Escape and explicit Close. | [JS](controls/glint-context-popover.js) |
| 66 | [Focus Tooltip](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-focus-tooltip) | Reveal genuine keyboard guidance on focus, hover or explicit activation. | [JS](controls/glint-focus-tooltip.js) |
| 67 | [Page Flip](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-page-flip) | A miniature native previous/next control flips a two-sided original optical leaf. | [JS](controls/glint-page-flip.js) |
| 68 | [Carousel Rail](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-carousel-rail) | A real bounded 3-slide carousel with button and swipe selection. | [JS](controls/glint-carousel-rail.js) |
| 69 | [Breadcrumb Ray](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-breadcrumb-ray) | A local breadcrumb control emits path navigation events and shows its active path. | [JS](controls/glint-breadcrumb-ray.js) |
| 70 | [Jump to Top](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-jump-to-top) | A native jump button scrolls an actual local article viewport to its start. | [JS](controls/glint-jump-to-top.js) |
| 71 | [Step Progress](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-step-progress) | Select a real active step while the optical progress line tracks it. | [JS](controls/glint-step-progress.js) |
| 72 | [Tab Cut](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-tab-cut) | Accessible tabs with distinct real content panels and roving keyboard focus. | [JS](controls/glint-tab-cut.js) |
| 73 | [Section Index](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-section-index) | Select or scroll to a real local content section; the light index follows the current section. | [JS](controls/glint-section-index.js) |
| 74 | [Search Reveal](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-search-reveal) | A real expandable search input with actual form value and search event. | [JS](controls/glint-search-reveal.js) |
| 75 | [Modal Review](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-modal-review) | A native modal confirmation that records only the user's local decision. | [JS](controls/glint-modal-review.js) |

### Text and editing (15)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 76 | [Clear Input](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-clear-input) | A genuine editable field; clearing its content launches a light wipe and restores focus. | [JS](controls/glint-clear-input.js) |
| 77 | [Character Meter](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-character-meter) | A native length-constrained editable field with an exact character-unit meter. | [JS](controls/glint-character-meter.js) |
| 78 | [Textarea Grow](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-textarea-grow) | An actual multiline editor with capped auto-sizing and length indicator. | [JS](controls/glint-textarea-grow.js) |
| 79 | [Live Filter](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-live-filter) | A genuine case-insensitive live filter with matching local results and empty state. | [JS](controls/glint-live-filter.js) |
| 80 | [Tag Entry](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-tag-entry) | Add and remove real tags with duplicate rejection and an exact serialized form payload. | [JS](controls/glint-tag-entry.js) |
| 81 | [Label Commit](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-label-commit) | Keep a draft separate from the committed label; Apply and Discard have different effects. | [JS](controls/glint-label-commit.js) |
| 82 | [Number Commit](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-number-commit) | Commit only a valid integer between 0 and 100; the draft never changes the saved value until Apply. | [JS](controls/glint-number-commit.js) |
| 83 | [Password Iris](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-password-iris) | A real local password field with a reversible native visibility button. | [JS](controls/glint-password-iris.js) |
| 84 | [Email Validity](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-email-validity) | Native syntax validation with valid/invalid state and clear label; no external verification. | [JS](controls/glint-email-validity.js) |
| 85 | [Code Entry](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-code-entry) | One real six-digit numeric input with a six-cell visual representation; no code is sent anywhere. | [JS](controls/glint-code-entry.js) |
| 86 | [Date Selection](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-date-selection) | Native ISO date input and illustrated calendar date, with a fixed example-year range. | [JS](controls/glint-date-selection.js) |
| 87 | [Time Selection](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-time-selection) | Set a real local time; analog clock hands reflect the exact minute. | [JS](controls/glint-time-selection.js) |
| 88 | [Search Query](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-search-query) | Submit a real edited query, emitted as a local event without network calls. | [JS](controls/glint-search-query.js) |
| 89 | [Text Case](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-text-case) | Transform real editable text to original, lower or upper case, keeping the source unchanged. | [JS](controls/glint-text-case.js) |
| 90 | [Copy Text](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-copy-text) | Actual user-initiated browser clipboard copy with explicit success or unavailable state. | [JS](controls/glint-copy-text.js) |

### Files and local operations (10)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 91 | [File Picker](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-file-picker) | Choose an actual local file and inspect its name and byte size, without uploading anything. | [JS](controls/glint-file-picker.js) |
| 92 | [File Drop Target](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-file-drop-target) | Real local drag/drop or native browse. Exposes the selected File object without network transport. | [JS](controls/glint-file-drop-target.js) |
| 93 | [File Type Filter](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-file-type-filter) | Choose a real MIME accept string and preview matching sample file types. | [JS](controls/glint-file-type-filter.js) |
| 94 | [Filename Edit](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-filename-edit) | Edit a genuine filename basename without accessing disk; rejects invalid path characters and reserved names. | [JS](controls/glint-filename-edit.js) |
| 95 | [Local JSON Export](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-local-json-export) | Actual local Blob JSON export; the preview exactly matches downloaded bytes. | [JS](controls/glint-local-json-export.js) |
| 96 | [Local CSV Export](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-local-csv-export) | Actual local Blob CSV export, quoted cells and formula-prefix protection. | [JS](controls/glint-local-csv-export.js) |
| 97 | [Import Text](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-import-text) | Read a user-selected plain text file locally with size/type validation and real imported value. | [JS](controls/glint-import-text.js) |
| 98 | [Copy Structured Field](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-copy-structured-field) | Select one actual field from a local record and copy its precise value. | [JS](controls/glint-copy-structured-field.js) |
| 99 | [File Size Meter](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-file-size-meter) | Calculate actual selected file byte size against a 1 MiB limit. | [JS](controls/glint-file-size-meter.js) |
| 100 | [Selected File Remove](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-selected-file-remove) | Select actual local files and remove an individual file by its exact position; no upload. | [JS](controls/glint-selected-file-remove.js) |

### Time and counters (15)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 101 | [Countdown](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-countdown) | Monotonic pausable countdown with real selectable duration; silent until chosen. | [JS](controls/glint-countdown.js) |
| 102 | [Stopwatch](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-stopwatch) | Monotonic local stopwatch with true elapsed milliseconds and explicit pause and clear. | [JS](controls/glint-stopwatch.js) |
| 103 | [Interval Timer](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-interval-timer) | Real monotonic work/rest timer with explicit pause, skip and reset; no background autoplay. | [JS](controls/glint-interval-timer.js) |
| 104 | [Start Time](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-start-time) | Choose a valid schedule start; remaining duration before 17:00 is computed exactly. | [JS](controls/glint-start-time.js) |
| 105 | [End Time](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-end-time) | Choose a valid schedule end; elapsed duration after 09:00 is computed exactly. | [JS](controls/glint-end-time.js) |
| 106 | [Time Window](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-time-window) | Select a valid start/end pair with exact native time limits and minute duration. | [JS](controls/glint-time-window.js) |
| 107 | [Date Range](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-date-range) | Select an actual chronological date pair and calculate inclusive days. | [JS](controls/glint-date-range.js) |
| 108 | [Duration Stepper](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-duration-stepper) | A bounded native button stepper for exact 15-minute increments up to two hours. | [JS](controls/glint-duration-stepper.js) |
| 109 | [Month Stepper](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-month-stepper) | Select an exact year-month with valid year rollover and hard bounds. | [JS](controls/glint-month-stepper.js) |
| 110 | [Relative Day](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-relative-day) | Choose an exact day offset relative to a configurable reference date. | [JS](controls/glint-relative-day.js) |
| 111 | [Bounded Counter](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-bounded-counter) | A true signed counter bounded from -5 to +5, with centered visual fill. | [JS](controls/glint-bounded-counter.js) |
| 112 | [Increment Rate](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-increment-rate) | Choose a real numerical step and verify it against a bounded local counter. | [JS](controls/glint-increment-rate.js) |
| 113 | [Capacity Meter](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-capacity-meter) | Set actual occupied slots and compute available capacity from a fixed twelve-slot total. | [JS](controls/glint-capacity-meter.js) |
| 114 | [Remaining Allocation](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-remaining-allocation) | Allocate or return real tokens from a ten-token finite budget. | [JS](controls/glint-remaining-allocation.js) |
| 115 | [Percent Ring](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-percent-ring) | A true native percentage input projected onto an optical circular stroke. | [JS](controls/glint-percent-ring.js) |

### Feedback and explicit state (15)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 116 | [Local Toast](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-local-toast) | Show a genuine local acknowledgement with dismiss and timed expiry, no external action. | [JS](controls/glint-local-toast.js) |
| 117 | [Dismiss Notice](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-dismiss-notice) | Hide a real local informational notice and restore it using native controls. | [JS](controls/glint-dismiss-notice.js) |
| 118 | [Undo Dismissal](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-undo-dismissal) | Dismiss a local notice and restore the exact last removed item and position. | [JS](controls/glint-undo-dismissal.js) |
| 119 | [Status Light](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-status-light) | Select a real local status with corresponding light color and non-color label. | [JS](controls/glint-status-light.js) |
| 120 | [Linear Progress](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-linear-progress) | Actual adjustable progress value rendered with a native progress semantic. | [JS](controls/glint-linear-progress.js) |
| 121 | [Circular Progress](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-circular-progress) | A real completed-step value with native progress semantics and eight optical rays. | [JS](controls/glint-circular-progress.js) |
| 122 | [Milestone Progress](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-milestone-progress) | Three actual independent milestones, with exact completed count and serialized choices. | [JS](controls/glint-milestone-progress.js) |
| 123 | [Skeleton Preference](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-skeleton-preference) | Switch a real local preview between content and skeleton state; no fake fetch. | [JS](controls/glint-skeleton-preference.js) |
| 124 | [Retry Availability Control](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-retry-availability-control) | A genuine local retry-event button with a monotonic three-second cooldown, no network request. | [JS](controls/glint-retry-availability-control.js) |
| 125 | [Validation Message](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-validation-message) | Actual required identifier validation, with precise native form validity and readable feedback. | [JS](controls/glint-validation-message.js) |
| 126 | [Local Confirm](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-local-confirm) | A real inline review, confirm and cancel state machine without external action. | [JS](controls/glint-local-confirm.js) |
| 127 | [Undo Local Change](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-undo-local-change) | Actual LIFO change history for a local bounded integer, with exact undo. | [JS](controls/glint-undo-local-change.js) |
| 128 | [Confirmed Snapshot](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-confirmed-snapshot) | Confirm a real reviewed choice without later draft changes mutating the snapshot. | [JS](controls/glint-confirmed-snapshot.js) |
| 129 | [Draft Save](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-draft-save) | Explicit local-storage save, with no automatic persistence and truthful unavailable state. | [JS](controls/glint-draft-save.js) |
| 130 | [Draft Discard](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-draft-discard) | Restore a real edited draft to its original snapshot only on explicit discard. | [JS](controls/glint-draft-discard.js) |

### Ordering, keyboard and utilities (15)

| # | Control | Actual purpose | Source |
|---:|---|---|---|
| 131 | [Sort Direction](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-sort-direction) | Native sort toggle with an actual ascending/descending local dataset. | [JS](controls/glint-sort-direction.js) |
| 132 | [Stable Table Sort](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-stable-table-sort) | A true stable score sort preserving equal-key source order. | [JS](controls/glint-stable-table-sort.js) |
| 133 | [Sortable List](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-sortable-list) | Actual three-item local order, reversible through native move buttons or drag/drop. | [JS](controls/glint-sortable-list.js) |
| 134 | [Sortable Tokens](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-sortable-tokens) | Select an actual token and move it horizontally without changing its identity. | [JS](controls/glint-sortable-tokens.js) |
| 135 | [Selected Tray](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-selected-tray) | Real native multi-selection and independent removable tray of the exact selected options. | [JS](controls/glint-selected-tray.js) |
| 136 | [Filter Reset](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-filter-reset) | Actual independent filter checkbox selections with one explicit clear action. | [JS](controls/glint-filter-reset.js) |
| 137 | [Keyboard Shortcut Recorder](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-keyboard-shortcut-recorder) | Records a real focused keyboard combination as text without installing global hooks. | [JS](controls/glint-keyboard-shortcut-recorder.js) |
| 138 | [Layout Density](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-layout-density) | Select an actual spacing density and adjust real sample row padding and gap. | [JS](controls/glint-layout-density.js) |
| 139 | [Alignment Choice](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-alignment-choice) | Choose real CSS text alignment, reflected in the preview and optical marker. | [JS](controls/glint-alignment-choice.js) |
| 140 | [Border Radius](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-border-radius) | Choose an actual pixel border radius and change the literal sample shape. | [JS](controls/glint-border-radius.js) |
| 141 | [Text Size](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-text-size) | Set a real font size in pixels and see it applied to actual text. | [JS](controls/glint-text-size.js) |
| 142 | [Line Spacing](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-line-spacing) | Set actual CSS line-height and see real multiline text spacing. | [JS](controls/glint-line-spacing.js) |
| 143 | [Motion Strength](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-motion-strength) | Select real preview amplitude; motion only plays on explicit activation and honors reduced motion. | [JS](controls/glint-motion-strength.js) |
| 144 | [Theme Preference](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-theme-preference) | Actual light, dark or OS preference reflected in a local preview without changing the gallery. | [JS](controls/glint-theme-preference.js) |
| 145 | [Final Review](https://brajesh31-dev.github.io/glint-relay-controls/demo.html?control=glint-final-review) | An explicit local review gate where acknowledgment enables actual confirmation, with no external submission. | [JS](controls/glint-final-review.js) |

## Verification

Run the static and browser checks before contributing:

```bash
npm install --ignore-scripts
npx playwright install --with-deps --only-shell chromium
npm run check
npm test
npm run pack:release -- ./dist
```

Chromium automated testing covers 930px, 390px and 320px with normal and reduced-motion preferences, including form reset, the actual interaction state, no external requests, no page errors and no horizontal overflow. The release pipeline also checks development dependencies, archive installs, checksums and registry integrity. See [testing](docs/TESTING.md) and [release gates](docs/RELEASE.md).

## Contributing and license

[Contributing](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Notice](NOTICE.md) · [Changelog](CHANGELOG.md)

MIT licensed original code and motion art, Brajesh Kumar. The collection contains no protected franchise artwork, downloaded music, remote assets or runtime dependencies.
