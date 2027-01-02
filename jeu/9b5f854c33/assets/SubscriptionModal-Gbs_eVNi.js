import{$s as e,Fu as t,Hc as n,Ks as r,Nu as i,Qs as a,Vc as o,Ya as s,Ys as c,Zl as l,Zs as u,ac as d,bd as f,ec as p,gd as m,ho as h,ka as g,mc as _,md as v,nc as y,pd as b,qa as x,qs as S,yd as C}from"./index-TpVpnCcU.js";import"./PlutoniumIcon-qFs_MVY_.js";import{t as w}from"./ProfileMenuModal-CMhWMVv4.js";var T=[`free_play.full_game`,`free_play.ranked`,`free_play.custom_lobbies`,`free_play.account`];function E(e,n=!1){let r=[...T,...n?[`free_play.licence_public_lobbies`,`free_play.licence_verified_name`]:[],...t()?[`free_play.ad_free_steam`]:[]];return d`
    <div class="flex flex-col gap-1.5">
      <div class="text-[10px] uppercase tracking-wider text-white/50">
        ${l(e)}
      </div>
      <ul class="flex flex-col gap-1 text-sm text-white/70">
        ${r.map(e=>d`
            <li class="flex gap-2 leading-snug">
              <span class="text-emerald-400 shrink-0" aria-hidden="true"
                >✓</span
              >
              <span>${l(e)}</span>
            </li>
          `)}
      </ul>
    </div>
  `}var D=new Set([`canceled`,`expired`,`incomplete`,`incomplete_expired`,`past_due`,`paused`,`unpaid`]),O=class extends p{constructor(...e){super(...e),this.cosmetic=null,this.steamLicence=!1,this.stacked=null,this.handleManage=async()=>{let e=await n();e===!1?await r(l(`account_modal.subscription_portal_failed`)):window.open(e,`_blank`,`noopener,noreferrer`)},this.handleChangeTier=()=>{this.dispatchEvent(new CustomEvent(`request-close`,{bubbles:!0,composed:!0})),window.location.hash=`modal=store&tab=subscriptions&from=subscription`},this.handleCancel=async()=>{await S(this.isSteam()?this.steamText(`account_modal.cancel_subscription_confirm_steam`,`account_modal.cancel_subscription_confirm_steam_no_date`):l(`account_modal.cancel_subscription_confirm`),{heading:l(`account_modal.cancel_subscription`)})&&(await _()?(await r(this.isSteam()?this.steamText(`account_modal.cancel_subscription_success_steam`,`account_modal.cancel_subscription_success_steam_no_date`):l(`account_modal.cancel_subscription_success`)),o(),this.reloadPage()):await r(l(`account_modal.cancel_subscription_failed`)))},this.reloadPage=()=>{window.location.reload()}}createRenderRoot(){return this}steamText(e,t){let n=this.periodEnd();return n?l(e,{date:n}):l(t)}periodEnd(){return this.sub.currentPeriodEnd?this.sub.currentPeriodEnd.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`}):null}isGranted(){return v(this.sub)}isSteam(){return this.sub.provider===`steam`}renderStatusPill(){let e=`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border`;if(this.sub.cancelAtPeriodEnd)return d`<span
        class="${e} bg-amber-500/10 border-amber-500/30 text-amber-300"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        ${l(`account_modal.sub_status_canceling`)}
      </span>`;let t=!D.has(this.sub.status),n=l(`account_modal.sub_status_${this.sub.status}`),r=n.startsWith(`account_modal.sub_status_`)?this.sub.status:n;return d`<span
      class="${e} ${t?`bg-green-500/10 border-green-500/30 text-green-300`:`bg-white/5 border-white/15 text-white/60`}"
    >
      <span
        class="w-1.5 h-1.5 rounded-full ${t?`bg-green-400`:`bg-white/40`}"
      ></span>
      ${r}
    </span>`}renderPeriodLine(e){let t=this.periodEnd();if(!t)return y;if(this.isGranted())return this.renderDateLine(l(`account_modal.sub_granted_perks_end_on`,{tier:e,date:t}),!1);if(!this.sub.cancelAtPeriodEnd){let e=this.pushedLine(t);if(e!==null)return this.renderDateLine(e,!1)}let n=this.sub.cancelAtPeriodEnd?`account_modal.sub_status_canceling_on`:`account_modal.sub_renews_on`;return this.renderDateLine(l(n,{date:t}),this.sub.cancelAtPeriodEnd)}pushedLine(e){switch(f(this.sub)){case`dlc`:return l(`account_modal.sub_next_payment_pushed_dlc`,{date:e});case`base`:return l(`account_modal.sub_next_payment_pushed_base`,{date:e});case`gift`:return l(`account_modal.sub_next_payment_pushed_gift`,{date:e});case null:return null}}renderDateLine(e,t){return d`<div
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
    </div>`}renderPerk(e,t){return d`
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
            >${l(t)}</span
          >
        </div>
      </div>
    `}renderManageOnWeb(){return d`
      <p class="text-[11px] text-center text-white/40 leading-snug">
        ${l(`account_modal.manage_subscription_on_web`)}
      </p>
    `}renderGrantedNote(e){return m(this.sub)?d`
      <div class="flex flex-col gap-3">
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${l(`account_modal.sub_granted_from_purchase`,{tier:e})}
        </p>
        ${E(`free_play.after_grant_heading`,this.steamLicence)}
      </div>
    `:d`
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${l(`account_modal.sub_granted_indefinite`)}
        </p>
      `}renderSteamActions(){let e=d`<o-button
      class="flex-1 min-w-[8rem]"
      variant="secondary"
      width="block"
      size="md"
      translationKey="account_modal.manage_subscription"
      @click=${this.handleManage}
    ></o-button>`;if(this.sub.cancelAtPeriodEnd)return d`<div class="flex flex-col gap-2">
        ${e}
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${this.steamText(`account_modal.manage_subscription_on_steam_ending`,`account_modal.manage_subscription_on_steam_ending_no_date`)}
        </p>
      </div>`;let t=d`<p
      class="text-[11px] text-center text-white/40 leading-snug"
    >
      ${l(`account_modal.manage_subscription_on_steam_no_tier_change`)}
    </p>`;return d`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          ${y}
          ${e}
        </div>
        ${t}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${l(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}billingHidden(){return!this.isGranted()&&h()}renderActions(e){if(this.isGranted())return this.renderGrantedNote(e);if(this.isSteam())return this.renderSteamActions();let t=i();return this.sub.status===`past_due`?d`
        <div class="flex flex-col gap-2">
          <p class="text-sm text-amber-200/80 leading-snug">
            ${l(`account_modal.sub_past_due_note`,{tier:e})}
          </p>
          ${t?this.renderManageOnWeb():d`<o-button
                  variant="primary"
                  width="block"
                  size="md"
                  translationKey="store.manage_billing"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
      `:this.sub.cancelAtPeriodEnd?t?this.renderManageOnWeb():d`
        <o-button
          variant="primary"
          width="block"
          size="md"
          translationKey="account_modal.reactivate_subscription"
          @click=${this.handleManage}
        ></o-button>
      `:d`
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
          ${t?y:d`<o-button
                  class="flex-1 min-w-[8rem]"
                  variant="secondary"
                  width="block"
                  size="md"
                  translationKey="account_modal.manage_subscription"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
        ${t?this.renderManageOnWeb():y}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${l(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}paidSummary(e){let t=this.periodEnd();if(t===null||this.sub.cancelAtPeriodEnd||D.has(this.sub.status)||f(this.sub)!==null)return null;let n=h()?void 0:this.cosmetic?.product?.price;return[e,l(`account_modal.sub_next_payment`,{date:t}),...n?[l(`account_modal.sub_price_monthly`,{price:n})]:[]].join(` · `)}giftSummary(e){let t=this.periodEnd(),n=this.cosmetic?.dailyHardCurrency??0;return[m(this.sub)?l(`account_modal.sub_gift_from_steam`,{tier:e}):l(`account_modal.sub_gift_free`,{tier:e}),...t?[l(`account_modal.sub_gift_ends`,{date:t})]:[],...n>0?[l(`account_modal.sub_gift_daily`,{amount:n.toLocaleString()})]:[]].join(` · `)}renderStacked(e){let t=this.stacked===`paid`?this.paidSummary(e):this.giftSummary(e);return d`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <div class="text-base font-bold text-white leading-snug min-w-0">
            ${t??e}
          </div>
          ${this.renderStatusPill()}
        </div>
        ${t===null?this.renderPeriodLine(e):y}
        ${this.stacked===`paid`&&!this.billingHidden()?d`<div class="border-t border-white/10 pt-4">
                ${this.renderActions(e)}
              </div>`:y}
      </div>
    `}render(){let{sub:e,cosmetic:t}=this,n=s(`subscriptions`,t?.name??e.tier);return this.stacked===null?d`
      <div class="flex flex-col gap-4">
        <div
          class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
        >
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex flex-col gap-1 min-w-0">
              <div class="text-xl font-bold text-white leading-tight">
                ${n}
              </div>
              ${t?.product?.price&&!h()?d`<div class="text-sm text-white/50">
                      ${l(`account_modal.sub_price_monthly`,{price:t.product.price})}
                    </div>`:``}
            </div>
            ${this.renderStatusPill()}
          </div>

          ${t?.description?d`<p class="text-sm text-white/70 leading-relaxed">
                  ${t.description}
                </p>`:``}
          ${t?d`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${this.renderPerk(t.hardCurrencySignupBonus,`cosmetics.per_month`)}
                  ${this.renderPerk(t.dailyHardCurrency,`cosmetics.per_day`)}
                </div>`:``}
          ${this.renderPeriodLine(n)}
          ${this.billingHidden()?y:d`<div class="border-t border-white/10 pt-4">
                  ${this.renderActions(n)}
                </div>`}
        </div>
      </div>
    `:this.renderStacked(n)}};c([a({type:Object})],O.prototype,`sub`,void 0),c([a({type:Object})],O.prototype,`cosmetic`,void 0),c([a({type:Boolean})],O.prototype,`steamLicence`,void 0),c([a({type:String})],O.prototype,`stacked`,void 0),O=c([e(`subscription-panel`)],O);var k=class extends w{constructor(...e){super(...e),this.routerName=`subscription`,this.titleKey=`subscription_modal.title`,this.cosmetics=null}renderSignedIn(e){let t=e.player.pastDueSubscription,n=C(e.player)??(t?{tier:t.tier,status:`past_due`,currentPeriodEnd:null,cancelAtPeriodEnd:!1,provider:`stripe`}:null),r=b(e.player);if(!n&&!r)return d`
        <div class="p-6">
          <div
            class="bg-white/5 rounded-xl border border-white/10 p-8 text-center flex flex-col items-center gap-4"
          >
            <p class="text-white/60 text-sm">
              ${l(`subscription_modal.none`)}
            </p>
            <div class="w-full text-left rounded-lg bg-white/5 px-4 py-3">
              ${e.steamLicence?E(`free_play.licence_heading`,!0):E(`free_play.free_heading`)}
            </div>
            ${h()?y:d`<o-button
                    variant="primary"
                    size="md"
                    translationKey="subscription_modal.browse"
                    @click=${()=>{this.close(),window.location.hash=`modal=store&tab=subscriptions&from=subscription`}}
                  ></o-button>`}
          </div>
        </div>
      `;let i=n!==null&&r!==null,a=(t,n)=>d`
      <subscription-panel
        .sub=${t}
        .cosmetic=${x(this.cosmetics,t.tier)}
        .steamLicence=${e.steamLicence}
        .stacked=${i?n:null}
        @request-close=${()=>this.close()}
      ></subscription-panel>
    `;return d`
      <div class="custom-scrollbar mr-1">
        <div class="p-6 flex flex-col gap-4">
          ${n?a(n,`paid`):``} ${r?a(r,`gift`):``}
        </div>
      </div>
    `}onOpenExtra(){g().then(e=>{this.cosmetics=e})}};c([u()],k.prototype,`cosmetics`,void 0),k=c([e(`subscription-modal`)],k);export{k as SubscriptionModal};