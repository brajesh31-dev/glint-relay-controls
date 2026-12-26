# Architecture

## Runtime boundary

```mermaid
flowchart LR
  A[Keyboard or pointer] --> B[Native control]
  B --> C[Validated component state]
  C --> D[Inline shadow DOM and CSS]
  C --> E[ElementInternals form value]
  C --> F[Input/change or documented local event]
  D --> G[Optical motion and artwork]
```

Every custom element lives in a single module under `controls/`. Its name matches its filename and catalog slug. The runtime module defines a custom element, attaches an open shadow root, and owns state and styling. There is no shared runtime, remote font, artwork request, framework, analytics, or music. The catalog and gallery are examples only, not dependencies.

The package exports map supports importing one component from the umbrella package. Individual packages contain their corresponding JavaScript module and license. Both forms use the exact same source bytes.

## State and forms

Controls are form-associated custom elements. Values are stored independently of visual transitions. For example, the switch is an on/off string, range controls return a number exposed as a form string, multi-selection controls expose serialized local data, and file pickers expose local `File` objects where appropriate. Inputs generally emit bubbling, composed `input` and `change` events; action controls additionally emit their documented local events. Raw DOM input is not sent to a server.

```js
import '@brajesh31-dev/glint-relay-switch';
const control = document.querySelector('glint-relay-switch');
control.addEventListener('change', () => console.log(control.value));
```

Components support form reset and disabled state; refer to the individual source for precise behavior and accepted values. A visual state is not treated as proof of an external operation. For example, downloads report a requested download, and clipboard copy reports success only after the Clipboard API resolves.

## Interactive gallery and tests

The gallery loads the component catalog and uses an independent standalone demo per control. The demo exposes its actual form value and a reset button. Pages copies the source and catalog into a static artifact deployed by GitHub Actions. No runtime build or service worker is required.

The browser tests visit each demo, exercise the real controls, test form reset, and assert no external requests, horizontal overflow, or uncaught errors. Tests run separately with three viewport widths and two motion preferences. Packaging installs the individual and umbrella archives offline, checking module bytes against the repository sources.
