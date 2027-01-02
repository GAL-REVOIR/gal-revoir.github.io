import{$s as e,Bc as t,Gl as n,Ko as r,Qr as i,Vc as a,Ys as o,Zl as s,Zr as c,_a as l,ac as u,ar as d,cr as f,dr as p,fr as m,lr as h,pr as g,sr as _,ur as v,xs as y}from"./index-TpVpnCcU.js";var b;function x(){let e=s(`steam_link_modal.login_required`);l().then(()=>customElements.whenDefined(`heads-up-message`)).then(()=>n(e,`red`)).catch(()=>{})}var S={account_already_has_steam:`steam_link_modal.reason_account_already_has_steam`,steam_linked_elsewhere:`steam_link_modal.reason_steam_linked_elsewhere`,steam_has_progress:`steam_link_modal.reason_steam_has_progress`,expired:`steam_link_modal.reason_expired`,rate_limited:`steam_link_modal.reason_rate_limited`,discard_blocked:`steam_link_modal.reason_discard_blocked`,discard_blocked_paid:`steam_link_modal.reason_discard_blocked_paid`,discard_deferred:`steam_link_modal.reason_discard_deferred`,offer_unavailable:`steam_link_modal.reason_offer_unavailable`,offer_invalid:`steam_link_modal.reason_offer_unavailable`,account_is_guest:`steam_link_modal.reason_offer_unavailable`,discard_not_linked:`steam_link_modal.reason_discard_not_linked`},C=`common.error_generic`,w=new Set([`discard_deferred`,`rate_limited`,`failed`]);function T(e){return e!==!1&&!r(e)}function E(e,t){let n=S[e??``]??C;return e===`rate_limited`?s(n,{seconds:t??0}):s(n)}var D=`flex-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all disabled:opacity-50 disabled:pointer-events-none border-0`,O=b=class extends i{constructor(...e){super(...e),this.mode=`token`,this.loadState=`loading`,this.redeemState=`idle`,this.failureReason=null,this.retryAfterSeconds=null,this.token=null,this.personaName=null,this.username=null,this.code=null,this.codeDraft=``,this.codeError=null,this.conflict=null,this.conflictAnswered=!1,this.requestId=0}modalConfig(){return{maxWidth:`480px`}}renderHeaderSlot(){return c({title:s(`steam_link_modal.title`),onBack:()=>this.close(),ariaLabel:s(`common.back`)})}async needsAccountLogin(){return!await y()||T(await t())}routeToAccountLogin(e){this.requestId++,e.kind===`token`?g(e.token):m(),this.isOpen()&&this.close(),x(),window.location.hash=`modal=account`}async openWithToken(e){await this.needsAccountLogin()?this.routeToAccountLogin({kind:`token`,token:e}):(this.mode=`token`,this.token=e,this.open())}async openForCodeEntry(){await this.needsAccountLogin()?this.routeToAccountLogin({kind:`code_entry`}):(this.mode=`code`,this.token=null,this.open())}async openForConflict(e){this.mode=`conflict`,this.token=null,this.conflict=e,this.open()}onOpen(){let e=++this.requestId;if(this.mode!==`conflict`&&(this.conflict=null),this.conflictAnswered=!1,this.redeemState=`idle`,this.failureReason=null,this.retryAfterSeconds=null,this.personaName=null,this.username=null,this.mode===`code`){this.loadState=`code_entry`,this.code=null,this.codeDraft=``,this.codeError=null;return}if(this.mode===`conflict`){this.loadState=`loading`,this.personaName=this.conflict?.personaName??null,t().then(t=>{e===this.requestId&&(t===!1||T(t)?(this.loadState=`load_error`,this.requestUpdate()):(this.username=t.player.username??t.player.publicId,this.loadState=`ready`,this.requestUpdate()))});return}this.loadState=`loading`;let n=this.token;n===null?this.loadState=`load_error`:Promise.all([_(n),t()]).then(([t,r])=>{e===this.requestId&&(T(r)?this.routeToAccountLogin({kind:`token`,token:n}):!t.ok||r===!1?(this.loadState=`load_error`,this.requestUpdate()):(this.personaName=t.personaName,this.username=r.player.username??r.player.publicId,this.loadState=`ready`,this.requestUpdate()))})}onClose(){this.conflict!==null&&!this.conflictAnswered&&this.mode!==`conflict`&&d(`cancel`),this.conflict=null,this.conflictAnswered=!1,this.token=null,this.code=null,this.codeDraft=``,this.codeError=null,this.requestId++}handleCodeInput(e){this.codeDraft=e.target.value}handleCodeSubmit(){let e=h(this.codeDraft);if(!f(e)){this.codeError=s(`steam_link_modal.invalid_code`),this.requestUpdate();return}let n=this.requestId;this.code=e,this.codeError=null,this.loadState=`loading`,this.requestUpdate(),t().then(e=>{n===this.requestId&&(T(e)?this.routeToAccountLogin({kind:`code_entry`}):e===!1?(this.loadState=`load_error`,this.requestUpdate()):(this.personaName=null,this.username=e.player.username??e.player.publicId,this.loadState=`ready`,this.requestUpdate()))})}async handleConfirm(){if(this.loadState!==`ready`||this.redeemState===`redeeming`||this.redeemState===`success`)return;let e;if(this.mode===`code`){let t=this.code;if(t===null)return;e=()=>p(t)}else{let t=this.token;if(t===null)return;e=()=>v(t)}let t=this.requestId;this.redeemState=`redeeming`,this.failureReason=null,this.retryAfterSeconds=null,this.requestUpdate();let n=await e();if(n.ok&&a(),t!==this.requestId)return;if(n.ok){this.redeemState=`success`,this.requestUpdate();return}let r=n.conflict;if(r!==void 0&&r.discardable){this.showConflict(r.account),this.requestUpdate();return}let i=r!==void 0&&!r.discardable?b.blockedReasonKey(r.block):n.reason,o=n.retryAfterSeconds??null;this.mode===`code`?(this.loadState=`code_entry`,this.codeError=E(i,o),this.redeemState=`idle`,this.failureReason=null,this.retryAfterSeconds=null):(this.redeemState=`failed`,this.failureReason=i,this.retryAfterSeconds=o),this.requestUpdate()}static blockedReasonKey(e){return e===`paid`?`discard_blocked_paid`:`discard_blocked`}showConflict(e){this.conflict=e,this.conflictAnswered=!1,this.personaName=e.personaName??this.personaName,this.redeemState=`idle`,this.failureReason=null,this.retryAfterSeconds=null}conflictPhase(){return this.redeemState===`redeeming`?`deleting`:this.conflictAnswered?`spent`:this.loadState===`ready`?`ready`:`naming`}async handleDiscard(){if(this.conflict===null||this.conflictPhase()!==`ready`)return;let e=this.requestId;this.conflictAnswered=!0,this.redeemState=`redeeming`,this.failureReason=null,this.retryAfterSeconds=null,this.requestUpdate();let t=await d(`discard`);if(t.ok&&a(),e!==this.requestId)return;if(t.ok&&t.linked){this.conflict=null,this.redeemState=`success`,this.requestUpdate();return}let n;n=t.ok?`discard_not_linked`:t.reason===`discard_blocked`?b.blockedReasonKey(t.block):t.reason,this.redeemState=`failed`,this.failureReason=n,this.retryAfterSeconds=t.ok?null:t.retryAfterSeconds??null,this.conflictAnswered=!w.has(n),this.requestUpdate()}handleDeclineConflict(){this.conflictAnswered=!0,this.mode!==`conflict`&&d(`cancel`),this.close()}renderBody(){if(this.loadState===`load_error`){let e=this.mode===`token`?s(`steam_link_modal.load_error`):s(`steam_link_modal.load_error_code`);return u`
        <div class="flex flex-col gap-4 p-6 text-center">
          <p
            class="steam-link-load-error-text text-red-300 text-sm font-medium"
          >
            ${e}
          </p>
          <button
            class="${D} bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80"
            @click=${()=>this.close()}
          >
            ${s(`common.close`)}
          </button>
        </div>
      `}if(this.redeemState===`success`)return u`
        <div class="flex flex-col gap-4 p-6 text-center">
          <p class="text-white/90 text-sm font-medium">
            ${s(`steam_link_modal.success`)}
          </p>
          <button
            class="${D} bg-malibu-blue text-white hover:bg-aquarius"
            @click=${()=>this.close()}
          >
            ${s(`common.close`)}
          </button>
        </div>
      `;if(this.conflict!==null){let e=this.conflict,t=this.conflictPhase(),n=t===`naming`?`…`:this.username??``,r=e.createdAt===null?null:new Date(e.createdAt),i=r===null||Number.isNaN(r.getTime())?null:r.toLocaleDateString(),a=e.gamesPlayedCapped?s(`steam_link_modal.conflict_games_capped`,{games:e.gamesPlayed}):s(`steam_link_modal.conflict_games`,{games:e.gamesPlayed}),o=e.personaName===null?s(`steam_link_modal.conflict_prompt_no_persona`):s(`steam_link_modal.conflict_prompt`,{persona:e.personaName});return u`
        <div class="flex flex-col gap-4 p-6">
          <p class="text-white text-base font-medium text-center">${o}</p>
          <p class="text-white/70 text-sm text-center">
            ${s(`steam_link_modal.conflict_explain`)}
          </p>
          <div
            class="steam-link-conflict-account flex flex-col gap-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center"
          >
            <span class="text-white text-sm font-semibold"
              >${e.username??e.publicId}</span
            >
            <span class="text-white/50 text-xs">
              ${a}${i===null?``:` · ${i}`}
            </span>
          </div>
          <p class="text-white/70 text-sm text-center">
            ${s(`steam_link_modal.conflict_keep`,{username:n})}
          </p>
          <p class="text-red-400 text-sm text-center font-medium">
            ${s(`steam_link_modal.conflict_warning`)}
          </p>
          ${this.redeemState===`failed`?u`<p class="text-red-400 text-sm text-center">
                  ${E(this.failureReason,this.retryAfterSeconds)}
                </p>`:null}
          <div class="flex gap-3">
            <button
              class="steam-link-cancel-btn ${D} bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80"
              ?disabled=${t===`deleting`}
              @click=${()=>t===`spent`?this.close():this.handleDeclineConflict()}
            >
              ${s(t===`spent`?`common.close`:`common.cancel`)}
            </button>
            ${t===`spent`?null:u`<button
                    class="steam-link-discard-btn ${D} bg-red-500/90 text-white hover:bg-red-500"
                    ?disabled=${t!==`ready`}
                    @click=${()=>this.handleDiscard()}
                  >
                    ${s(t===`deleting`?`steam_link_modal.conflict_deleting`:`steam_link_modal.conflict_confirm`)}
                  </button>`}
          </div>
        </div>
      `}if(this.loadState===`code_entry`)return u`
        <div class="flex flex-col gap-4 p-6">
          <p class="text-white text-sm text-center">
            ${s(`steam_link_modal.code_prompt`)}
          </p>
          <input
            type="text"
            class="steam-link-code-input w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-center tracking-widest uppercase placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-medium"
            placeholder=${s(`steam_link_modal.code_placeholder`)}
            .value=${this.codeDraft}
            @input=${e=>this.handleCodeInput(e)}
            @keydown=${e=>{e.key===`Enter`&&this.handleCodeSubmit()}}
          />
          ${this.codeError?u`<p class="text-red-400 text-sm text-center">
                  ${this.codeError}
                </p>`:null}
          <div class="flex gap-3">
            <button
              class="steam-link-cancel-btn ${D} bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80"
              @click=${()=>this.close()}
            >
              ${s(`common.cancel`)}
            </button>
            <button
              class="steam-link-code-submit-btn ${D} bg-malibu-blue text-white hover:bg-aquarius"
              @click=${()=>this.handleCodeSubmit()}
            >
              ${s(`steam_link_modal.code_submit`)}
            </button>
          </div>
        </div>
      `;let e=this.loadState===`ready`,t=e?this.username??``:`…`,n=e&&this.personaName===null?s(`steam_link_modal.confirm_prompt_no_persona`,{username:t}):s(`steam_link_modal.confirm_prompt`,{persona:e?this.personaName:`…`,username:t}),r=!e||this.redeemState===`redeeming`,i=this.redeemState===`redeeming`?s(`steam_link_modal.linking`):s(`steam_link_modal.confirm`);return u`
      <div class="flex flex-col gap-6 p-6">
        <p class="text-white text-lg font-medium text-center">${n}</p>
        ${this.redeemState===`failed`?u`<p class="text-red-400 text-sm text-center">
                ${E(this.failureReason,this.retryAfterSeconds)}
              </p>`:null}
        <div class="flex gap-3">
          <button
            class="steam-link-cancel-btn ${D} bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80"
            ?disabled=${this.redeemState===`redeeming`}
            @click=${()=>this.close()}
          >
            ${s(`common.cancel`)}
          </button>
          <button
            class="steam-link-confirm-btn ${D} bg-malibu-blue text-white hover:bg-aquarius"
            ?disabled=${r}
            @click=${()=>this.handleConfirm()}
          >
            ${i}
          </button>
        </div>
      </div>
    `}};O=b=o([e(`steam-link-modal`)],O);export{O as SteamLinkModal};