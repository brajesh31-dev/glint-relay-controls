# Glint Relay Controls

**Light in motion.** A design-led library of original light-based cel-animation controls. Each interactive control is one self-contained JavaScript module, using native form state, inline vector art and reversible movement. No framework, no remote assets, no runtime dependencies.

[Live gallery](https://brajesh31-dev.github.io/glint-relay-controls/) · [Install](docs/INSTALL.md) · [Choreography](docs/CHOREOGRAPHY.md)

## First three controls

| Control | Actual purpose | Motion mechanism |
|---|---|---|
| Relay Switch | Native binary preference | Crescent thumb and light trails move with true state |
| Arc Clamp Checkbox | Native independent selection | Separate paths close into an electric check |
| Prism Seek | Native bounded range | Moving prism splits the beam at the exact value |

```html
<script type="module" src="./glint-relay-switch.js"></script>
<glint-relay-switch name="relay" label="Relay power"></glint-relay-switch>
```

Development: `npm run check`; install the development-only Playwright browser before `npm test`. Package assembly verifies each individual source and the umbrella. MIT for original code and motion art; no franchise imagery or music.
