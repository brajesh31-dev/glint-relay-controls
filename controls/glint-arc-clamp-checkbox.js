/** Arc Clamp Checkbox — Brajesh Kumar, MIT. Native checkbox with reversible closing energy paths. */
export class GlintArcClampCheckbox extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled','label'];#form;#v='unchecked';
 constructor(){super();this.#form=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;width:min(234px,100%);font:14px/1.4 system-ui,sans-serif;color:#18243b}*{box-sizing:border-box}
 label{position:relative;display:flex;align-items:center;gap:13px;min-height:62px;cursor:pointer}
 .frame{position:relative;width:60px;height:60px;flex:none;background:#f4f9ff;border:1.5px solid #94adc9;border-radius:15px;box-shadow:0 4px 0 #d8e5f1;display:grid;place-items:center;isolation:isolate;transition:background .25s,box-shadow .25s}
 svg{width:52px;height:52px;overflow:visible;pointer-events:none}
 .path{stroke:#9eb5cb;stroke-width:3.5;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:36;stroke-dashoffset:0;transition:stroke .25s,stroke-dashoffset .32s,transform .32s cubic-bezier(.17,.88,.26,1.15)}
 .path.one{transform:translate(-4px,-4px)}.path.two{transform:translate(4px,4px)}
 .flash{fill:#fff;stroke:#ffdd45;stroke-width:2;opacity:0;transform:scale(.4);transform-origin:26px 26px;transition:opacity .15s,transform .28s}
 .ring{stroke:#3677ef;stroke-width:1;stroke-dasharray:4 5;fill:none;opacity:0;transform:scale(.85);transform-origin:center;transition:opacity .25s,transform .3s}
 input{position:absolute;inset:0;opacity:0;margin:0;width:100%;height:100%;z-index:3;cursor:pointer}
 label:has(:checked) .frame{background:#e3edff;box-shadow:0 4px 0 #9bbcf0;border-color:#3677ef}
 label:has(:checked) .path{stroke:#235de1;transform:none;stroke-dashoffset:0}.path.one{stroke-dashoffset:13}.path.two{stroke-dashoffset:12}
 label:has(:checked) .flash{opacity:1;transform:scale(1)}
 label:has(:checked) .ring{opacity:.7;transform:scale(1)}
 label:has(:focus-visible) .frame{outline:3px solid #235de1;outline-offset:3px}
 label:has(:disabled){opacity:.5;cursor:default}label:has(:disabled) input{cursor:default}
 .copy b{display:block;font-weight:750}.copy output{display:block;color:#647b97;font-size:11px;font-weight:700}
 @media(prefers-reduced-motion:reduce){*{transition:none!important}}
 </style><label><input type="checkbox"><span class="frame" aria-hidden="true"><svg viewBox="0 0 52 52"><circle class="ring" cx="26" cy="26" r="23"/><path class="path one" d="M12 26 22 36"/><path class="path two" d="M22 36 40 15"/><path class="flash" d="M22 32 25 35 22 39 19 35Z"/></svg></span><span class="copy"><b class="label">Mark complete</b><output>Not selected</output></span></label>`;let i=s.querySelector('input');i.onchange=()=>{this.value=i.checked?'checked':'unchecked';this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#v}set value(v){if(['checked','unchecked'].includes(v)){this.#v=v;this.#paint()}}formResetCallback(){this.value='unchecked'}formStateRestoreCallback(v){this.value=v}formDisabledCallback(d){this.#paint(d)}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,i=s.querySelector('input');i.checked=this.value==='checked';i.disabled=d;s.querySelector('.label').textContent=this.getAttribute('label')||'Mark complete';s.querySelector('output').textContent=i.checked?'Selected':'Not selected';this.#form.setFormValue(this.value)}
}
if(!customElements.get('glint-arc-clamp-checkbox'))customElements.define('glint-arc-clamp-checkbox',GlintArcClampCheckbox);
