/** Prism Seek — Brajesh Kumar, MIT. Real native range, optically split traveling handle. */
export class GlintPrismSeek extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled','label'];#form;#v=40;
 constructor(){super();this.#form=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;width:min(248px,100%);font:14px/1.4 system-ui,sans-serif;color:#18243b}*{box-sizing:border-box}
 .top{display:flex;align-items:center;justify-content:space-between;font-weight:750;margin-bottom:8px}.top output{font:800 15px/1.2 monospace;color:#235de1}
 .stage{position:relative;height:55px;--p:40%;border-radius:12px;background:#f4f9ff;border:1px solid #d1e0f0;padding:0 11px;isolation:isolate}
 .line{position:absolute;left:14px;right:14px;top:27px;height:4px;border-radius:5px;background:#d1e0ef}
 .line::before{content:'';display:block;width:var(--p);height:100%;background:linear-gradient(90deg,#82b6fb,#2462e7);border-radius:5px}
 .prism{position:absolute;left:clamp(0px,calc(var(--p) - 24px),calc(100% - 48px));top:4px;width:48px;height:48px;pointer-events:none;filter:drop-shadow(0 2px 2px #1e4c9040)}
 .prism svg{width:100%;height:100%;overflow:visible}
 .beam{stroke:#2462e7;stroke-width:2.5;stroke-linecap:round;fill:none}
 .glass{fill:#eff9ff;stroke:#2d589a;stroke-width:1.6}
 .plane{fill:#b7d9ff}.edge{stroke:#fff;stroke-width:1.5;fill:none}
 .split{stroke-width:1.8;stroke-linecap:round;fill:none}
 .numbers{display:flex;justify-content:space-between;color:#647b97;font:750 11px monospace;margin-top:5px}
 input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;z-index:3;cursor:ew-resize}
 .stage:has(input:focus-visible){outline:3px solid #235de1;outline-offset:3px}
 :host([disabled]) .stage{opacity:.5}input:disabled{cursor:default}
 </style><label class="top" for="value"><span>Light intensity</span><output>40</output></label><div class="stage"><span class="line" aria-hidden="true"></span><span class="prism" aria-hidden="true"><svg viewBox="0 0 48 48"><path class="beam" d="M0 24h14"/><path class="glass" d="M24 5 40 36H8Z"/><path class="plane" d="M24 5 24 36 8 36Z"/><path class="edge" d="M24 9 13 31"/><path class="split" stroke="#2563eb" d="M29 23 47 12"/><path class="split" stroke="#4db4ee" d="M31 26 48 23"/><path class="split" stroke="#f2c83d" d="M33 29 47 35"/></svg></span><input id="value" type="range" min="0" max="100" step="1"></div><div class="numbers"><span>0</span><span>100</span></div>`;let i=s.querySelector('input');i.oninput=e=>{e.stopPropagation();this.value=+i.value;this.dispatchEvent(new Event('input',{bubbles:true,composed:true}))};i.onchange=e=>{e.stopPropagation();this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#v}set value(v){let n=Number(v);if(Number.isFinite(n)){this.#v=Math.max(0,Math.min(100,Math.round(n)));this.#paint()}}formResetCallback(){this.value=40}formStateRestoreCallback(v){this.value=v}formDisabledCallback(d){this.#paint(d)}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,i=s.querySelector('input');i.value=this.value;i.disabled=d;s.querySelector('.top span').textContent=this.getAttribute('label')||'Light intensity';s.querySelector('output').textContent=this.value;s.querySelector('.stage').style.setProperty('--p',this.value+'%');this.#form.setFormValue(String(this.value))}
}
if(!customElements.get('glint-prism-seek'))customElements.define('glint-prism-seek',GlintPrismSeek);
