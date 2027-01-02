import{$s as e,Qs as t,Ys as n,Zl as r,ac as i,ec as a,ql as o}from"./index-TpVpnCcU.js";import"./CapIcon-CPLp0mG-.js";import"./PlutoniumIcon-qFs_MVY_.js";function s(e,t=o()){try{return e.toLocaleString([t,`en`])}catch{return e.toLocaleString(`en`)}}function c(e,t){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?s(e,t):null;if(!e)return null;try{return s(BigInt(e),t)}catch{return null}}var l=class extends a{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=c(this.hard),t=c(this.soft);if(e===null&&t===null)return i``;let n=this.compact,a=n?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,o=n?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,s=n?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return i`
      <div class="${a}">
        ${e===null?``:i`<div
                class="flex items-center gap-1.5"
                title=${r(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${n?12:16}></plutonium-icon>
                <span class="${o}">${e}</span>
              </div>`}
        ${t===null?``:i`<div
                class="flex items-center gap-1.5"
                title=${r(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${n?14:20}
                  style=${n?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${s}">${t}</span>
              </div>`}
      </div>
    `}};n([t({attribute:!1})],l.prototype,`hard`,void 0),n([t({attribute:!1})],l.prototype,`soft`,void 0),n([t({type:Boolean})],l.prototype,`compact`,void 0),l=n([e(`currency-display`)],l);export{c as t};