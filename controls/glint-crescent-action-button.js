/** Crescent Action Button — Brajesh Kumar, MIT. A real native button with a cel-cut impact. */
export class GlintCrescentActionButton extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled','label'];#form;#v=0;
 constructor(){super();this.#form=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;width:min(249px,100%);font:14px/1.4 system-ui,sans-serif;color:#18243b}*{box-sizing:border-box}
 button{position:relative;width:100%;min-height:61px;display:flex;align-items:center;gap:13px;padding:9px 13px;background:#f4f9ff;border:1.5px solid #93acd2;border-radius:14px;box-shadow:0 4px 0 #d1e0f1;cursor:pointer;text-align:left;overflow:hidden;color:#18243b;isolation:isolate}
 .icon{position:relative;width:40px;height:40px;flex:none;border-radius:12px;background:#235de1;display:grid;place-items:center;box-shadow:0 2px 3px #1a44942b}
 .icon svg{width:31px;height:31px;overflow:visible}.blade{fill:#fff;stroke:#b9ddff;stroke-width:1;transform-origin:18px 18px}
 .spark{fill:#f8de53;opacity:0}.cut{position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient(112deg,transparent 32%,#e7f4ff 33%,#7cbcff 36%,#2868ef 39%,transparent 42%);translate:-100% 0;z-index:-1}
 button[data-impact=true] .blade{animation:slash .34s cubic-bezier(.2,.85,.4,1)}button[data-impact=true] .spark{animation:spark .35s ease-out}button[data-impact=true] .cut{animation:cut .34s ease-out}
 @keyframes slash{0%{rotate:-42deg;scale:.8}50%{rotate:24deg;scale:1.24}100%{rotate:0;scale:1}}@keyframes spark{0%{opacity:0;scale:.3}30%{opacity:1;scale:1.25}100%{opacity:0;scale:1}}@keyframes cut{0%{opacity:1;translate:-90% 0}100%{opacity:0;translate:120% 0}}
 .copy b{display:block;font-weight:800;font-size:14px}.copy output{display:block;color:#62758f;font-size:11px;font-weight:700}
 button:focus-visible{outline:3px solid #235de1;outline-offset:3px}button:active{translate:0 2px;box-shadow:0 2px 0 #d1e0f1}button:disabled{opacity:.5;cursor:default}
 @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 </style><button type="button"><span class="cut"></span><span class="icon" aria-hidden="true"><svg viewBox="0 0 36 36"><path class="blade" d="M28 4C18 3 9 10 8 20c-1 6 1 10 3 12 1-9 7-15 15-17l6-1-4-5Z"/><path class="spark" d="M28 18l2 5 5 1-5 2-2 5-2-5-5-2 5-1Z"/></svg></span><span class="copy"><b>Activate</b><output>0 activations</output></span></button>`;let b=s.querySelector('button');b.onclick=()=>{this.value=this.value+1;b.dataset.impact='';void b.offsetWidth;b.dataset.impact='true';this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#v}set value(v){let n=Number(v);if(Number.isFinite(n)){this.#v=Math.max(0,Math.floor(n));this.#paint()}}formResetCallback(){this.value=0;delete this.shadowRoot.querySelector('button').dataset.impact}formStateRestoreCallback(v){this.value=v}formDisabledCallback(d){this.#paint(d)}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,b=s.querySelector('button');b.disabled=d;s.querySelector('.copy b').textContent=this.getAttribute('label')||'Activate';s.querySelector('output').textContent=this.value+' activation'+(this.value===1?'':'s');this.#form.setFormValue(String(this.value))}
}
if(!customElements.get('glint-crescent-action-button'))customElements.define('glint-crescent-action-button',GlintCrescentActionButton);
