import{$s as e,Bo as t,Cu as n,D as r,Ji as i,Ki as a,Qs as o,Ro as s,Yi as c,Ys as l,Zl as u,ac as d,as as f,ec as p,ml as m,nc as h,qi as g}from"./index-TpVpnCcU.js";import{i as _,r as v}from"./SteamLogo-BXIqSP0-.js";import"./OfIcon-CeIot3qe.js";var y={previewSrc:`images/DeluxeEditorPreview.webp`,bodyKey:`deluxe_offer.editor_body`,compactBodyKey:`deluxe_offer.editor_body_compact`},b={days:30,count:5,multiplier:2,matches:3,wins:3},x=0,S=.5,C=[{tone:`xp`,icon:`images/XpBoostIcon.svg`,titleKey:`deluxe_offer.xp_title`,detailKey:`deluxe_offer.boosters`,tipKey:`deluxe_offer.xp_tip`},{tone:`caps`,icon:`images/BottleCapIcon.svg`,titleKey:`deluxe_offer.caps_title`,detailKey:`deluxe_offer.boosters`,tipKey:`deluxe_offer.caps_tip`},{tone:`cosmetics`,icon:`images/CrownIcon.svg`,titleKey:`deluxe_offer.cosmetics_title`,detailKey:`deluxe_offer.cosmetics_detail`,tipKey:`deluxe_offer.cosmetics_tip`}],w=class extends p{constructor(...e){super(...e),this.variant=`card`,this.feature=y,this.campaign=`deluxe_offer`,this.placement=`scenario_offer`,this.actions=h,this.notice=null,this.onStoreClick=null,this.onClose=null,this.seen=null,this.counted=!1,this.settings=new n,this.tipIds=`deluxe-tip-${++x}`,this.pressedWith=``,this.onUserMe=()=>{this.stopSeen(),this.watchSeen()},this.onStoreLink=()=>{this.track(`editor_cta_click`),this.onStoreClick?.()}}connectedCallback(){super.connectedCallback(),this.watchSeen(),document.addEventListener(`userMeResponse`,this.onUserMe)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`userMeResponse`,this.onUserMe),this.stopSeen()}createRenderRoot(){return this}watchSeen(){this.counted||typeof IntersectionObserver>`u`||(this.seen=new IntersectionObserver(e=>{e.some(e=>e.intersectionRatio>=S&&e.boundingClientRect.width>0&&e.boundingClientRect.height>0)&&s()!==null&&(this.counted=!0,this.stopSeen(),this.track(`editor_cta_impression`))},{threshold:S}),this.seen.observe(this))}stopSeen(){this.seen?.disconnect(),this.seen=null}track(e){let n=this.placement;t(t=>{let r=T(t,this.settings);r!==null&&m().track({event:e,placement:n,variant:r})})}render(){let e=this.onClose!==null;return d`<section
      class="deluxe-offer deluxe-offer--${this.variant} ${e?`deluxe-offer--closable`:``}"
      role=${this.variant===`drawer`?`group`:`region`}
      aria-label=${u(`deluxe_offer.title`)}
      data-deluxe-offer=${this.variant}
    >
      ${this.renderArt()}
      <div class="deluxe-offer__content">
        <div class="deluxe-offer__pitch">
          ${this.renderTitle()} ${this.renderCopy()} ${this.renderBonuses()}
        </div>
        <div class="deluxe-offer__actions">
          ${this.renderCta()} ${this.actions}
        </div>
        ${this.notice===null?h:d`<div class="deluxe-offer__notice">${this.notice}</div>`}
      </div>
      ${e?this.renderClose():h}
    </section>`}renderArt(){return d`<div class="deluxe-offer__art" aria-hidden="true">
        <img
          src=${f(this.feature.previewSrc)}
          alt=""
          draggable="false"
        />
      </div>
      <span class="deluxe-offer__badge"
        >${u(this.feature.badgeKey??`scenario_browser.alpha`)}</span
      >`}renderTitle(){let e=u(`deluxe_offer.title`),t=e=>d`<span class="deluxe-wing"></span>${e}<span
          class="deluxe-wing deluxe-wing--end"
        ></span>`,n=d`<span class="deluxe-title__text">${e}</span>`;return d`<div class="deluxe-title">
      <div class="deluxe-title__layer deluxe-title__glow" aria-hidden="true">
        ${t(n)}
      </div>
      ${t(d`<h3 class="deluxe-title__text">${e}</h3>`)}
      <div class="deluxe-title__layer deluxe-title__glint" aria-hidden="true">
        ${t(n)}
      </div>
    </div>`}renderCopy(){let e=this.variant===`compact`?this.feature.compactBodyKey:this.feature.bodyKey;return d`<p class="deluxe-offer__copy">
      ${u(e,b)}
    </p>`}renderBonuses(){let e=C.map((e,t)=>{let n=t===0?h:d`<span
              class="deluxe-bonuses__slash"
              aria-hidden="true"
            ></span>`;return d`${n}${this.renderBonus(e)}`});return d`<div class="deluxe-bonuses" data-deluxe-bonuses>${e}</div>`}renderBonus(e){let t=u(e.tipKey,b),n=`${this.tipIds}-${e.tone}`,r=e=>c(e,d`${t}`,{align:`center`,hoverable:!0}),o=e=>e.pointerType===`mouse`;return d`<button
      type="button"
      class="deluxe-bonus"
      aria-describedby=${n}
      data-deluxe-bonus=${e.tone}
      @pointerenter=${e=>{o(e)&&r(e.currentTarget)}}
      @pointerleave=${e=>{o(e)&&i()}}
      @pointerdown=${e=>this.pressedWith=e.pointerType}
      @focus=${e=>{let t=e.currentTarget;E(t)&&r(t)}}
      @blur=${e=>{a()===e.currentTarget&&g()}}
      @click=${e=>{let t=e.currentTarget;(e.detail===0||this.pressedWith!==`mouse`)&&(a()===t?g():r(t))}}
    >
      <span class="deluxe-token deluxe-tone-${e.tone}" aria-hidden="true">
        <img src=${f(e.icon)} alt="" draggable="false" />
      </span>
      <span class="text-xs leading-snug">
        <span
          class="deluxe-bonus__title deluxe-tone-${e.tone} block font-bold"
          >${u(e.titleKey,b)}</span
        >
        <span class="block font-semibold text-white"
          >${u(e.detailKey,b)}</span
        >
        <span id=${n} hidden>${t}</span>
      </span>
    </button>`}renderCta(){let e=this.variant===`compact`?`size-3.5`:`size-4`;return d`<span class="deluxe-cta">
      <a
        class="deluxe-cta__button"
        href=${r(this.campaign)}
        target="_blank"
        rel="noopener noreferrer"
        data-deluxe-store
        @click=${this.onStoreLink}
        >${v(e)}${u(`scenario_browser.get_dlc`)}</a
      >
    </span>`}renderClose(){return d`<button
      type="button"
      class="deluxe-offer__close"
      aria-label=${u(`common.close`)}
      data-deluxe-close
      @click=${()=>this.onClose?.()}
    >
      <of-icon name="close" .size=${12}></of-icon>
    </button>`}};l([o({type:String})],w.prototype,`variant`,void 0),l([o({attribute:!1})],w.prototype,`feature`,void 0),l([o({type:String})],w.prototype,`campaign`,void 0),l([o({type:String})],w.prototype,`placement`,void 0),l([o({attribute:!1})],w.prototype,`actions`,void 0),l([o({attribute:!1})],w.prototype,`notice`,void 0),l([o({attribute:!1})],w.prototype,`onStoreClick`,void 0),l([o({attribute:!1})],w.prototype,`onClose`,void 0),w=l([e(`deluxe-offer`)],w);function T(e,t){let n=_(e,t);return n===`game_store`||n===`deluxe_store`?n:null}function E(e){try{return e.matches(`:focus-visible`)}catch{return!0}}export{y as t};