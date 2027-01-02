import{$s as e,Gl as t,Qs as n,Ys as r,Zl as i,Zs as a,ac as o,ec as s,ml as c,nc as l,ni as u,nu as d,sc as f,xl as p}from"./index-TpVpnCcU.js";function m(e,t){return`https://x.com/intent/post?url=${encodeURIComponent(e)}&text=${encodeURIComponent(t)}`}function h(e,t){return`${t}
${e}`}function g(){return typeof navigator<`u`&&typeof navigator.share==`function`&&d.isTouch}var _=`relative inline-flex min-h-[38px] items-center gap-2 rounded-[10px] border px-3.5 text-[13px] font-semibold text-white transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/30`,v=`${_} border-white/15 bg-white/5 hover:bg-white/10`,y=`${_} border-white/20 bg-zinc-900/85 shadow-lg backdrop-blur-sm hover:bg-zinc-800/95`,b=80,x=400,S=.95,C=[{offset:0,opacity:S,transform:`scale(1)`,easing:`linear`},{offset:b/x,opacity:S,transform:`scale(1)`,easing:`ease-out`},{offset:1,opacity:0,transform:`scale(1.04)`}];function w(){return typeof window>`u`||typeof window.matchMedia!=`function`?!1:window.matchMedia(`(hover: hover) and (pointer: fine)`).matches&&!u()}var T=o`<span
  data-share-ring
  class=${`pointer-events-none absolute -inset-1 rounded-[14px] border-2 border-solid border-[rgba(250,204,21,0.95)] opacity-0 shadow-[0_0_12px_rgba(250,204,21,0.45)]`}
  aria-hidden="true"
></span>`,E=`flex min-h-10 w-full items-center gap-2.5 rounded-lg border-0 bg-transparent px-3 text-left text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-hidden`,D=o`<svg
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  aria-hidden="true"
>
  <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
  <path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
</svg>`,O=o`<svg
  width="14"
  height="14"
  viewBox="0 0 24 24"
  fill="currentColor"
  aria-hidden="true"
>
  <path
    d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"
  />
</svg>`,k=o`<svg
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M4 5h16v11H9l-5 4z" />
</svg>`,A=o`<svg
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M12 3v12" />
  <path d="M7 8l5-5 5 5" />
  <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
</svg>`,j=[{action:`copy`,icon:D,labelKey:`player_profile.share_copy_link`},{action:`x`,icon:O,labelKey:`player_profile.share_x`},{action:`discord`,icon:k,labelKey:`player_profile.share_discord`}],M=class extends s{constructor(...e){super(...e),this.url=``,this.name=``,this.text=``,this.layout=`row`,this.label=``,this.triggerClass=``,this.solid=!1,this.centered=!1,this.announcement=``,this.menuOpen=!1,this.rings=new WeakMap,this.onOutside=e=>{this.contains(e.target)||this.closeMenu(!1)}}createRenderRoot(){return this}disconnectedCallback(){this.listenOutside(!1),this.menuOpen=!1,super.disconnectedCallback()}shareText(){return this.text===``?i(`player_profile.share_text`,{name:this.name}):this.text}async copy(e){this.announcement=``;try{await p(e);let n=i(`common.copied`);t(n,`green`),this.announcement=n}catch{let e=i(`common.failed_copy`);t(e,`red`),this.announcement=e}}shareOnX(){window.open(m(this.url,this.shareText()),`_blank`,`noopener,noreferrer`)}async nativeShare(){try{await navigator.share({title:i(`player_profile.title`),text:this.shareText(),url:this.url})}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return;await this.copy(this.url)}}run(e){switch(e){case`copy`:this.copy(this.url);return;case`x`:this.shareOnX();return;case`discord`:this.copy(h(this.url,this.shareText()));return}}ringOf(e){return e.querySelector(`[data-share-ring]`)??e.parentElement?.querySelector(`:scope > [data-share-ring]`)??null}playRing(e){let t=this.ringOf(e);if(t===null||typeof t.animate!=`function`||!w())return;let n=this.rings.get(t);if(n!==void 0&&n.playState!==`finished`&&(n.currentTime===null?x:Number(n.currentTime))<x)return;let r=parseFloat(getComputedStyle(e).borderTopLeftRadius);Number.isFinite(r)&&(t.style.borderRadius=`${r+4}px`),this.rings.set(t,t.animate(C,{duration:x}))}onRingPointer(e){e.pointerType===`mouse`&&this.playRing(e.currentTarget)}onRingFocus(e){let t=e.currentTarget,n=!1;try{n=t.matches(`:focus-visible`)}catch{}n&&this.playRing(t)}trigger(){return this.querySelector(`[data-share="menu"]`)}menuItems(){return[...this.querySelectorAll(`[data-share-menu] button`)]}openMenu(){this.menuOpen=!0,this.listenOutside(!0),this.updateComplete.then(()=>this.menuItems()[0]?.focus())}closeMenu(e){this.menuOpen&&(this.menuOpen=!1,this.listenOutside(!1),e&&this.trigger()?.focus())}onTrigger(){g()?this.nativeShare():this.menuOpen?this.closeMenu(!1):this.openMenu()}listenOutside(e){e?document.addEventListener(`pointerdown`,this.onOutside,!0):document.removeEventListener(`pointerdown`,this.onOutside,!0)}onMenuKey(e){if(!this.menuOpen)return;let t=this.menuItems(),n=t.indexOf(document.activeElement),r;switch(e.key){case`Escape`:e.preventDefault(),e.stopPropagation(),this.closeMenu(!0);return;case`Tab`:this.closeMenu(!1);return;case`ArrowDown`:r=n===-1?0:(n+1)%t.length;break;case`ArrowUp`:r=n===-1?t.length-1:(n-1+t.length)%t.length;break;case`Home`:r=0;break;case`End`:r=t.length-1;break;default:return}e.preventDefault(),t[r]?.focus()}renderMenu(){let e=g();return o`<div
      class="relative flex w-full"
      @keydown=${e=>this.onMenuKey(e)}
    >
      <button
        type="button"
        data-share="menu"
        class=${this.triggerClass||v}
        aria-haspopup=${e?l:`menu`}
        aria-expanded=${e?l:String(this.menuOpen)}
        @click=${()=>this.onTrigger()}
        @pointerenter=${e=>this.onRingPointer(e)}
        @focus=${e=>this.onRingFocus(e)}
      >
        <span class="relative inline-flex items-center gap-2"
          >${A}<span>${this.label}</span></span
        >
      </button>
      ${w()?T:l}
      ${this.menuOpen?o`<div
              data-share-menu
              role="menu"
              aria-label=${this.label}
              class="absolute bottom-[calc(100%+8px)] left-1/2 z-50 flex w-max min-w-[220px] -translate-x-1/2 flex-col gap-0.5 rounded-xl border border-white/15 bg-zinc-900 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
            >
              ${j.map(e=>o`<button
                    type="button"
                    role="menuitem"
                    data-share=${e.action}
                    class=${E}
                    @click=${()=>{this.run(e.action),this.closeMenu(!0)}}
                  >
                    <span class="grid w-[18px] place-items-center"
                      >${e.icon}</span
                    ><span>${i(e.labelKey)}</span>
                  </button>`)}
            </div>`:l}
    </div>`}button(e,t,n,r){return o`<button
      type="button"
      class=${this.solid?y:v}
      data-share=${e}
      @click=${r}
      @pointerenter=${e=>this.onRingPointer(e)}
      @focus=${e=>this.onRingFocus(e)}
    >
      ${t}<span>${n}</span>${w()?T:l}
    </button>`}renderRow(){return o`<div
      class="flex flex-wrap gap-2 ${this.centered?`justify-center`:``}"
    >
      ${g()?this.button(`native`,A,i(`player_profile.share_native`),()=>void this.nativeShare()):j.map(e=>this.button(e.action,e.icon,i(e.labelKey),()=>this.run(e.action)))}
    </div>`}render(){return this.url===``||f.name()===`poki`?l:o`
      ${this.layout===`menu`?this.renderMenu():this.renderRow()}
      <span class="sr-only" role="status" aria-live="polite"
        >${this.announcement}</span
      >
    `}};r([n({type:String})],M.prototype,`url`,void 0),r([n({type:String})],M.prototype,`name`,void 0),r([n({type:String})],M.prototype,`text`,void 0),r([n({type:String})],M.prototype,`layout`,void 0),r([n({type:String})],M.prototype,`label`,void 0),r([n({type:String})],M.prototype,`triggerClass`,void 0),r([n({type:Boolean})],M.prototype,`solid`,void 0),r([n({type:Boolean})],M.prototype,`centered`,void 0),r([a()],M.prototype,`announcement`,void 0),r([a()],M.prototype,`menuOpen`,void 0),M=r([e(`profile-share`)],M);function N(e){return Number.isSafeInteger(e)&&e>=0&&e<=0x7fffffff?e:void 0}function P(e,t=c()){try{let n=N(e.level),r=N(e.prestige);t.track({event:`progression_view`,source:e.source,own:e.own,...n===void 0?{}:{level:n},...r===void 0?{}:{prestige:r}})}catch{}}function F(e){let t,n;switch(e.kind){case`hidden`:return null;case`signed_out`:case`awaiting_end`:case`calculating`:return{state:e.kind};case`provisional`:n=e.provisional.response,t=n.eligible?`provisional`:`provisional_ineligible`;break;case`result`:n=e.data,t=n.eligible?`final`:`ineligible`}if(!n.eligible)return{state:t};let r=N(n.breakdown.total),i=N(n.levelsReached.length);return{state:t,...r===void 0?{}:{xp:r},...i===void 0?{}:{levels_gained:i}}}var I=class{constructor(e){this.events=e,this.gameId=null,this.sent=new Set}shown(e,t){try{let n=e.gameID();n!==this.gameId&&(this.gameId=n,this.sent=new Set);let r=F(t);if(r===null||this.sent.has(r.state))return;this.sent.add(r.state),(this.events??c()).track({event:`xp_panel_view`,...r})}catch{}}};export{P as n,I as t};