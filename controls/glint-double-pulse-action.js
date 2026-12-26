/** Double Pulse Action — Brajesh Kumar, MIT. Two deliberate native button activations within 900ms. */
export class GlintDoublePulseAction extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#form;#v=0;#armed=false;#timer=0;#disabled=false;
 constructor(){super();this.#form=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;width:min(249px,100%);font:14px/1.4 system-ui,sans-serif;color:#18243b}*{box-sizing:border-box}
 button{width:100%;min-height:65px;display:flex;gap:12px;align-items:center;padding:10px 12px;text-align:left;border:1.5px solid #93acd2;border-radius:16px;background:#fff;color:#18243b;box-shadow:0 4px 0 #d1e0f1;cursor:pointer;overflow:hidden}
 .pulses{position:relative;width:58px;height:46px;flex:none;display:flex;align-items:center;gap:5px}.bead{position:relative;width:25px;height:25px;border:1px solid #8ba9d4;border-radius:50%;background:#eaf4ff;transition:background .18s,scale .22s,box-shadow .22s;display:grid;place-items:center}.bead::after{content:'';width:10px;height:10px;background:#a3bfdc;border-radius:50%}.bead.two{translate:0 6px}.bead.one{translate:0 -6px}
 button[data-armed=true] .one{background:#235de1;scale:1.1;box-shadow:0 0 0 4px #a8d1ff77}button[data-armed=true] .one::after{background:white}
 button[data-fired=true] .bead{background:#235de1;animation:pulse .35s ease-out}button[data-fired=true] .bead::after{background:#ffe35b}
 @keyframes pulse{0%{scale:.8}35%{scale:1.28;box-shadow:0 0 0 5px #a8d1ff88}100%{scale:1;box-shadow:none}}
 .copy b{display:block;font-weight:800}.copy output{display:block;font-size:11px;font-weight:700;color:#62758f}
 button:focus-visible{outline:3px solid #235de1;outline-offset:3px}button:disabled{opacity:.5;cursor:default}
 @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
 </style><button type="button" aria-label="Double pulse action"><span class="pulses" aria-hidden="true"><span class="bead one"></span><span class="bead two"></span></span><span class="copy"><b>Press twice</b><output>0 activations</output></span></button>`;let b=s.querySelector('button');b.onclick=()=>{if(this.#armed){this.#disarm();this.value=this.value+1;b.dataset.fired='';void b.offsetWidth;b.dataset.fired='true';this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}else{this.#armed=true;b.dataset.fired='false';b.dataset.armed='true';b.querySelector('.copy b').textContent='Press again';this.#timer=setTimeout(()=>this.#disarm(),900)}};b.onkeydown=e=>{if(e.key==='Escape')this.#disarm()}}
 #disarm(){clearTimeout(this.#timer);this.#armed=false;let b=this.shadowRoot.querySelector('button');b.dataset.armed='false';b.querySelector('.copy b').textContent='Press twice'}
 connectedCallback(){this.#paint()}disconnectedCallback(){this.#disarm()}attributeChangedCallback(){if(this.shadowRoot)this.formDisabledCallback(this.hasAttribute('disabled')||this.matches(':disabled'))}get value(){return this.#v}set value(v){let n=Number(v);if(Number.isFinite(n)){this.#v=Math.max(0,Math.floor(n));this.#paint()}}formResetCallback(){this.#disarm();this.value=0}formStateRestoreCallback(v){this.value=v}formDisabledCallback(d){this.#disabled=d;if(d)this.#disarm();this.#paint()}
 #paint(){let s=this.shadowRoot;s.querySelector('button').disabled=this.#disabled||this.hasAttribute('disabled')||this.matches(':disabled');s.querySelector('output').textContent=this.value+' activations';this.#form.setFormValue(String(this.value))}
}
if(!customElements.get('glint-double-pulse-action'))customElements.define('glint-double-pulse-action',GlintDoublePulseAction);
