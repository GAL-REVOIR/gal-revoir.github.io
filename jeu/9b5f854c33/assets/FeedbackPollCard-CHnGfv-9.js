import{n as e}from"./rolldown-runtime-DRW34idl.js";import{$s as t,Qn as n,Qs as r,Ys as i,Zl as a,Zn as o,Zs as s,ac as c,ec as l,ms as u,nc as d,nr as f,ps as p,tr as m,wa as h}from"./index-TpVpnCcU.js";import{t as g}from"./HudKeys-BvQH3CSI.js";var _=e({FeedbackPollCard:()=>b,FeedbackPollDialog:()=>x,showFeedbackPollDialog:()=>S}),v=[1,2,3,4,5,6,7,8,9,10],y=1e3,b=class extends l{constructor(...e){super(...e),this.source=`end_screen`,this.score=null,this.busy=!1,this.failed=null,this.outcome=null,this.held=new Set,this.forgetHeld=()=>this.held.clear()}get done(){return this.outcome!==null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`blur`,this.forgetHeld)}disconnectedCallback(){window.removeEventListener(`blur`,this.forgetHeld),super.disconnectedCallback()}onScoresFocusOut(e){e.currentTarget.contains(e.relatedTarget)||this.forgetHeld()}close(){this.dispatchEvent(new CustomEvent(`feedback-closed`))}sameAccount(){return u()===null||p()===this.account}text(e){return this.querySelector(`[data-feedback-${e}]`)?.value.trim()}async submit(){if(this.busy||this.score===null)return;if(!this.sameAccount())return this.close();this.busy=!0,this.failed=null;let e=await f({roundId:this.round.id,score:this.score,reason:this.text(`reason`),extraAnswer:this.text(`extra`),source:this.source},this.account);if(this.busy=!1,e.status===`other_account`||!this.sameAccount())return this.close();e.status===`error`||e.status===`signed_out`?this.failed=e.status:(this.outcome=e,m(this.account,this.round.id),h())}dismiss(){this.busy||(this.sameAccount()&&(o(this.account,this.round.id),n(this.round.id,this.account,this.source)),this.close())}onScoreKey(e){if(e.ctrlKey||e.metaKey||e.altKey)return;let t;if(e.key===`ArrowRight`||e.key===`ArrowUp`)t=Math.min(10,(this.score??0)+1);else if(e.key===`ArrowLeft`||e.key===`ArrowDown`)t=Math.max(1,(this.score??2)-1);else if(/^[0-9]$/.test(e.key))t=Number(e.key)||10;else return;e.preventDefault(),e.stopPropagation(),e.repeat||this.held.add(e.code),this.busy||(this.score=t,this.querySelector(`[data-feedback-score="${t}"]`)?.focus())}onScoreKeyUp(e){this.held.delete(e.code)&&e.stopPropagation()}render(){return c`<section
      data-feedback-poll
      @keydown=${g}
      @keyup=${g}
      class="mt-3 rounded-lg border border-white/10 bg-white/5 p-4 text-left text-white"
    >
      ${this.outcome===null?this.renderForm():this.renderOutcome(this.outcome)}
    </section>`}renderOutcome(e){let t=e.status===`ok`?a(e.booster===`active`?`feedback_poll.thanks`:`feedback_poll.thanks_queued`,{games:e.games}):a(e.status===`closed`?`feedback_poll.closed`:`feedback_poll.already_answered`);return c`<div class="flex items-center justify-between gap-3">
      <p role="status" class="text-sm font-bold">${t}</p>
      <button
        type="button"
        data-feedback-close
        class="shrink-0 rounded-md px-3 py-1.5 text-sm text-white/70 hover:bg-white/10 hover:text-white"
        @click=${()=>this.close()}
      >
        ${a(`feedback_poll.close`)}
      </button>
    </div>`}renderForm(){return c`
      <h2 class="text-base font-bold">
        ${a(`feedback_poll.headline`,{questions:this.round.extraQuestion===null?2:3,games:this.round.rewardGames})}
      </h2>
      <p id="feedback-score-label" class="mt-3 text-sm text-white/80">
        ${a(`feedback_poll.score`)}
      </p>
      <div
        role="radiogroup"
        aria-labelledby="feedback-score-label"
        class="mt-2 grid grid-cols-5 gap-1.5 sm:grid-cols-10"
        @keydown=${e=>this.onScoreKey(e)}
        @keyup=${e=>this.onScoreKeyUp(e)}
        @focusout=${e=>this.onScoresFocusOut(e)}
      >
        ${v.map(e=>{let t=this.score===e;return c`<button
            type="button"
            role="radio"
            data-feedback-score=${e}
            aria-checked=${t?`true`:`false`}
            tabindex=${t||this.score===null&&e===1?0:-1}
            ?disabled=${this.busy}
            class="h-10 rounded-md border text-sm font-bold tabular-nums transition-colors ${t?`border-malibu-blue bg-malibu-blue text-black`:`border-white/15 bg-black/20 hover:bg-white/10`}"
            @click=${()=>this.score=e}
          >
            ${e}
          </button>`})}
      </div>
      <div
        class="mt-1 flex justify-between text-xs text-white/60"
        aria-hidden="true"
      >
        <span>${a(`feedback_poll.score_low`)}</span>
        <span>${a(`feedback_poll.score_high`)}</span>
      </div>
      ${this.renderText(`reason`,a(`feedback_poll.reason`))}
      ${this.round.extraQuestion===null?d:this.renderText(`extra`,this.round.extraQuestion)}
      ${this.failed===null?d:c`<p
              role="alert"
              data-feedback-error
              class="mt-3 text-sm text-red-300"
            >
              ${a(this.failed===`signed_out`?`feedback_poll.signed_out`:`feedback_poll.failed`)}
            </p>`}
      <div class="mt-4 flex justify-end gap-2">
        <button
          type="button"
          data-feedback-dismiss
          ?disabled=${this.busy}
          class="rounded-md px-4 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white disabled:opacity-50"
          @click=${()=>this.dismiss()}
        >
          ${a(`feedback_poll.not_now`)}
        </button>
        <button
          type="button"
          data-feedback-submit
          ?disabled=${this.score===null||this.busy}
          class="rounded-md bg-malibu-blue px-4 py-2 text-sm font-bold text-black hover:bg-malibu-blue/85 disabled:cursor-not-allowed disabled:opacity-50"
          @click=${()=>void this.submit()}
        >
          ${a(this.busy?`feedback_poll.sending`:`feedback_poll.submit`)}
        </button>
      </div>
    `}renderText(e,t){return c`<label class="mt-3 block text-sm text-white/80">
      ${t}
      <span class="text-white/50"
        >${a(`feedback_poll.optional`)}</span
      >
      <textarea
        data-feedback-reason=${e===`reason`?``:d}
        data-feedback-extra=${e===`extra`?``:d}
        rows="2"
        maxlength=${y}
        ?disabled=${this.busy}
        class="mt-1 block w-full resize-y rounded-md border border-white/15 bg-black/30 p-2 text-sm text-white focus:border-malibu-blue focus:outline-none"
      ></textarea>
    </label>`}};i([r({attribute:!1})],b.prototype,`round`,void 0),i([r({attribute:!1})],b.prototype,`account`,void 0),i([r({attribute:!1})],b.prototype,`source`,void 0),i([s()],b.prototype,`score`,void 0),i([s()],b.prototype,`busy`,void 0),i([s()],b.prototype,`failed`,void 0),i([s()],b.prototype,`outcome`,void 0),b=i([t(`feedback-poll-card`)],b);var x=class extends l{constructor(...e){super(...e),this.pressedOutside=!1,this.close=()=>{this.dialog?.close(),this.remove()},this.onUserMe=e=>{let t=e.detail;t!==!1&&t.player.publicId!==this.account&&this.close()},this.onEscape=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this.closeUnlessWritten())}}createRenderRoot(){return this}get dialog(){return this.querySelector(`dialog`)}connectedCallback(){super.connectedCallback(),document.addEventListener(`game-starting`,this.close),document.addEventListener(`session-cleared`,this.close),document.addEventListener(`userMeResponse`,this.onUserMe),window.addEventListener(`keydown`,this.onEscape,!0)}disconnectedCallback(){document.removeEventListener(`game-starting`,this.close),document.removeEventListener(`session-cleared`,this.close),document.removeEventListener(`userMeResponse`,this.onUserMe),window.removeEventListener(`keydown`,this.onEscape,!0),super.disconnectedCallback()}async firstUpdated(){await this.querySelector(`feedback-poll-card`)?.updateComplete,this.isConnected&&this.dialog?.showModal()}closeUnlessWritten(){[...this.querySelectorAll(`textarea`)].some(e=>e.value.trim()!==``)||this.close()}onClick(e){let t=this.pressedOutside&&e.target===this.dialog;this.pressedOutside=!1,t&&this.closeUnlessWritten()}render(){return c`<dialog
      aria-label=${a(`nav_account_menu.feedback`)}
      class="m-auto max-h-[90vh] w-[min(32rem,calc(100vw-2rem))] overflow-y-auto rounded-lg border-0 bg-surface p-0 backdrop:bg-black/80"
      @pointerdown=${e=>{this.pressedOutside=e.target===this.dialog}}
      @click=${e=>this.onClick(e)}
      @close=${()=>this.remove()}
    >
      <feedback-poll-card
        class="block [&>section]:mt-0"
        .round=${this.round}
        .account=${this.account}
        .source=${`menu`}
        @feedback-closed=${this.close}
      ></feedback-poll-card>
    </dialog>`}};i([r({attribute:!1})],x.prototype,`round`,void 0),i([r({attribute:!1})],x.prototype,`account`,void 0),x=i([t(`feedback-poll-dialog`)],x);function S(e,t){document.querySelector(`feedback-poll-dialog`)?.close();let n=document.createElement(`feedback-poll-dialog`);n.round=e,n.account=t,document.body.appendChild(n)}export{_ as t};