/** Relay Switch — Brajesh Kumar, MIT. One native switch, independent cel animation. */
export class GlintRelaySwitch extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled','label'];#form;#v='off';
 constructor(){super();this.#form=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;width:min(252px,100%);font:14px/1.4 system-ui,sans-serif;color:#18243b}*{box-sizing:border-box}
 label{position:relative;display:flex;align-items:center;gap:14px;cursor:pointer;min-height:62px}
 .track{position:relative;width:112px;height:47px;flex:none;border:1.5px solid #6c87ae;border-radius:28px;background:#ecf5ff;box-shadow:inset 0 3px 5px #31578b16,0 3px 0 #c2d3e7;overflow:hidden;isolation:isolate}
 .track::before{content:'';position:absolute;inset:6px;border:1px solid #c1d5ea;border-radius:24px;transition:background .25s;background:#e1ebf7}
 .energy{position:absolute;width:47px;height:47px;top:-1px;left:0;transition:translate .38s cubic-bezier(.14,.85,.2,1.1);z-index:1;pointer-events:none}
 .energy svg{width:100%;height:100%;overflow:visible}
 .disc{fill:#fff;stroke:#294469;stroke-width:1.5;transition:fill .24s,stroke .24s}
 .crescent{fill:#9ab6d7;transition:fill .22s,rotate .35s;transform-origin:24px 24px}
 .spark{stroke:#365bb2;stroke-width:1.8;stroke-linecap:round;fill:none;opacity:0;transition:opacity .22s}
 .wake{position:absolute;height:10px;inset:18px auto auto 5px;width:48px;clip-path:polygon(0 44%,80% 0,100% 45%,87% 65%,0 100%);background:linear-gradient(90deg,#2b6fe600,#2b6fe6);opacity:0;translate:0;transition:translate .38s cubic-bezier(.14,.85,.2,1),opacity .25s;pointer-events:none}
 .copy{min-width:0}.copy b{display:block;font-weight:750;font-size:14px}.copy output{display:block;font-size:11px;color:#62758f;font-weight:700;letter-spacing:.02em}
 input{position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:pointer;z-index:4}
 label:has(:checked) .track{border-color:#2460d5;background:#d4e7ff;box-shadow:inset 0 1px 6px #2565e52a,0 3px 0 #a4bde7}
 label:has(:checked) .track::before{background:#bbd5ff}
 label:has(:checked) .energy{translate:63px 0}
 label:has(:checked) .disc{fill:#235de1;stroke:#1d438f}
 label:has(:checked) .crescent{fill:#eaf5ff;rotate:21deg}
 label:has(:checked) .spark{stroke:#ffe852;opacity:1}
 label:has(:checked) .wake{translate:18px 0;opacity:.8}
 label:has(:focus-visible) .track{outline:3px solid #285fe4;outline-offset:4px}
 label:has(:disabled){opacity:.5;cursor:default}label:has(:disabled) input{cursor:default}
 @media(prefers-reduced-motion:reduce){*,*::before{transition:none!important}}
 </style><label><input type="checkbox" role="switch"><span class="track" aria-hidden="true"><span class="wake"></span><span class="energy"><svg viewBox="0 0 48 48"><circle class="disc" cx="24" cy="24" r="19"/><path class="crescent" d="M31 12C15 8 10 28 24 35C17 25 24 17 31 12Z"/><path class="spark" d="M36 9l3-3M39 13l5-1M39 35l4 3M8 31l-4 2"/></svg></span></span><span class="copy"><b class="label">Relay power</b><output>Off</output></span></label>`;const i=s.querySelector('input');i.addEventListener('change',()=>{this.value=i.checked?'on':'off';this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))})}
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#v}set value(v){if(['on','off'].includes(v)){this.#v=v;this.#paint()}}formResetCallback(){this.value='off'}formStateRestoreCallback(v){this.value=v}formDisabledCallback(d){this.#paint(d)}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){const s=this.shadowRoot,i=s.querySelector('input');i.checked=this.value==='on';i.disabled=d;s.querySelector('.label').textContent=this.getAttribute('label')||'Relay power';s.querySelector('output').textContent=i.checked?'Relay on':'Relay off';this.#form.setFormValue(this.value)}
}
if(!customElements.get('glint-relay-switch'))customElements.define('glint-relay-switch',GlintRelaySwitch);
