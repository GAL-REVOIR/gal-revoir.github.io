import{$c as e,$s as t,Al as n,Bc as r,Bl as i,Ci as a,Co as o,Cu as s,Ei as c,Eo as l,Gl as u,Ju as d,Kn as f,Ks as p,L as m,Ma as h,Ml as g,N as _,Nl as ee,Ns as te,Ol as v,P as ne,Qr as re,Qs as y,Rf as b,Rl as x,Ro as ie,Si as S,To as C,Va as ae,Wa as oe,Xr as se,Xs as ce,Xu as w,Yd as T,Ys as E,Zi as le,Zl as D,Zr as O,Zs as k,_r as ue,aa as A,ac as j,as as M,bo as de,cs as N,da as fe,ds as pe,du as me,ea as he,ec as P,fc as ge,fd as _e,gf as F,gr as I,hf as L,ka as R,ll as ve,nc as z,nt as ye,oa as B,ps as be,qr as xe,qs as Se,qt as Ce,ra as we,rl as Te,ro as V,ru as Ee,sc as H,so as De,ss as U,su as W,tl as Oe,us as ke,vr as Ae,wo as je,xi as Me,xo as G,yl as K}from"./index-TpVpnCcU.js";import{t as Ne}from"./GameStartAlertController-h6SdmvdV.js";import{r as Pe,t as Fe}from"./MapDetails-BnPVYi_k.js";import{t as Ie}from"./LobbyScenario-DEXGs767.js";import"./InsufficientCurrencyDialog-D_ONS59o.js";import{t as Le}from"./LobbyScenarioCard-CdK71EgO.js";import"./PlutoniumIcon-qFs_MVY_.js";import{i as Re}from"./SteamLogo-BXIqSP0-.js";import"./CopyButton-CfRZ0y3z.js";import"./CosmeticCard-DeYrMrOU.js";import{t as ze}from"./CosmeticPreviewBubble-C1PisFTk.js";import"./CosmeticPreviewModal-CmwLvViU.js";import"./CosmeticPreview-CfIXUmn_.js";import"./PurchaseButton-B3m4dhPR.js";import{i as Be,t as q}from"./InventoryItemTile-_iS-6ewv.js";import{a as Ve}from"./GameConfigHelpers-wlAi03Tx.js";function He(e,t,n){let r=e.findIndex(e=>e.gameID===t),i=e[(r<0?e.length:r)-1];return i!==void 0&&i.startsAt===void 0&&!n(i)}var J=class extends P{constructor(...e){super(...e),this.resolved=null,this.returnFocusTo=null,this.onKeyDown=e=>{let t=this.nestedConfirm();if(e.key===`Tab`&&t===null){let t=this.focusables();if(t.length===0)return;let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):e.shiftKey||i!==r&&a||(e.preventDefault(),n.focus())}else e.key===`Escape`&&(e.stopPropagation(),e.preventDefault(),t===null?this.onClose?.():t.dispatchEvent(new CustomEvent(`cancel`)))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null,window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.querySelector(`[data-buy-close]`)?.focus()}nestedConfirm(){let e=document.querySelectorAll(`body > confirm-dialog`);if(e.length>0)return e[e.length-1];let t=this.querySelectorAll(`confirm-dialog`);return t.length>0?t[t.length-1]:null}focusables(){return[...this.querySelectorAll(`[data-buy-panel] button:not([disabled]), [data-buy-panel] [href], [data-buy-panel] input, [data-buy-panel] [tabindex]:not([tabindex='-1'])`)].filter(e=>!e.closest(`[hidden]`))}renderCredits(e){let t=e.cosmetic,n=t?.artist,r=de(t?.aiDisclosed,n);return!n&&!r?z:j`<div
      data-buy-credits
      class="flex flex-col text-xs text-white/60"
    >
      ${n?j`<span data-buy-artist
              >${D(`cosmetics.artist_label`)}
              <span class="font-medium text-white/90">${n}</span></span
            >`:z}
      ${r?j`<span data-buy-ai>${D(r)}</span>`:z}
    </div>`}renderAction(e){let t=Be(e);if(t!==null)return j`<div
        data-buy-unlock
        class="flex items-center gap-2 rounded-lg border border-dashed border-white/40 px-3 py-2 text-sm text-white/80"
      >
        ${q}
        <span
          ><span class="font-bold text-white"
            >${D(`inventory.buy_how_to_unlock`)}</span
          >
          ${t}</span
        >
      </div>`;let n=e.cosmetic;if(n===null)return z;let r=V(n,`hard`),i=V(n,`soft`),a=r?.saleLabel??i?.saleLabel??null;return j`<div class="flex flex-col gap-2">
      ${a?j`<span
              data-buy-sale-label
              class="text-xs font-bold uppercase tracking-wide text-white"
              >${a}</span
            >`:z}
      <purchase-button
        .priceHard=${r?.price??null}
        .priceSoft=${i?.price??null}
        .listPriceHard=${r?.listPrice??null}
        .listPriceSoft=${i?.listPrice??null}
        .promotion=${n.promotion??null}
        .rarity=${e.cosmetic?.rarity??`common`}
        .itemName=${C(e)}
        .busyKey=${e.key}
        .onPurchaseHard=${r?e=>this.onPurchase(`hard`,e):void 0}
        .onPurchaseSoft=${i?e=>this.onPurchase(`soft`,e):void 0}
      ></purchase-button>
    </div>`}render(){let e=this.resolved;if(e===null)return z;let t=G(e);return j`<div
      data-inventory-buy
      role="dialog"
      aria-modal="true"
      aria-label=${t}
      class="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
      @click=${e=>{e.target===e.currentTarget&&this.onClose?.()}}
    >
      <div
        data-buy-panel
        class="flex max-h-[90vh] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-t-2xl border border-white/15 bg-zinc-900 p-5 shadow-2xl sm:rounded-2xl"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex min-w-0 flex-col gap-1">
            <span class="text-xs font-semibold text-white/60"
              >${l(e)}</span
            >
            <h2 class="truncate text-lg font-bold capitalize text-white">
              ${C(e)}
            </h2>
            <span
              class="w-fit rounded-full border px-2.5 py-0.5 text-xs font-black uppercase tracking-wider ${o(e)}"
              >${je(e)}</span
            >
            ${this.renderCredits(e)}
          </div>
          <button
            type="button"
            data-buy-close
            aria-label=${D(`common.close`)}
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5 text-white/70 hover:bg-white/15 hover:text-white"
            @click=${()=>this.onClose?.()}
          >
            ✕
          </button>
        </div>
        <div
          class="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-black/40 p-3"
        >
          <cosmetic-preview
            .resolved=${e}
            size="detail"
          ></cosmetic-preview>
        </div>
        ${this.renderAction(e)}
      </div>
    </div>`}};E([y({attribute:!1})],J.prototype,`resolved`,void 0),E([y({attribute:!1})],J.prototype,`onPurchase`,void 0),E([y({attribute:!1})],J.prototype,`onClose`,void 0),J=E([t(`inventory-buy-dialog`)],J);var Y={kind:`join_lobby`},X=5,Ue=83,We=8,Ge=72,Ke=new Set([`pattern`,`skin`,`flag`,`crown`,`effect`]);function qe(e){let t=De(),n=e.filter(e=>e.relationship===`purchasable`&&Ke.has(e.type)&&Ce(e.cosmetic,t)),{deal:r,new:i,sale:a}=ye(n,1/0),o=[...r?[r]:[],...i,...a],s=new Set(o.flatMap(e=>e.map(e=>e.key))),c=e=>e.type===`pattern`||e.type===`skin`,l=[...h(n.filter(c)),...n.filter(e=>!c(e)).map(e=>[e])].filter(e=>!e.some(e=>s.has(e.key)));return[...o,...l].map(e=>e[0])}var Z=class extends P{constructor(...e){super(...e),this.picks=[],this.perRow=X,this.start=0,this.viewing=null,this.previewing=null,this.openedAs=null,this.tracker=null,this.loadSeq=0,this.resize=null,this.measured=null,this.onChanged=()=>{this.load()}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.tracker=new ve,document.addEventListener(U,this.onChanged),document.addEventListener(`userMeResponse`,this.onChanged),this.load()}disconnectedCallback(){document.removeEventListener(U,this.onChanged),document.removeEventListener(`userMeResponse`,this.onChanged),this.tracker?.flush(),this.tracker?.dispose(),this.tracker=null,this.resize?.disconnect(),this.resize=null,this.measured=null,super.disconnectedCallback()}async load(){let e=++this.loadSeq;try{let[t,n]=await Promise.all([R(),r()]);if(e!==this.loadSeq)return;this.picks=qe(oe(t,n,null)),this.start>=this.picks.length&&(this.start=0)}catch{e===this.loadSeq&&(this.picks=[])}}updated(){this.watchWidth();let e=this.tracker;if(e!==null&&typeof IntersectionObserver<`u`){e.releaseDetached();for(let t of this.querySelectorAll(`[data-lobby-store-item][data-cosmetic-key]`))e.observe(t,t.dataset.cosmeticKey,Y)}}trackClick(e){try{this.tracker?.click(e.key,Y)}catch{}}watchWidth(){let e=this.querySelector(`[data-lobby-store]`);e!==this.measured&&typeof ResizeObserver<`u`&&(this.resize??=new ResizeObserver(([e])=>this.fit(e.contentRect.width)),this.resize.disconnect(),this.measured=e,e&&this.resize.observe(e))}fit(e){let t=Math.floor((e-Ge+We)/91);this.perRow=Math.max(1,Math.min(X,t))}visible(){let e=this.picks.length;return Array.from({length:Math.min(this.perRow,e)},(t,n)=>this.picks[(this.start+n)%e])}step(e){let t=this.picks.length;this.start=((this.start+e)%t+t)%t}renderArrow(e){if(this.picks.length<=this.perRow)return z;let t=e>0;return j`<button
      type="button"
      ?data-lobby-store-next=${t}
      ?data-lobby-store-previous=${!t}
      aria-label=${D(t?`public_lobby.store_row_next`:`public_lobby.store_row_previous`)}
      class="flex h-11 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-2xl font-bold text-white/60 hover:bg-white/10 hover:text-white"
      @click=${()=>this.step(e)}
    >
      ${t?`›`:`‹`}
    </button>`}open(e){this.trackClick(e),this.openedAs=be(),ze(e)?this.previewing=e:this.viewing=e}async buy(e,t,n){let r=await ae(e,t,Y,void 0,this.openedAs,n);switch(r.kind){case`owned`:this.viewing=null,this.previewing=null,r.notice&&await p(r.notice);return;case`insufficient`:return r.info;case`unreachable`:await p(D(`win_modal.server_unreachable`));return;case`unconfirmed`:await p(D(`win_modal.purchase_unconfirmed`));return;case`signed_out`:case`failed`:await p(D(`win_modal.purchase_failed_not_charged`));return;default:return}}renderDialog(){let e=this.viewing;return e===null?z:j`<inventory-buy-dialog
      .resolved=${e}
      .onPurchase=${(t,n)=>this.buy(e,t,n)}
      .onClose=${()=>this.viewing=null}
    ></inventory-buy-dialog>`}renderPreview(){let e=this.previewing;return e===null?z:j`<cosmetic-preview-modal
      .resolved=${e}
      .action=${this.renderBuy(e)}
      @close-preview=${()=>this.previewing=null}
    ></cosmetic-preview-modal>`}renderBuy(e){let t=e.cosmetic;if(t===null)return;let n=V(t,`hard`),r=V(t,`soft`);return j`<purchase-button
      .priceHard=${n?.price??null}
      .priceSoft=${r?.price??null}
      .listPriceHard=${n?.listPrice??null}
      .listPriceSoft=${r?.listPrice??null}
      .promotion=${t.promotion??null}
      .rarity=${e.cosmetic?.rarity??`common`}
      .itemName=${C(e)}
      .busyKey=${e.key}
      .onPurchaseHard=${n?t=>this.buy(e,`hard`,t):void 0}
      .onPurchaseSoft=${r?t=>this.buy(e,`soft`,t):void 0}
    ></purchase-button>`}render(){if(this.picks.length===0)return z;let e=this.visible();return j`
      <section data-lobby-store class="mt-6 pb-6">
        <h3
          class="mb-3 text-center text-[10px] font-bold uppercase tracking-widest text-white/40"
        >
          ${D(`public_lobby.store_row_title`)}
        </h3>
        <div class="flex items-center justify-center gap-1">
          ${this.renderArrow(-this.perRow)}
          <div
            class="grid gap-2"
            style="grid-template-columns: repeat(${e.length}, ${Ue}px)"
          >
            ${e.map(e=>j`
                <button
                  type="button"
                  data-lobby-store-item
                  data-cosmetic-key=${e.key}
                  aria-label=${G(e)}
                  class="block h-full min-w-0 cursor-pointer rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  @click=${()=>this.open(e)}
                >
                  <cosmetic-card
                    class="block h-full"
                    showNewBadge
                    compact
                    .showName=${!1}
                    .showSwatches=${!1}
                    .interactive=${!1}
                    .resolved=${e}
                  ></cosmetic-card>
                </button>
              `)}
          </div>
          ${this.renderArrow(this.perRow)}
        </div>
        ${this.renderDialog()} ${this.renderPreview()}
      </section>
    `}};E([k()],Z.prototype,`picks`,void 0),E([k()],Z.prototype,`perRow`,void 0),E([k()],Z.prototype,`start`,void 0),E([k()],Z.prototype,`viewing`,void 0),E([k()],Z.prototype,`previewing`,void 0),Z=E([t(`lobby-store-row`)],Z);var Q=`lobby_store`,$=class extends re{constructor(...e){super(...e),this.eventBus=null,this.players=[],this.playerCount=0,this.previewPlayerCount=null,this.gameConfig=null,this.currentLobbyId=``,this.currentClientID=``,this.nationCount=null,this.myFriends=[],this.clanOverflowBlocked=!1,this.scenario=null,this.lobbyStartAt=null,this.serverTimeOffset=0,this.isConnecting=!0,this.lobbyCreatorClientID=null,this.isStaff=!1,this.hostedLobbies=[],this.hostedLobbiesLoaded=!1,this.scheduledQueue=null,this.boosted=null,this.activeBoosters=[],this.userMe=!1,this.ctaSettings=new s,this.publicQueues={},this.boostPriceHard=null,this.boostRequestInFlight=!1,this.boostRetryHeld=!1,this.showBoostConfirm=!1,this.insufficientInfo=null,this.showStoreRow=!1,this.storeArmDecidedFor=``,this.storeArmAwaitsAccount=!1,this.hardBalance=0,this.hostedServerTimeOffset=0,this.gameStartAlert=new Ne(this,()=>this.currentLobbyId!==``),this.leaveLobbyOnClose=!0,this.countdownTimerId=null,this.handledJoinTimeout=!1,this.pendingPlayAttempt=!1,this.hostedLobbySocket=new c(e=>{this.hostedServerTimeOffset=K(e.serverTime),this.hostedLobbies=e.games?.hosted??[],this.publicQueues=e.games??{},this.hostedLobbiesLoaded=!0}),this.kickPlayer=async(e,t)=>{let n=this.players.find(t=>t.clientID===e);n!==void 0&&await Se(D(`player_panel.kick_confirm`,{name:t??n.username}))&&this.dispatchEvent(new CustomEvent(`kick-player`,{detail:{target:e},bubbles:!0,composed:!0}))},this.handleLobbyInfo=e=>{let t=e.lobby,n=this.clanOverflowBlocked;this.currentClientID=e.myClientID,this.myFriends=e.myFriends??[],this.clanOverflowBlocked=e.clanOverflowBlocked,this.isConnecting&&t.clients&&(this.isConnecting=!1),this.updateFromLobby({...t,startsAt:t.startsAt??void 0}),this.isSpectating&&this.clanOverflowBlocked?(!n||this.pendingPlayAttempt)&&this.showMessage(D(`private_lobby.clan_team_full`),`red`):n&&!this.clanOverflowBlocked&&!this.isSpectating&&this.showMessage(D(`private_lobby.clan_team_promoted`),`green`),this.pendingPlayAttempt=!1},this.onScenarioLoaded=()=>this.requestUpdate(),this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onSessionReauth=()=>{this.storeArmDecidedFor=``,this.showStoreRow=!1,this.storeArmAwaitsAccount=!0},this.onExperimentsChanged=()=>{this.storeArmAwaitsAccount&&(this.storeArmAwaitsAccount=!1,this.requestUpdate())}}isPrivateLobby(){return this.gameConfig?.gameType===F.Private}get isSpectating(){return this.players.find(e=>e.clientID===this.currentClientID)?.spectator===!0}setSpectating(e){this.pendingPlayAttempt=!e,this.eventBus?.emit(new xe(e))}renderHeaderSlot(){if(!this.currentLobbyId)return O({title:D(`private_lobby.title`),onBack:()=>this.closeAndLeave(),ariaLabel:D(`common.close`)});let e=this.gameConfig?.gameType===F.Public&&this.gameConfig.gameMode!==L.Team,t=this.gameConfig!==null&&!e,n=t?j`<copy-button .lobbyId=${this.currentLobbyId}></copy-button>`:void 0,r=t?Le():void 0;return O({titleContent:j`<div
        class="flex flex-1 min-w-0 flex-wrap items-center gap-x-4 gap-y-2"
      >
        <span class="${se}"
          >${D(`public_lobby.title`)}</span
        >
        <div class="ml-auto flex flex-wrap items-center justify-end gap-2">
          ${this.renderQueuePosition()}${this.renderBoost()}${this.renderXpBooster()}${this.gameStartAlert.renderBell()}
        </div>
      </div>`,onBack:()=>this.closeAndLeave(),ariaLabel:D(`common.close`),rightContent:r?j`<div class="flex items-center gap-2">${n}${r}</div>`:n})}renderSpectateToggle(){if(this.isConnecting)return j``;let e=this.isSpectating,t=this.clanOverflowBlocked,n=e=>`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest transition ${e?`bg-white text-black`:`text-white/60 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-white/60`}`;return j`
      <div class="flex items-center gap-1 rounded-xl bg-white/5 p-1">
        <button
          class=${n(!e)}
          ?disabled=${!e||t}
          title=${t?D(`private_lobby.clan_team_full`):z}
          @click=${()=>this.setSpectating(!1)}
        >
          ${D(`private_lobby.play`)}
        </button>
        <button
          class=${n(e&&!t)}
          ?disabled=${e&&!t}
          @click=${()=>this.setSpectating(!0)}
        >
          ${D(`private_lobby.spectate`)}
        </button>
      </div>
    `}queuePosition(){if(this.scheduledQueue===null||this.isConnecting)return null;let e=(this.publicQueues[this.scheduledQueue]??[]).findIndex(e=>e.gameID===this.currentLobbyId);return e<0?null:e+1}renderQueuePosition(){let e=this.queuePosition();return e===null?z:j`<span
      class="text-[10px] font-bold uppercase tracking-widest text-white/60 shrink-0 tabular-nums"
      >${D(`public_lobby.queue_position`,{position:e})}</span
    >`}renderXpBooster(){return this.activeBoosters.length===0||this.scheduledQueue===null||this.isConnecting?z:this.activeBoosters.map(e=>{let t=e.kind===`caps`;return j`<span
        data-lobby-xp-booster=${e.kind}
        class="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full shrink-0 border ${t?`bg-amber-400/15 text-amber-300 border-amber-400/40`:`bg-malibu-blue/15 text-aquarius border-malibu-blue/40`}"
        title=${D(t?`xp_booster.lobby_tooltip_caps`:`xp_booster.lobby_tooltip`)}
        >${D(t?`xp_booster.lobby_badge_caps`:`xp_booster.lobby_badge`,{multiplier:m(e.multiplierPermille),left:e.chargesLeft})}</span
      >`})}applyUserMe(e){this.userMe=e;let t=e===!1?void 0:e.player.xpBoosters;this.activeBoosters=_.flatMap(e=>ne(t,e)??[])}renderBoost(){return this.scheduledQueue===null||this.isConnecting?z:this.boosted?j`<span
        class="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-green-500/15 text-green-400 border border-green-500/30 shrink-0"
        title=${D(`public_lobby.boosted_tooltip`)}
        >${D(`public_lobby.boosted`)}</span
      >`:this.boosted===null||this.boostPriceHard===null||!this.boostRetryHeld&&(this.lobbyStartAt!==null||!He(this.publicQueues[this.scheduledQueue]??[],this.currentLobbyId,e=>e.boosted===!0||e.custom===!0))?z:j`<button
      class="flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-green-500/15 text-green-400 border border-green-500/30 hover:bg-green-500/25 transition-all shrink-0 disabled:opacity-50"
      title=${D(`public_lobby.boost_tooltip`)}
      ?disabled=${this.boostRequestInFlight}
      @click=${()=>this.showBoostConfirm=!0}
    >
      ${D(`public_lobby.boost`)}
      <plutonium-icon .size=${12}></plutonium-icon>
      <span class="tabular-nums">${this.boostPriceHard}</span>
    </button>`}async handleBoost(){let e=this.boostPriceHard,t=this.currentLobbyId;if(this.boostRequestInFlight||e===null||!t)return;this.boostRequestInFlight=!0;let n=await ge(t);n.ok||this.currentLobbyId!==t||(this.boostRequestInFlight=!1,n.status===402?this.insufficientInfo={currency:D(`cosmetics.hard`),shortfall:Math.max(1,e-this.hardBalance),item:D(`public_lobby.boost_item`),canTopUp:!0}:(this.boostRetryHeld=n.status!==409&&n.status!==403,u(D(n.status===409?`public_lobby.boost_unavailable`:`public_lobby.boost_failed`),`red`,3e3)))}willUpdate(e){super.willUpdate(e),this.decideStoreArm()}decideStoreArm(){if(!this.isModalOpen||!this.currentLobbyId||this.isConnecting||this.storeArmAwaitsAccount||this.storeArmDecidedFor===this.currentLobbyId)return;this.storeArmDecidedFor=this.currentLobbyId;let e=H.isOnGamePortal()?null:pe(Q);this.showStoreRow=e!==null&&e.variant!==`control`,e!==null&&ke(Q,`ui`)}renderBody(){if(!this.currentLobbyId)return this.renderJoinForm();let e=this.lobbyStartAt===null?null:g(this.lobbyStartAt,this.serverTimeOffset),t=e===null?this.isPrivateLobby()?D(`private_lobby.joined_waiting`):D(`public_lobby.waiting_for_players`):e>0?D(`public_lobby.starting_in`,{time:i(e)}):D(`public_lobby.started`),n=this.gameConfig?.maxPlayers??0,r=this.isConnecting&&this.previewPlayerCount!==null?this.previewPlayerCount:this.players?.filter(e=>!e.spectator).length??0,a=this.isPrivateLobby()?this.lobbyCreatorClientID??``:``;return j`
      <div class="flex flex-col h-full">
        <div class="flex-1 custom-scrollbar p-6 space-y-4 mr-1">
          <jj-tracker></jj-tracker>
          ${this.gameConfig?this.renderGameConfig():j``}
          ${this.isConnecting?j`
                  <div
                    class="${this.gameConfig?`min-h-[96px]`:`min-h-[240px]`} flex flex-col items-center justify-center gap-4"
                  >
                    <div
                      class="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"
                    ></div>
                    <p class="text-center text-white/80 text-sm">
                      ${D(`public_lobby.connecting`)}
                    </p>
                  </div>
                `:j`
                  <feedback-poll-spot
                    place="lobby"
                    class="block empty:hidden"
                  ></feedback-poll-spot>
                  ${this.showStoreRow?j`<lobby-store-row></lobby-store-row>`:z}
                  ${this.players.length>0?j`
                          <lobby-player-view
                            class="mt-6"
                            .gameMode=${this.gameConfig?.gameMode??L.FFA}
                            .clients=${this.players}
                            .lobbyCreatorClientID=${a}
                            .currentClientID=${this.currentClientID}
                            .onKickPlayer=${this.isStaff?this.kickPlayer:void 0}
                            .myFriends=${this.myFriends}
                            .anonymizeNames=${this.gameConfig?.anonymizeNames??!1}
                            .teamCount=${this.gameConfig?.playerTeams??2}
                            .isPublicGame=${this.gameConfig?.gameType===F.Public}
                            .nationCount=${this.scenario===null?Ve(this.gameConfig?.nations??`default`,this.nationCount??0):0}
                          ></lobby-player-view>
                        `:``}
                `}
        </div>

        ${j`
          <div
            class="p-6 lg:p-6 border-t border-white/10 bg-black/60 backdrop-blur-md shrink-0 sticky bottom-0 z-10"
          >
            <div
              class="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between gap-3"
            >
              <div class="flex flex-col">
                <span
                  class="text-[10px] font-bold uppercase tracking-widest text-white/40"
                  >${D(`public_lobby.status`)}</span
                >
                <span class="text-sm font-bold text-white">${t}</span>
              </div>
              ${this.renderSpectateToggle()}
              ${n>0?j`
                      <div
                        class="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-widest"
                      >
                        <span>${r}/${n}</span>
                        <svg
                          class="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.972 0 004 15v3H1v-3a3 3 0 013.75-2.906z"
                          ></path>
                        </svg>
                      </div>
                    `:j``}
            </div>
          </div>
        `}
        ${this.showBoostConfirm&&this.boostPriceHard!==null?j`<confirm-dialog
                .heading=${D(`public_lobby.boost_confirm_title`)}
                .message=${D(`public_lobby.boost_confirm_body`,{price:this.boostPriceHard})}
                variant="warning"
                .confirmText=${D(`public_lobby.boost_confirm`)}
                @cancel=${()=>this.showBoostConfirm=!1}
                @confirm=${()=>{this.showBoostConfirm=!1,this.handleBoost()}}
              ></confirm-dialog>`:``}
        <insufficient-currency-dialog
          .info=${this.insufficientInfo}
          @close=${()=>this.insufficientInfo=null}
        ></insufficient-currency-dialog>
      </div>
    `}renderJoinForm(){return j`
      <div class="custom-scrollbar p-6 space-y-4 mr-1">
        <form @submit=${this.joinLobbyFromInput}>
          <div class="flex flex-col gap-3">
            <div class="flex gap-2">
              <input
                type="text"
                id="lobbyIdInput"
                placeholder=${D(`private_lobby.enter_id`)}
                @keyup=${this.handleChange}
                class="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono text-sm tracking-wider"
              />
              <o-button
                variant="ghost"
                size="md"
                iconPosition="only"
                .title=${D(`common.paste`)}
                .icon=${j`<svg
                  stroke="currentColor"
                  fill="currentColor"
                  stroke-width="0"
                  viewBox="0 0 32 32"
                  height="18px"
                  width="18px"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M 15 3 C 13.742188 3 12.847656 3.890625 12.40625 5 L 5 5 L 5 28 L 13 28 L 13 30 L 27 30 L 27 14 L 25 14 L 25 5 L 17.59375 5 C 17.152344 3.890625 16.257813 3 15 3 Z M 15 5 C 15.554688 5 16 5.445313 16 6 L 16 7 L 19 7 L 19 9 L 11 9 L 11 7 L 14 7 L 14 6 C 14 5.445313 14.445313 5 15 5 Z M 7 7 L 9 7 L 9 11 L 21 11 L 21 7 L 23 7 L 23 14 L 13 14 L 13 26 L 7 26 Z M 15 16 L 25 16 L 25 28 L 15 28 Z"
                  ></path>
                </svg>`}
                @click=${this.pasteFromClipboard}
              ></o-button>
            </div>
            <div class="flex gap-2">
              <div class="flex-[2]">
                <o-button
                  title=${D(`private_lobby.join_lobby`)}
                  width="block"
                  submit
                ></o-button>
              </div>
              <div class="flex-1">
                <o-button
                  variant="ghost"
                  title=${D(`private_lobby.spectate`)}
                  width="block"
                  @click=${this.spectateLobbyFromInput}
                ></o-button>
              </div>
            </div>
          </div>
        </form>
        ${this.renderHostedLobbies()}
      </div>
    `}renderHostedLobbies(){let e;return e=this.hostedLobbiesLoaded?this.hostedLobbies.length===0?j`<p class="text-sm text-white/50">
        ${D(`private_lobby.no_open_lobbies`)}
      </p>`:j`<div class="flex flex-col gap-2">
        ${this.hostedLobbies.map(e=>this.renderHostedLobbyRow(e))}
      </div>`:j`<div class="flex justify-center py-3">
        <div
          class="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"
        ></div>
      </div>`,j`
      <div class="pt-2">
        <div
          class="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2"
        >
          ${D(`private_lobby.open_lobbies`)}
        </div>
        ${e}
      </div>
    `}renderHostedLobbyRow(e){let t=e.gameConfig,r=e.scenario,o=t?.customMap,s=r?S(r.id,this.onScenarioLoaded)??D(`scenario_picker.lobby_label`):o?S(o.id,this.onScenarioLoaded)??D(`custom_maps.lobby_label`):t?n(t.gameMap)??t.gameMap:``,c=r?a(r.id,r.version):o?a(o.id,o.version):t?M(`maps/${encodeURIComponent(x(t.gameMap))}/thumbnail.webp`):``,l=t&&!r?B(t,null):[],u=r?0:t?.disabledUnits?.length??0,d=e.featured?e.label:void 0,f=d===void 0?`text-white`:{gold:`text-amber-300`,blue:`text-sky-300`,green:`text-emerald-300`,red:`text-rose-300`}[e.accent??`gold`],p=t?v(t):``,m=d?[s,p].filter(Boolean).join(` · `):p,h=e.startsAt??e.autoStartAt,_=h===void 0?void 0:g(h,this.hostedServerTimeOffset);return j`
      <button
        type="button"
        @click=${()=>this.joinHostedLobby(e)}
        class="w-full px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 active:bg-white/15 transition-all flex items-center gap-3 text-left"
      >
        <img
          src=${c}
          alt=${s}
          class="w-12 h-12 rounded-lg object-cover border border-white/10 shrink-0"
          @error=${e=>{e.target.style.display=`none`}}
        />
        <div class="flex flex-col flex-1 min-w-0">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-sm font-bold truncate ${f}"
              >${d??s}</span
            >
            ${e.custom?j`<span
                    class="px-1.5 py-0.5 bg-orange-500 text-white text-[10px] rounded font-bold uppercase tracking-wider shrink-0"
                    >${D(`public_lobby.custom`)}</span
                  >`:``}
          </div>
          <span class="text-xs text-white/60">${m}</span>
          ${l.length>0||u>0?j`<div class="flex flex-wrap gap-1 mt-1">
                  ${l.map(e=>j`<span
                      class="px-1.5 py-0.5 bg-white/10 text-white/70 text-[10px] rounded font-bold"
                      >${A(e)}</span
                    >`)}
                  ${u>0?j`<span
                          class="px-1.5 py-0.5 bg-red-500/20 text-red-200 text-[10px] rounded font-bold border border-red-500/30"
                          >${D(`private_lobby.disabled_units`)}:
                          ${u}</span
                        >`:``}
                </div>`:``}
        </div>
        <div class="flex flex-col items-end gap-1 shrink-0">
          <div class="flex items-center gap-1 text-white/80 text-xs font-bold">
            ${e.numClients}${t?.maxPlayers?`/${t.maxPlayers}`:``}
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.972 0 004 15v3H1v-3a3 3 0 013.75-2.906z"
              ></path>
            </svg>
          </div>
          ${_===void 0?``:j`<span
                  class="text-amber-300 text-xs font-bold tabular-nums"
                  title=${D(`host_modal.auto_start_timer`)}
                  >${_>0?i(_):D(`public_lobby.starting_game`)}</span
                >`}
        </div>
      </button>
    `}async joinHostedLobby(e){let t=e.gameID;this.startTrackingLobby(t,e);try{await this.checkActiveLobby(t)||(this.resetTrackingState(),this.showMessage(D(`private_lobby.not_found`),`red`))}catch(e){console.error(`Error joining hosted lobby:`,e),this.resetTrackingState(),this.showMessage(D(`private_lobby.error`),`red`)}}onOpen(e){this.leaveLobbyOnClose=!0,this.hostedLobbiesLoaded=!1,this.hostedLobbySocket.start(),te().then(e=>{this.isStaff=e!==!1&&_e(e.claims.role)}),r().then(e=>{this.hardBalance=e===!1?0:e.player.currency?.hard??0}),R().then(e=>{this.boostPriceHard=e?.mapBoost?.priceHard??null});let t=typeof e?.lobbyId==`string`?e.lobbyId:``,n=e?.lobbyInfo;t&&(this.startTrackingLobby(t,n),n||this.handleUrlJoin(t,e?.spectate===!0))}async handleUrlJoin(e,t=!1){try{if(await this.checkActiveLobby(e,t))return;switch(await this.checkArchivedGame(e)){case`success`:case`redirected`:return;case`not_found`:this.resetTrackingState(),this.showMessage(D(`private_lobby.not_found`),`red`);return;case`version_mismatch`:this.resetTrackingState(),this.showMessage(D(`private_lobby.version_mismatch`),`red`);return;case`error`:this.resetTrackingState(),this.showMessage(D(`private_lobby.error`),`red`);return}}catch(e){console.warn(`Error checking lobby from URL:`,e),this.resetTrackingState(),this.showMessage(D(`private_lobby.error`),`red`)}}startTrackingLobby(e,t){this.currentLobbyId=e,this.currentClientID=``,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.gameConfig=null,this.players=[],this.previewPlayerCount=null,this.nationCount=null,this.scenario=null,this.lobbyStartAt=null,this.serverTimeOffset=0,this.lobbyCreatorClientID=null,this.resetBoost(),this.gameStartAlert.reset(),this.isConnecting=!0,this.handledJoinTimeout=!1,this.startLobbyUpdates(),t&&(this.updateFromLobby(t),`numClients`in t&&(this.previewPlayerCount=t.numClients),`clients`in t&&t.clients&&(this.isConnecting=!1))}resetTrackingState(){this.stopLobbyUpdates(),this.currentLobbyId=``,this.currentClientID=``,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.isConnecting=!1}leaveLobby(){this.currentLobbyId&&this.dispatchEvent(new CustomEvent(`leave-lobby`,{detail:{lobby:this.currentLobbyId},bubbles:!0,composed:!0}))}confirmBeforeClose(){return!this.currentLobbyId||this.confirmClose(D(`host_modal.leave_confirmation`))}onClose(){this.hostedLobbySocket.stop(),this.hostedLobbies=[],this.hostedLobbiesLoaded=!1,this.clearCountdownTimer(),this.stopLobbyUpdates(),this.leaveLobbyOnClose&&(this.leaveLobby(),this.updateHistory(`/`)),this.lobbyIdInput&&(this.lobbyIdInput.value=``),this.gameConfig=null,this.players=[],this.previewPlayerCount=null,this.currentLobbyId=``,this.currentClientID=``,this.nationCount=null,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.scenario=null,this.lobbyStartAt=null,this.serverTimeOffset=0,this.lobbyCreatorClientID=null,this.resetBoost(),this.publicQueues={},this.gameStartAlert.reset(),this.isConnecting=!0,this.storeArmDecidedFor=``,this.showStoreRow=!1}resetBoost(){this.scheduledQueue=null,this.boosted=null,this.boostRequestInFlight=!1,this.boostRetryHeld=!1,this.showBoostConfirm=!1,this.insufficientInfo=null}connectedCallback(){super.connectedCallback(),document.addEventListener(`session-reauth`,this.onSessionReauth),document.addEventListener(N,this.onExperimentsChanged),document.addEventListener(`userMeResponse`,this.onUserMe);let e=ie();e!==null&&this.applyUserMe(e.response)}disconnectedCallback(){document.removeEventListener(`session-reauth`,this.onSessionReauth),document.removeEventListener(`userMeResponse`,this.onUserMe),document.removeEventListener(N,this.onExperimentsChanged),this.hostedLobbySocket.stop(),this.clearCountdownTimer(),this.stopLobbyUpdates(),super.disconnectedCallback()}closeAndLeave(){this.leaveLobby();try{this.updateHistory(`/`)}catch(e){console.warn(`Failed to restore URL on leave:`,e)}this.leaveLobbyOnClose=!1,this.close()}disarmLeaveOnClose(){this.leaveLobbyOnClose=!1}closeWithoutLeaving(){this.disarmLeaveOnClose(),this.close()}updateHistory(e){H.isOnGamePortal()||history.replaceState(null,``,e)}renderGameConfig(){if(!this.gameConfig)return j``;if(this.scenario!==null)return j`<lobby-scenario-card
        class="block mb-6"
        .scenario=${this.scenario}
      ></lobby-scenario-card>`;let e=this.gameConfig,t=e.customMap,r=t?S(t.id,this.onScenarioLoaded)??D(`custom_maps.lobby_label`):n(e.gameMap),i=t?a(t.id,t.version):M(`maps/${encodeURIComponent(x(e.gameMap))}/thumbnail.webp`),o=v(e),s=B(e,this.nationCount).map(e=>j`<span class="${le}"
          >${A(e)}</span
        >`),c=b.find(t=>t.type===e.gameMap),l=Fe(c),u=t!==void 0&&Re(this.userMe,this.ctaSettings)!==`hidden`&&S(t.id,this.onScenarioLoaded)!==void 0;return j`
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
        <span class="text-lg font-bold text-white">${r}</span>
        <span class="text-sm text-white/60">${o}</span>
      </div>
      <div class="flex flex-col sm:flex-row gap-4 mb-6">
        <div
          data-test-map-preview
          class="flex items-center justify-center w-full ${s.length>0||l||u?`sm:w-3/5`:``} shrink-0 rounded-lg border border-white/10 bg-black/20 overflow-hidden"
        >
          <img
            src=${i}
            alt=${r??e.gameMap}
            class="block w-full max-h-60 object-contain"
            @error=${e=>{let t=e.target.parentElement;t&&(t.style.display=`none`)}}
          />
        </div>
        ${s.length>0||l||u?j`<div class="flex flex-col gap-3 min-w-0 flex-1">
                ${s.length>0?j`<div
                        data-test-lobby-settings
                        class="flex flex-wrap content-start gap-1 uppercase"
                      >
                        ${s}
                      </div>`:j``}
                ${l?j`<div
                        data-test-map-details
                        class="flex flex-col gap-1 text-xs text-white/80"
                      >
                        ${Pe(c)}
                      </div>`:j``}
                ${t&&u?j`<make-your-own-cta
                        class="mt-auto"
                        .placement=${`lobby_map`}
                        .kind=${`map`}
                        .scenarioId=${t.id}
                        .author=${Me(t.id)??null}
                      ></make-your-own-cta>`:j``}
              </div>`:j``}
      </div>
      ${he(e,`mt-4 mb-6`)} ${we(e,`mt-4 mb-6`)}
    `}updateFromLobby(e){if(this.players=`clients`in e?e.clients??[]:[],`serverTime`in e&&typeof e.serverTime==`number`&&(this.serverTimeOffset=K(e.serverTime)),this.lobbyStartAt=e.startsAt??null,this.syncCountdownTimer(),this.scenario=(`scenario`in e?e.scenario:void 0)??null,e.gameConfig){let t=this.gameConfig?.gameMap!==e.gameConfig.gameMap||this.gameConfig?.customMap?.hash!==e.gameConfig.customMap?.hash;this.gameConfig=e.gameConfig,t&&this.loadNationCount()}this.lobbyCreatorClientID=`lobbyCreatorClientID`in e?e.lobbyCreatorClientID??null:null;let t=me.safeParse(e.publicGameType);this.scheduledQueue=t.success&&e.gameConfig?.gameType===F.Public?t.data:null;let n=`boostedBy`in e?e.boostedBy:void 0,r=n!==void 0||`boosted`in e&&e.boosted===!0,i=this.players.find(e=>e.clientID===n);r&&this.boosted===!1&&i!==void 0&&u(D(`public_lobby.boosted_by`,{name:i.username}),`green`),this.boosted=r}startLobbyUpdates(){this.stopLobbyUpdates(),this.eventBus?this.eventBus.on(W,this.handleLobbyInfo):console.warn(`JoinLobbyModal: eventBus not set, cannot subscribe to lobby updates`)}stopLobbyUpdates(){this.eventBus?.off(W,this.handleLobbyInfo)}syncCountdownTimer(){this.lobbyStartAt===null?this.clearCountdownTimer():this.countdownTimerId===null&&(this.countdownTimerId=window.setInterval(()=>{this.checkForJoinTimeout(),this.requestUpdate()},1e3))}clearCountdownTimer(){this.countdownTimerId!==null&&(clearInterval(this.countdownTimerId),this.countdownTimerId=null)}checkForJoinTimeout(){!this.handledJoinTimeout&&this.isConnecting&&this.lobbyStartAt!==null&&this.isModalOpen&&(ee(this.serverTimeOffset)<this.lobbyStartAt||(this.handledJoinTimeout=!0,window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:D(`public_lobby.join_timeout`),color:`red`,duration:3500}})),this.closeAndLeave()))}async loadNationCount(){let e=this.gameConfig?.customMap;if(e!==void 0){try{let t=await Ie(e);this.gameConfig?.customMap?.hash===e.hash&&(this.nationCount=t.files.manifest.nations.length)}catch{this.gameConfig?.customMap?.hash===e.hash&&(this.nationCount=0)}return}if(!this.gameConfig||this.gameConfig.gameMap===`Custom`){this.nationCount=0;return}let t=this.gameConfig.gameMap;try{let e=await fe.getMapData(t).manifest();this.gameConfig?.gameMap===t&&(this.nationCount=e.nations.length)}catch(e){console.warn(`Failed to load nation count`,e),this.gameConfig?.gameMap===t&&(this.nationCount=0)}}isValidLobbyId(e){return T.test(e)}normalizeLobbyId(e){let t=e.trim();if(!t)return null;let n=this.extractLobbyIdFromUrl(t).trim();return this.isValidLobbyId(n)?n:null}sanitizeForLog(e){return e.replace(/[\r\n]/g,``)}extractLobbyIdFromUrl(e){if(!e.startsWith(`http`))return e;try{let t=new URL(e);for(let e of[`gdgameId`,`gameId`]){let n=t.searchParams.get(e);if(n&&T.test(n))return n}let n=t.pathname.match(/game\/([^/]+)/)?.[1];return n&&T.test(n)?n:e}catch(t){return console.warn(`Failed to parse lobby URL`,t),e}}setLobbyId(e){this.lobbyIdInput&&(this.lobbyIdInput.value=this.extractLobbyIdFromUrl(e))}handleChange(e){let t=e.target.value.trim();this.setLobbyId(t)}async pasteFromClipboard(){try{let e=await navigator.clipboard.readText();this.setLobbyId(e)}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}joinLobbyFromInput(e){return e.preventDefault(),this.enterLobbyFromInput(!1)}spectateLobbyFromInput(){return this.enterLobbyFromInput(!0)}async enterLobbyFromInput(e){let t=this.normalizeLobbyId(this.lobbyIdInput.value);if(!t)this.showMessage(D(`private_lobby.not_found`),`red`);else{this.lobbyIdInput.value=t,console.log(`Joining lobby with ID: ${this.sanitizeForLog(t)}`),this.startTrackingLobby(t);try{if(await this.checkActiveLobby(t,e))return;switch(await this.checkArchivedGame(t)){case`success`:case`redirected`:return;case`not_found`:this.resetTrackingState(),this.showMessage(D(`private_lobby.not_found`),`red`);return;case`version_mismatch`:this.resetTrackingState(),this.showMessage(D(`private_lobby.version_mismatch`),`red`);return;case`error`:this.resetTrackingState(),this.showMessage(D(`private_lobby.error`),`red`);return}}catch(e){console.warn(`Error checking lobby existence:`,e),this.resetTrackingState(),this.showMessage(D(`private_lobby.error`),`red`)}}}showMessage(e,t=`green`){window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:e,duration:3e3,color:t}}))}async checkActiveLobby(t,n=!1){if(await e(),Oe(t,n))return!0;let r;try{let e=`${w.gameHttpBase(t)}/${w.gameWorkerPath(t)}/api/game/${t}/exists`;r=await fetch(e,{method:`GET`,headers:{"Content-Type":`application/json`}})}catch{return!1}if(!r.ok||!(r.headers.get(`content-type`)??``).includes(`application/json`))return!1;let i;try{i=await r.json()}catch(e){return console.warn(`Failed to parse active lobby response`,e),!1}return i.exists?(this.showMessage(D(n?`private_lobby.spectating`:`private_lobby.joined_waiting`)),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:t,source:`private`,spectator:n},bubbles:!0,composed:!0,cancelable:!0})),!0):!1}async checkArchivedGame(e){let t=await fetch(`${d()}/game/${e}`,{method:`GET`,headers:{"Content-Type":`application/json`}});if(t.status===404)return`not_found`;if(t.status!==200)return`error`;let n=await t.json(),r=Ee.safeParse(n);if(!r.success)return`version_mismatch`;let i=w.gitCommit();if(i!==`DEV`&&r.data.gitCommit!==i){let t=this.sanitizeForLog(e);return console.warn(`Git commit hash mismatch for game ${t}`,n.details),await this.redirectToVersionedShell(e)?`redirected`:`version_mismatch`}this.leaveLobbyOnClose=!1;let a=I(n,ue(window.location.search));return f(e,r.data,a)?(this.close(),`success`):(this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e,gameRecord:r.data,source:`private`},bubbles:!0,composed:!0,cancelable:!0})),`success`)}async redirectToVersionedShell(e){let t=await Te(w.jwtAudience(),e,window.location.hostname);return t!==null&&(window.location.href=Ae(t,window.location.search),!0)}};E([ce(`#lobbyIdInput`)],$.prototype,`lobbyIdInput`,void 0),E([y({attribute:!1})],$.prototype,`eventBus`,void 0),E([k()],$.prototype,`players`,void 0),E([k()],$.prototype,`playerCount`,void 0),E([k()],$.prototype,`previewPlayerCount`,void 0),E([k()],$.prototype,`gameConfig`,void 0),E([k()],$.prototype,`currentLobbyId`,void 0),E([k()],$.prototype,`currentClientID`,void 0),E([k()],$.prototype,`nationCount`,void 0),E([k()],$.prototype,`myFriends`,void 0),E([k()],$.prototype,`clanOverflowBlocked`,void 0),E([k()],$.prototype,`scenario`,void 0),E([k()],$.prototype,`lobbyStartAt`,void 0),E([k()],$.prototype,`serverTimeOffset`,void 0),E([k()],$.prototype,`isConnecting`,void 0),E([k()],$.prototype,`lobbyCreatorClientID`,void 0),E([k()],$.prototype,`isStaff`,void 0),E([k()],$.prototype,`hostedLobbies`,void 0),E([k()],$.prototype,`hostedLobbiesLoaded`,void 0),E([k()],$.prototype,`scheduledQueue`,void 0),E([k()],$.prototype,`boosted`,void 0),E([k()],$.prototype,`activeBoosters`,void 0),E([k()],$.prototype,`userMe`,void 0),E([k()],$.prototype,`publicQueues`,void 0),E([k()],$.prototype,`boostPriceHard`,void 0),E([k()],$.prototype,`boostRequestInFlight`,void 0),E([k()],$.prototype,`boostRetryHeld`,void 0),E([k()],$.prototype,`showBoostConfirm`,void 0),E([k()],$.prototype,`insufficientInfo`,void 0),E([k()],$.prototype,`showStoreRow`,void 0),$=E([t(`join-lobby-modal`)],$);export{$ as JoinLobbyModal};