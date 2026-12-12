import{$i as e,$s as t,Ba as n,Ji as r,Ki as i,Qi as a,Rr as o,Wa as s,Xi as c,Xs as l,Yo as u,Zi as d,Zs as f,ei as p,fo as m,ia as h,nc as g,po as _,qi as v,rc as y,ta as b,ti as x}from"./index-CZPlNBPI.js";import"./PlutoniumIcon-C2ax7jMJ.js";import{t as S}from"./ProfileMenuModal-DxpQuN-D.js";var C=[`free_play.full_game`,`free_play.ranked`,`free_play.custom_lobbies`,`free_play.account`];function w(e,t=!1){let r=[...C,...t?[`free_play.licence_public_lobbies`,`free_play.licence_verified_name`]:[],...u()?[`free_play.ad_free_steam`]:[]];return h`
    <div class="flex flex-col gap-1.5">
      <div class="text-[10px] uppercase tracking-wider text-white/50">
        ${n(e)}
      </div>
      <ul class="flex flex-col gap-1 text-sm text-white/70">
        ${r.map(e=>h`
            <li class="flex gap-2 leading-snug">
              <span class="text-emerald-400 shrink-0" aria-hidden="true"
                >✓</span
              >
              <span>${n(e)}</span>
            </li>
          `)}
      </ul>
    </div>
  `}var T=new Set([`canceled`,`expired`,`incomplete`,`incomplete_expired`,`past_due`,`paused`,`unpaid`]),E=class extends e{constructor(...e){super(...e),this.cosmetic=null,this.steamLicence=!1,this.stacked=null,this.handleManage=async()=>{let e=await _();if(e===!1){await i(n(`account_modal.subscription_portal_failed`));return}window.open(e,`_blank`,`noopener,noreferrer`)},this.handleChangeTier=()=>{this.dispatchEvent(new CustomEvent(`request-close`,{bubbles:!0,composed:!0})),window.location.hash=`modal=store&tab=subscriptions&from=subscription`},this.handleCancel=async()=>{if(await v(this.isSteam()?this.steamText(`account_modal.cancel_subscription_confirm_steam`,`account_modal.cancel_subscription_confirm_steam_no_date`):n(`account_modal.cancel_subscription_confirm`),{heading:n(`account_modal.cancel_subscription`)})){if(!await s()){await i(n(`account_modal.cancel_subscription_failed`));return}await i(this.isSteam()?this.steamText(`account_modal.cancel_subscription_success_steam`,`account_modal.cancel_subscription_success_steam_no_date`):n(`account_modal.cancel_subscription_success`)),m(),this.reloadPage()}},this.reloadPage=()=>{window.location.reload()}}createRenderRoot(){return this}steamText(e,t){let r=this.periodEnd();return r?n(e,{date:r}):n(t)}periodEnd(){return this.sub.currentPeriodEnd?this.sub.currentPeriodEnd.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`}):null}isGranted(){return f(this.sub)}isSteam(){return this.sub.provider===`steam`}renderStatusPill(){let e=`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border`;if(this.sub.cancelAtPeriodEnd)return h`<span
        class="${e} bg-amber-500/10 border-amber-500/30 text-amber-300"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        ${n(`account_modal.sub_status_canceling`)}
      </span>`;let t=!T.has(this.sub.status),r=n(`account_modal.sub_status_${this.sub.status}`),i=r.startsWith(`account_modal.sub_status_`)?this.sub.status:r;return h`<span
      class="${e} ${t?`bg-green-500/10 border-green-500/30 text-green-300`:`bg-white/5 border-white/15 text-white/60`}"
    >
      <span
        class="w-1.5 h-1.5 rounded-full ${t?`bg-green-400`:`bg-white/40`}"
      ></span>
      ${i}
    </span>`}renderPeriodLine(e){let t=this.periodEnd();if(!t)return b;if(this.isGranted())return this.renderDateLine(n(`account_modal.sub_granted_perks_end_on`,{tier:e,date:t}),!1);if(!this.sub.cancelAtPeriodEnd){let e=this.pushedLine(t);if(e!==null)return this.renderDateLine(e,!1)}let r=this.sub.cancelAtPeriodEnd?`account_modal.sub_status_canceling_on`:`account_modal.sub_renews_on`;return this.renderDateLine(n(r,{date:t}),this.sub.cancelAtPeriodEnd)}pushedLine(e){switch(y(this.sub)){case`dlc`:return n(`account_modal.sub_next_payment_pushed_dlc`,{date:e});case`base`:return n(`account_modal.sub_next_payment_pushed_base`,{date:e});case`gift`:return n(`account_modal.sub_next_payment_pushed_gift`,{date:e});case null:return null}}renderDateLine(e,t){return h`<div
      class="flex items-center gap-2 text-sm ${t?`text-amber-200/80`:`text-white/50`}"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="w-4 h-4 shrink-0"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="3" x2="8" y2="7" />
        <line x1="16" y1="3" x2="16" y2="7" />
      </svg>
      <span>${e}</span>
    </div>`}renderPerk(e,t){return h`
      <div
        class="flex items-center gap-3 rounded-lg bg-white/5 border border-white/10 px-3 py-2.5"
      >
        <plutonium-icon .size=${24}></plutonium-icon>
        <div class="flex flex-col min-w-0">
          <span class="text-sm font-bold text-white leading-tight"
            >${e.toLocaleString()}</span
          >
          <span
            class="text-[10px] uppercase tracking-wider text-white/50 leading-tight"
            >${n(t)}</span
          >
        </div>
      </div>
    `}renderManageOnWeb(){return h`
      <p class="text-[11px] text-center text-white/40 leading-snug">
        ${n(`account_modal.manage_subscription_on_web`)}
      </p>
    `}renderGrantedNote(e){return t(this.sub)?h`
      <div class="flex flex-col gap-3">
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${n(`account_modal.sub_granted_from_purchase`,{tier:e})}
        </p>
        ${w(`free_play.after_grant_heading`,this.steamLicence)}
      </div>
    `:h`
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${n(`account_modal.sub_granted_indefinite`)}
        </p>
      `}renderSteamActions(){let e=h`<o-button
      class="flex-1 min-w-[8rem]"
      variant="secondary"
      width="block"
      size="md"
      translationKey="account_modal.manage_subscription"
      @click=${this.handleManage}
    ></o-button>`;return this.sub.cancelAtPeriodEnd?h`<div class="flex flex-col gap-2">
        ${e}
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${this.steamText(`account_modal.manage_subscription_on_steam_ending`,`account_modal.manage_subscription_on_steam_ending_no_date`)}
        </p>
      </div>`:h`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          ${b}
          ${e}
        </div>
        ${h`<p
      class="text-[11px] text-center text-white/40 leading-snug"
    >
      ${n(`account_modal.manage_subscription_on_steam_no_tier_change`)}
    </p>`}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${n(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}renderActions(e){if(this.isGranted())return this.renderGrantedNote(e);if(this.isSteam())return this.renderSteamActions();let t=u();return this.sub.status===`past_due`?h`
        <div class="flex flex-col gap-2">
          <p class="text-sm text-amber-200/80 leading-snug">
            ${n(`account_modal.sub_past_due_note`,{tier:e})}
          </p>
          ${t?this.renderManageOnWeb():h`<o-button
                  variant="primary"
                  width="block"
                  size="md"
                  translationKey="store.manage_billing"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
      `:this.sub.cancelAtPeriodEnd?t?this.renderManageOnWeb():h`
        <o-button
          variant="primary"
          width="block"
          size="md"
          translationKey="account_modal.reactivate_subscription"
          @click=${this.handleManage}
        ></o-button>
      `:h`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          <o-button
            class="flex-1 min-w-[8rem]"
            variant="primary"
            width="block"
            size="md"
            translationKey="account_modal.change_tier"
            @click=${this.handleChangeTier}
          ></o-button>
          ${t?b:h`<o-button
                  class="flex-1 min-w-[8rem]"
                  variant="secondary"
                  width="block"
                  size="md"
                  translationKey="account_modal.manage_subscription"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
        ${t?this.renderManageOnWeb():b}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${n(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}paidSummary(e){let t=this.periodEnd();if(t===null||this.sub.cancelAtPeriodEnd||T.has(this.sub.status)||y(this.sub)!==null)return null;let r=this.cosmetic?.product?.price;return[e,n(`account_modal.sub_next_payment`,{date:t}),...r?[n(`account_modal.sub_price_monthly`,{price:r})]:[]].join(` · `)}giftSummary(e){let r=this.periodEnd(),i=this.cosmetic?.dailyHardCurrency??0;return[t(this.sub)?n(`account_modal.sub_gift_from_steam`,{tier:e}):n(`account_modal.sub_gift_free`,{tier:e}),...r?[n(`account_modal.sub_gift_ends`,{date:r})]:[],...i>0?[n(`account_modal.sub_gift_daily`,{amount:i.toLocaleString()})]:[]].join(` · `)}renderStacked(e){let t=this.stacked===`paid`?this.paidSummary(e):this.giftSummary(e);return h`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <div class="text-base font-bold text-white leading-snug min-w-0">
            ${t??e}
          </div>
          ${this.renderStatusPill()}
        </div>
        ${t===null?this.renderPeriodLine(e):b}
        ${this.stacked===`paid`?h`<div class="border-t border-white/10 pt-4">
                ${this.renderActions(e)}
              </div>`:b}
      </div>
    `}render(){let{sub:e,cosmetic:t}=this,r=x(`subscriptions`,t?.name??e.tier);return this.stacked===null?h`
      <div class="flex flex-col gap-4">
        <div
          class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
        >
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex flex-col gap-1 min-w-0">
              <div class="text-xl font-bold text-white leading-tight">
                ${r}
              </div>
              ${t?.product?.price?h`<div class="text-sm text-white/50">
                      ${n(`account_modal.sub_price_monthly`,{price:t.product.price})}
                    </div>`:``}
            </div>
            ${this.renderStatusPill()}
          </div>

          ${t?.description?h`<p class="text-sm text-white/70 leading-relaxed">
                  ${t.description}
                </p>`:``}
          ${t?h`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${this.renderPerk(t.hardCurrencySignupBonus,`cosmetics.per_month`)}
                  ${this.renderPerk(t.dailyHardCurrency,`cosmetics.per_day`)}
                </div>`:``}
          ${this.renderPeriodLine(r)}

          <div class="border-t border-white/10 pt-4">
            ${this.renderActions(r)}
          </div>
        </div>
      </div>
    `:this.renderStacked(r)}};r([d({type:Object})],E.prototype,`sub`,void 0),r([d({type:Object})],E.prototype,`cosmetic`,void 0),r([d({type:Boolean})],E.prototype,`steamLicence`,void 0),r([d({type:String})],E.prototype,`stacked`,void 0),E=r([a(`subscription-panel`)],E);var D=class extends S{constructor(...e){super(...e),this.routerName=`subscription`,this.titleKey=`subscription_modal.title`,this.cosmetics=null}renderSignedIn(e){let t=e.player.pastDueSubscription,r=g(e.player)??(t?{tier:t.tier,status:`past_due`,currentPeriodEnd:null,cancelAtPeriodEnd:!1,provider:`stripe`}:null),i=l(e.player);if(!r&&!i)return h`
        <div class="p-6">
          <div
            class="bg-white/5 rounded-xl border border-white/10 p-8 text-center flex flex-col items-center gap-4"
          >
            <p class="text-white/60 text-sm">
              ${n(`subscription_modal.none`)}
            </p>
            <div class="w-full text-left rounded-lg bg-white/5 px-4 py-3">
              ${e.steamLicence?w(`free_play.licence_heading`,!0):w(`free_play.free_heading`)}
            </div>
            <o-button
              variant="primary"
              size="md"
              translationKey="subscription_modal.browse"
              @click=${()=>{this.close(),window.location.hash=`modal=store&tab=subscriptions&from=subscription`}}
            ></o-button>
          </div>
        </div>
      `;let a=r!==null&&i!==null,o=(t,n)=>h`
      <subscription-panel
        .sub=${t}
        .cosmetic=${p(this.cosmetics,t.tier)}
        .steamLicence=${e.steamLicence}
        .stacked=${a?n:null}
        @request-close=${()=>this.close()}
      ></subscription-panel>
    `;return h`
      <div class="custom-scrollbar mr-1">
        <div class="p-6 flex flex-col gap-4">
          ${r?o(r,`paid`):``} ${i?o(i,`gift`):``}
        </div>
      </div>
    `}onOpenExtra(){o().then(e=>{this.cosmetics=e})}};r([c()],D.prototype,`cosmetics`,void 0),D=r([a(`subscription-modal`)],D);export{D as SubscriptionModal};