import{$s as e,Bc as t,Gi as n,Hi as r,Ko as i,Nc as a,Ns as o,Qr as s,Sc as c,Ui as l,Vs as u,Ys as d,Zl as f,Zr as p,Zs as m,ac as h,nc as g,sc as _}from"./index-TpVpnCcU.js";import{n as v,r as y}from"./FfaSeason-BhIsZ5Zh.js";var b=class extends s{isRankedEligible(){return i(this.userMeResponse)||this.portalSignedIn}constructor(){super(),this.routerName=`ranked`,this.elo=`...`,this.elo2v2=`...`,this.userMeResponse=!1,this.errorMessage=null,this.loading=!0,this.showTrustRequired=!1,this.portalSignedIn=!1,this.casualHours=null,this.season=null,this.casualTimer=null,this.handleUserMeResponse=e=>{this.errorMessage=null,this.userMeResponse=e.detail,this.updateElo()},this.hoursRequest=0,this.id=`page-ranked`}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse)}disconnectedCallback(){this.stopCasualTimer(),document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}updateElo(){if(this.errorMessage)this.elo=f(`map_component.error`),this.elo2v2=f(`map_component.error`);else if(this.isRankedEligible()){let e=this.userMeResponse?this.userMeResponse.player.leaderboard:void 0,t=f(`matchmaking_modal.no_elo`);this.elo=e?.oneVone?.elo??t,this.elo2v2=e?.twoVtwo?.elo??t}}onClose(){this.stopCasualTimer(),this.hoursRequest++}stopCasualTimer(){this.casualTimer!==null&&(clearInterval(this.casualTimer),this.casualTimer=null)}async loadCasualHours(){let e=++this.hoursRequest,t=await c();e===this.hoursRequest&&(this.casualHours=t)}async onOpen(){this.loadCasualHours(),a().then(e=>this.season=e),this.stopCasualTimer(),this.casualTimer=setInterval(()=>void this.loadCasualHours(),6e4),this.loading=!0,this.showTrustRequired=!1,this.elo=`...`,this.elo2v2=`...`,this.errorMessage=null;try{let e=await t();this.userMeResponse=e,this.portalSignedIn=_.isOnGamePortal()&&await _.getUserProfile()!==null}catch(e){console.warn(`Failed to fetch user profile for ranked modal`,e),this.userMeResponse=!1,this.errorMessage=f(`map_component.error`),this.elo=f(`map_component.error`),this.elo2v2=f(`map_component.error`)}finally{this.loading=!1,this.updateElo()}}createRenderRoot(){return this}renderHeaderSlot(){return p({title:f(`mode_selector.ranked_title`),onBack:()=>this.close(),ariaLabel:f(`common.back`)})}renderBody(){return h`
      <div class="custom-scrollbar p-6">
        ${this.renderSeasonLine()}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderCard(f(`mode_selector.ranked_1v1_title`),this.errorMessage??(this.isRankedEligible()?f(`matchmaking_modal.elo`,{elo:this.elo}):f(`mode_selector.ranked_title`)),()=>this.handleRanked(`1v1`))}
          ${this.renderCard(f(`mode_selector.ranked_2v2_title`),this.errorMessage??(this.isRankedEligible()?f(`matchmaking_modal.elo`,{elo:this.elo2v2}):f(`mode_selector.ranked_title`)),()=>this.handleRanked(`2v2`))}
        </div>
        <p class="mt-6 text-xs text-white/60 leading-relaxed text-center">
          ${f(`mode_selector.ranked_pairing_note`)}
        </p>
        ${this.renderCasual()}
        ${this.showTrustRequired?l(this.isRankedEligible(),()=>this.showTrustRequired=!1,`ranked`):``}
      </div>
    `}renderSeasonLine(){if(this.season===null)return g;let{number:e,startDate:t,endDate:n}=this.season,r=y(`1v1`,e);return h`<p
      data-season-line
      class="mb-4 text-center text-sm font-bold uppercase tracking-wider text-aquarius"
    >
      ${n===null?r:f(`ranked_modal.season_time_left`,{season:r,days:v(t,n,new Date).daysLeft})}
    </p>`}renderCasual(){let e=this.casualHours,t=e?.open===!0,n=t?f(`ranked_modal.casual_open_until`,{time:S(e.closesAt)}):e?.opensAt?f(`ranked_modal.casual_opens_in`,{time:x(new Date(e.opensAt).getTime()-Date.now())}):f(`ranked_modal.casual_closed`);return h`
      <h3
        class="mt-8 mb-3 text-sm font-bold text-white/80 uppercase tracking-widest text-center"
      >
        ${f(`ranked_modal.casual_title`)}
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderCard(f(`ranked_modal.casual_1v1`),n,()=>this.handleRanked(`casual1v1`),!t)}
        ${this.renderCard(f(`ranked_modal.casual_2v2`),n,()=>this.handleRanked(`casual2v2`),!t)}
      </div>
    `}renderCard(e,t,i,a){let o=this.trustKnown()?r(n(this.userMeResponse),{tooltipTitle:f(`mode_selector.ranked_trust_tooltip_title`)}):``;return h`
      <button
        @click=${i}
        ?disabled=${a===!0}
        data-casual=${a===void 0?g:``}
        class="disabled:opacity-50 disabled:pointer-events-none relative flex flex-col w-full h-28 sm:h-32 rounded-2xl bg-malibu-blue border-0 transition-all duration-200 hover:bg-aquarius hover:scale-[1.03] hover:shadow-[var(--shadow-action-card-hover)] active:bg-malibu-blue/80 active:scale-[0.98] p-6 items-center justify-center gap-3"
      >
        <div class="flex flex-col items-center gap-1 text-center">
          <h3
            class="text-lg sm:text-xl font-bold text-white uppercase tracking-widest leading-tight"
          >
            ${e}
          </h3>
          <p
            class="text-xs text-white/80 uppercase tracking-wider whitespace-pre-line leading-tight"
          >
            ${t}
          </p>
        </div>
        ${o}
      </button>
    `}trustKnown(){return!this.loading&&this.errorMessage===null}async handleRanked(e){this.trustKnown()&&!n(this.userMeResponse)?this.showTrustRequired=!0:await o()===!1?(this.close(),u(`ranked`)):document.dispatchEvent(new CustomEvent(`open-matchmaking`,{detail:{mode:e}}))}};d([m()],b.prototype,`elo`,void 0),d([m()],b.prototype,`elo2v2`,void 0),d([m()],b.prototype,`userMeResponse`,void 0),d([m()],b.prototype,`errorMessage`,void 0),d([m()],b.prototype,`loading`,void 0),d([m()],b.prototype,`showTrustRequired`,void 0),d([m()],b.prototype,`portalSignedIn`,void 0),d([m()],b.prototype,`casualHours`,void 0),d([m()],b.prototype,`season`,void 0),b=d([e(`ranked-modal`)],b);function x(e){let t=Math.max(1,Math.ceil(e/6e4)),n=Math.floor(t/60),r=t%60;return n>0?f(`ranked_modal.wait_hours_minutes`,{h:n,m:r}):f(`ranked_modal.wait_minutes`,{m:r})}function S(e){return e===null?``:f(`ranked_modal.time_utc`,{time:e.slice(11,16)})}export{b as RankedModal,x as formatWait};