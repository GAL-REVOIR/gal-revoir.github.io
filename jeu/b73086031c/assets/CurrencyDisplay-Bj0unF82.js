import{$i as e,Ba as t,Ji as n,Qi as r,Zi as i,ia as a}from"./index-CZPlNBPI.js";import"./CapIcon-SSZa6X35.js";import"./PlutoniumIcon-C2ax7jMJ.js";function o(e){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?e.toLocaleString():null;if(!e)return null;try{return BigInt(e).toLocaleString()}catch{return null}}var s=class extends e{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=o(this.hard),n=o(this.soft);if(e===null&&n===null)return a``;let r=this.compact,i=r?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,s=r?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,c=r?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return a`
      <div class="${i}">
        ${e===null?``:a`<div
                class="flex items-center gap-1.5"
                title=${t(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${r?12:16}></plutonium-icon>
                <span class="${s}">${e}</span>
              </div>`}
        ${n===null?``:a`<div
                class="flex items-center gap-1.5"
                title=${t(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${r?14:20}
                  style=${r?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${c}">${n}</span>
              </div>`}
      </div>
    `}};n([i({attribute:!1})],s.prototype,`hard`,void 0),n([i({attribute:!1})],s.prototype,`soft`,void 0),n([i({type:Boolean})],s.prototype,`compact`,void 0),s=n([r(`currency-display`)],s);export{o as t};