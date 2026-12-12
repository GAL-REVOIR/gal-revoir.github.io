import{$i as e,Ba as t,Ea as n,Fc as r,Gc as i,Ho as a,Ji as o,Kc as s,Na as c,Qi as l,Rr as u,Ts as d,Xi as f,Zi as p,_ as m,c as h,d as g,f as _,g as v,ia as y,jr as b,js as x,l as S,m as C,nl as w,o as T,p as E,s as D,ta as O,tt as k,u as A,ui as j,v as M,wc as N,zc as P}from"./index-CZPlNBPI.js";import{n as F,t as I}from"./OwnLevelBadge-CDyyQPxE.js";import{i as L,o as R,r as z,t as B}from"./StillCardBackdrop-DbS0Hs1y.js";import{t as V}from"./repeat-B8x1uZ5r.js";var H=class extends e{constructor(...e){super(...e),this.feed=E,this.unsubscribe=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.syncHost(),v()&&(this.unsubscribe=m.subscribe(e=>{this.feed=e,this.syncHost()}))}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=null}syncHost(){this.style.display=this.feed.mode===`off`?`none`:`block`}render(){let e=this.feed;if(e.mode===`off`)return O;let n=e.totals,r;r=e.mode===`ended`?y`<div class="text-[12.5px] text-white">
        ${n?t(`jingle_jam.thanks_short`,{amount:C(n.raisedPence)}):t(`jingle_jam.thanks`)}
      </div>`:e.mode===`live`&&n?y`<div class="text-[12.5px] leading-tight">
          ${n.approx?y`<span class="text-white/60"
                  >${t(`jingle_jam.approx`)}</span
                >`:O}
          <b class="text-white text-sm font-black tabular-nums"
            >${C(n.raisedPence)}</b
          >
          <span class="text-white/65"
            >${t(`jingle_jam.raised_for`)}</span
          >
        </div>
        ${D(e)?y`<div
                class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5"
              >
                <div class="min-w-[96px] flex-1">
                  ${h(M(n.matchPence,n.matchCapPence),!0)}
                </div>
                <span
                  class="whitespace-nowrap text-[11px] tabular-nums text-white/60"
                  >${t(`jingle_jam.matched_short`,{matched:C(n.matchPence),cap:C(n.matchCapPence)})}</span
                >
              </div>`:O}`:y`<div class="text-[12.5px] text-white">
        ${t(`jingle_jam.tracker_static`)}
      </div>`;let i=g(e,`sm`);return y`<div
      class="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-white/10 border-l-[3px] border-l-cyber-yellow bg-white/[0.03] px-3 py-2 sm:flex-nowrap"
      data-mode="${e.mode}"
    >
      <!-- Phones: logo and buttons on top, the total full width below. -->
      <span class="hidden shrink-0 sm:contents"
        >${S(`sm`)}</span
      >
      ${A(`sm`)}
      <div
        class="order-last min-w-0 basis-full sm:order-none sm:basis-auto sm:flex-1"
      >
        ${r}
        <div class="mt-0.5 text-[10px] leading-snug text-white/45">
          ${t(`jingle_jam.charity_line`)}
        </div>
        ${_(e,`m-0 mt-0.5 text-[10px] leading-snug text-white/45`)}
      </div>
      <span
        class="ml-auto flex shrink-0 items-center gap-2 sm:ml-0 ${i===O?``:`basis-full [&>*]:flex-1 sm:basis-auto sm:[&>*]:flex-none`}"
        >${e.mode===`ended`?O:T(e.donateUrl,`sm`)}${i}</span
      >
    </div>`}};o([f()],H.prototype,`feed`,void 0),H=o([l(`jj-tracker`)],H);function U(e,t){return e===t||e!==void 0&&t!==void 0&&e.level===t.level&&e.prestige===t.prestige&&e.legend===t.legend}var W=class extends e{constructor(...e){super(...e),this.gameMode=P.FFA,this.clients=[],this.teamPreview=[],this.teamMaxSize=0,this.lobbyCreatorClientID=``,this.currentClientID=``,this.teamCount=2,this.nameReveals=[],this.anonymizeNames=!1,this.nationCount=0,this.isPublicGame=!1,this.showTeamColors=!1,this._clanUpdateTimeout=null,this._teamClanTags=new Map,this._viewerFriends=new Set,this._ownHiddenBadge=I(),this._cosmetics=j(),this._catalogueRequest=new L(()=>u(),e=>{this._cosmetics=e}),this._onArtLoaded=()=>this.requestUpdate(),this.userSettings=new a}get theme(){return R.current()}get activePlayers(){return this.clients.filter(e=>!e.spectator)}get spectators(){return this.clients.filter(e=>e.spectator===!0)}get effectiveNationCount(){return this.isPublicGame&&this.teamCount===`Humans Vs Nations`?this.activePlayers.length:this.nationCount}willUpdate(e){if(e.has(`clients`)&&this._cosmetics===null&&this.clients.some(e=>e.cardBackground!==void 0)&&this._catalogueRequest.request(),e.has(`clients`)||e.has(`currentClientID`)){let e=this.currentClientID?this.clients.find(e=>e.clientID===this.currentClientID):void 0;this._viewerFriends=new Set(e?.friends??[])}if((e.has(`currentClientID`)||e.has(`clients`))&&this.currentClientID){let e=this.currentClientID;F().then(t=>{this.currentClientID===e&&(U(t,this._ownHiddenBadge)||(this._ownHiddenBadge=t))})}if(e.has(`gameMode`)||e.has(`clients`)||e.has(`teamCount`)||e.has(`nationCount`)||e.has(`isPublicGame`)){let e=this.getTeamList();this.computeTeamPreview(e),this.showTeamColors=e.length<=7}}disconnectedCallback(){super.disconnectedCallback(),this._clanUpdateTimeout!==null&&(window.clearTimeout(this._clanUpdateTimeout),this._clanUpdateTimeout=null)}render(){return y`
      <div class="border-t border-white/10 pt-6">
        <div class="flex justify-between items-center mb-4">
          <div
            class="text-xs font-bold text-white/40 uppercase tracking-widest"
          >
            ${this.activePlayers.length}
            ${this.activePlayers.length===1?t(`host_modal.player`):t(`host_modal.players`)}
            <span style="margin: 0 8px;">•</span>
            ${this.effectiveNationCount}
            ${this.effectiveNationCount===1?t(`host_modal.nation_player`):t(`host_modal.nation_players`)}
          </div>
        </div>
        <div
          class="players-list block rounded-lg border border-white/10 bg-white/5 p-2"
        >
          ${this.gameMode===P.Team?this.renderTeamMode():this.renderFreeForAll()}
        </div>
        ${this.renderSpectators()}
      </div>
    `}renderSpectators(){let e=this.spectators;return e.length===0?y``:y`
      <div class="mt-4">
        <div
          class="text-xs font-bold text-white/40 uppercase tracking-widest mb-4"
        >
          ${e.length}
          ${e.length===1?t(`host_modal.spectator`):t(`host_modal.spectators`)}
        </div>
        <div
          class="players-list block rounded-lg border border-white/10 bg-white/5 p-2"
        >
          ${V(e,e=>e.clientID??e.username,e=>y`<span
                class="player-tag ${this.isCurrentPlayer(e)?`current-player`:``}"
                style=${k(this.tagBackdrop(e))}
              >
                <span class="text-white"
                  >${this.renderLevelBadge(e,!1)}${this.getClientDisplayName(e)}
                  ${this.renderVerifiedBadge(e)}</span
                >
              </span>`)}
        </div>
      </div>
    `}createRenderRoot(){return this}renderTeamMode(){let e=this.teamPreview.filter(e=>e.players.length>0||e.team===r.Nations),n=this.teamPreview.filter(e=>e.players.length===0&&e.team!==r.Nations),i=this.anyVisibleLevelBadge(this.activePlayers);return y` <div
      class="flex flex-col md:flex-row gap-3 md:gap-4 items-stretch"
    >
      <div
        class="w-full md:w-60 bg-gray-800 p-2 border border-gray-700 rounded-lg"
      >
        <div class="font-bold mb-1.5 text-gray-300 text-sm">
          ${t(`host_modal.players`)}
        </div>
        ${V(this.activePlayers,e=>e.clientID??e.username,e=>{let t=this.getClientDisplayName(e);return y`<div
              class="px-2 py-1 rounded-sm mb-1 text-xs text-white border break-words
                ${this.isCurrentPlayer(e)?`bg-malibu-blue/20 border-sky-500/40`:`bg-gray-700/70 border-transparent`}"
              style=${k(this.tagBackdrop(e))}
            >
              ${this.renderLevelBadge(e,i)}${t}
              ${this.renderVerifiedBadge(e)}
              ${this.renderFriendBadge(e)}
            </div>`})}
      </div>
      <div class="flex-1 flex flex-col gap-3 md:gap-4 md:pr-1">
        <div>
          <div class="font-semibold text-gray-200 mb-1 text-sm">
            ${t(`host_modal.assigned_teams`)}
          </div>
          <div class="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
            ${V(e,e=>e.team,e=>this.renderTeamCard(e,!1))}
          </div>
        </div>
        <div>
          ${n.length>0?y`<div class="font-semibold text-gray-200 mb-1 text-sm">
                  ${t(`host_modal.empty_teams`)}
                </div>`:``}
          <div class="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
            ${V(n,e=>e.team,e=>this.renderTeamCard(e,!0))}
          </div>
        </div>
      </div>
    </div>`}renderRevealToggle(e){if(!this.onToggleNameReveal||!this.anonymizeNames)return y``;let n=this.nameReveals.includes(e);return y`<button
      @click=${()=>this.onToggleNameReveal?.(e)}
      title=${t(`host_modal.toggle_name_reveal`)}
      style="background:none;border:none;cursor:pointer;font-size:13px;line-height:1;margin-left:4px;opacity:${n?`1`:`0.35`};"
    >
      👁
    </button>`}renderFreeForAll(){return y`${V(this.activePlayers,e=>e.clientID??e.username,e=>{let n=this.getClientDisplayName(e);return y`<span
          class="player-tag ${this.isCurrentPlayer(e)?`current-player`:``}"
          style=${k(this.tagBackdrop(e))}
        >
          <span class="text-white"
            >${this.renderLevelBadge(e,!1)}${n}
            ${this.renderVerifiedBadge(e)}
            ${this.renderFriendBadge(e)}</span
          >
          ${this.renderRevealToggle(e.clientID)}
          ${e.clientID===this.lobbyCreatorClientID?y`<span class="host-badge"
                  >(${t(`host_modal.host_badge`)})</span
                >`:this.onKickPlayer?y`<button
                    class="remove-player-btn"
                    @click=${()=>this.onKickPlayer?.(e.clientID)}
                    aria-label=${t(`host_modal.remove_player`,{username:n})}
                  >
                    <svg
                      class="h-2.5 w-2.5 stroke-white"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.5"
                      stroke-linecap="round"
                    >
                      <line x1="4" y1="4" x2="12" y2="12" />
                      <line x1="12" y1="4" x2="4" y2="12" />
                    </svg>
                  </button>`:y``}
        </span>`})} `}renderTeamCard(e,i=!1){let a=e.team===r.Nations?this.effectiveNationCount:e.players.length,o=e.team===r.Nations?this.effectiveNationCount:this.teamMaxSize,s=this._teamClanTags.get(e.team)??null,c=n(e.team,s),l=this.anyVisibleLevelBadge(e.players);return y`
      <div
        class="bg-gray-800 border rounded-xl flex flex-col
          ${this.teamContainsCurrentPlayer(e)?`border-sky-500/60`:`border-gray-700`}"
      >
        <div
          class="px-2 py-1 font-bold flex items-center justify-between text-white rounded-t-xl text-[13px] gap-2 bg-gray-700/70"
        >
          <div class="flex items-center gap-1.5 min-w-0">
            ${this.showTeamColors?y` <span
                    class="inline-block w-2.5 h-2.5 rounded-full border-2 border-white/90 shadow-inner bg-(--bg) shrink-0"
                    style="--bg:${this.teamHeaderColor(e.team)};"
                  ></span>`:null}
            <span class="truncate">${c}</span>
          </div>
          <span class="text-white/90 font-bold text-[13px] shrink-0"
            >${a}/${o}</span
          >
        </div>
        <div class="p-2 ${i?``:`flex flex-col gap-1.5`}">
          ${i?y`<div class="text-[11px] italic text-gray-400">
                  ${t(`host_modal.empty_team`)}
                </div>`:V(e.players,e=>e.clientID??e.username,e=>{let n=this.getClientDisplayName(e);return y` <div
                      class="px-2 py-1 rounded-sm text-xs flex items-center justify-between border
                      ${this.isCurrentPlayer(e)?`bg-malibu-blue/20 border-sky-500/40`:`bg-gray-700/70 border-transparent`}"
                      style=${k(this.tagBackdrop(e))}
                    >
                      <span class="flex items-center gap-1 min-w-0">
                        ${this.renderLevelBadge(e,l)}
                        <span class="truncate text-white">${n}</span>
                        ${this.renderVerifiedBadge(e)}
                        ${this.renderFriendBadge(e)}
                      </span>
                      ${this.renderRevealToggle(e.clientID)}
                      ${e.clientID===this.lobbyCreatorClientID?y`<span class="ml-2 text-[11px] text-green-300"
                              >(${t(`host_modal.host_badge`)})</span
                            >`:this.onKickPlayer?y`<button
                                class="remove-player-btn ml-2"
                                @click=${()=>this.onKickPlayer?.(e.clientID)}
                                aria-label=${t(`host_modal.remove_player`,{username:n})}
                              >
                                <svg
                                  class="h-2.5 w-2.5 stroke-white"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                  stroke="currentColor"
                                  stroke-width="2.5"
                                  stroke-linecap="round"
                                >
                                  <line x1="4" y1="4" x2="12" y2="12" />
                                  <line x1="12" y1="4" x2="4" y2="12" />
                                </svg>
                              </button>`:y``}
                    </div>`})}
        </div>
      </div>
    `}getTeamList(){if(this.gameMode!==P.Team)return[];let e=this.activePlayers.length+this.effectiveNationCount,t=this.teamCount;if(t===`Humans Vs Nations`)return[r.Humans,r.Nations];let n;return n=typeof t==`number`?Math.max(2,t):Math.max(2,Math.ceil(e/(t===`Duos`?2:t===`Trios`?3:t===`Quads`?4:2))),n<8?[r.Red,r.Blue,r.Yellow,r.Green,r.Purple,r.Orange,r.Teal].slice(0,n):Array.from({length:n},(e,t)=>`Team ${t+1}`)}teamHeaderColor(e){try{return this.theme.teamColor(e).toHex()}catch{return`#3b3f46`}}computeTeamPreview(e=[]){if(this.gameMode!==P.Team){this.teamPreview=[],this.teamMaxSize=0,this._teamClanTags.clear(),this._clanUpdateTimeout!==null&&(window.clearTimeout(this._clanUpdateTimeout),this._clanUpdateTimeout=null);return}if(this.teamCount===`Humans Vs Nations`){this.teamMaxSize=this.activePlayers.length,this.teamPreview=[{team:r.Humans,players:[...this.activePlayers]},{team:r.Nations,players:[]}],this.triggerClanUpdate();return}let t=x(this.activePlayers.map(e=>new i(e.username,s.Human,e.clientID,e.clientID,!1,e.clanTag,e.friends??[],e.teamIndex??null)),e,this.teamCount,this.effectiveNationCount),n=new Map;for(let t of e)n.set(t,[]);for(let[e,r]of t.entries()){if(r===`kicked`)continue;let t=n.get(r);if(!t)continue;let i=this.clients.find(t=>t.clientID===e.clientID);i&&t.push(i)}this.teamCount===`Duos`?this.teamMaxSize=2:this.teamCount===`Trios`?this.teamMaxSize=3:this.teamCount===`Quads`?this.teamMaxSize=4:this.teamMaxSize=Math.max(1,Math.ceil((this.activePlayers.length+this.effectiveNationCount)/e.length)),this.teamPreview=e.map(e=>({team:e,players:n.get(e)??[]})),this.triggerClanUpdate()}triggerClanUpdate(){this._teamClanTags.size===0?this.updateTeamClanTags():this.scheduleClanUpdate()}scheduleClanUpdate(){this._clanUpdateTimeout===null&&(this._clanUpdateTimeout=window.setTimeout(()=>{this.updateTeamClanTags(),this._clanUpdateTimeout=null,this.requestUpdate()},500))}updateTeamClanTags(){this._teamClanTags.clear();for(let e of this.teamPreview){let t=c(e.players);this._teamClanTags.set(e.team,t)}}isCurrentPlayer(e){return!!this.currentClientID&&e.clientID===this.currentClientID}teamContainsCurrentPlayer(e){return e.players.some(e=>this.isCurrentPlayer(e))}getClientDisplayName(e){let t=w(e.username,e.clanTag);return!this.userSettings.anonymousNames()||this.currentClientID&&e.clientID===this.currentClientID?t:w(d(e.username,s.Human)??e.username,e.clanTag)}tagBackdrop(e){if(this.userSettings.anonymousNames()&&!this.isCurrentPlayer(e))return;let t=B(e.cardBackground,this._cosmetics,this._onArtLoaded);return t===null?void 0:z(t,this.isCurrentPlayer(e))}renderVerifiedBadge(e){let n=this.userSettings.anonymousNames()&&!this.isCurrentPlayer(e);return e.verified!==!0||n?y``:y`<svg
      viewBox="0 0 24 24"
      class="inline-block w-3.5 h-3.5 align-[-2px] text-blue-400 shrink-0"
      aria-label=${t(`username.verified_heading`)}
    >
      <circle cx="12" cy="12" r="10" fill="currentColor"></circle>
      <path
        d="M7.5 12.5l3 3 6-6.5"
        stroke="white"
        stroke-width="2.2"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      ></path>
    </svg>`}visibleLevelBadge(e){return this.isCurrentPlayer(e)?N(e.levelBadge)??this._ownHiddenBadge:this.userSettings.anonymousNames()?void 0:N(e.levelBadge)}anyVisibleLevelBadge(e){return e.some(e=>this.visibleLevelBadge(e)!==void 0)}renderLevelBadge(e,t){let n=this.visibleLevelBadge(e);return n===void 0?t?y`<span
            class="lobby-level-slot inline-block w-6 h-6 align-[-7px] shrink-0 mr-1.5"
            aria-hidden="true"
          ></span>`:y``:y`<level-badge
      stagger
      class="inline-block align-[-7px] shrink-0 mr-1.5"
      .level=${n.level}
      .prestige=${n.prestige}
      ?legend=${n.legend}
      size="24"
    ></level-badge>`}renderFriendBadge(e){return!this._viewerFriends.has(e.clientID)||this.isCurrentPlayer(e)||this.anonymizeNames||this.userSettings.anonymousNames()?y``:y`<svg
      viewBox="0 0 24 24"
      class="lobby-friend-badge inline-block w-4 h-4 align-[-3px] text-emerald-400 shrink-0"
      fill="currentColor"
      aria-label=${t(`friends.lobby_marker`)}
    >
      <title>${t(`friends.lobby_marker`)}</title>
      <circle cx="9" cy="8" r="3.6"></circle>
      <path
        d="M9 13.2c-3.4 0-6.3 1.7-6.3 3.9V20h12.6v-2.9c0-2.2-2.9-3.9-6.3-3.9z"
      ></path>
      <circle cx="17.4" cy="8.6" r="2.9"></circle>
      <path
        d="M17.4 13.4c-.7 0-1.3.06-1.9.18 1.2 1 1.9 2.24 1.9 3.52V20h5.4v-2.6c0-1.9-2.4-4-5.4-4z"
      ></path>
    </svg>`}};o([p({type:String})],W.prototype,`gameMode`,void 0),o([p({type:Array})],W.prototype,`clients`,void 0),o([f()],W.prototype,`teamPreview`,void 0),o([f()],W.prototype,`teamMaxSize`,void 0),o([p({type:String})],W.prototype,`lobbyCreatorClientID`,void 0),o([p({type:String})],W.prototype,`currentClientID`,void 0),o([p({attribute:`team-count`})],W.prototype,`teamCount`,void 0),o([p({type:Function})],W.prototype,`onKickPlayer`,void 0),o([p({type:Function})],W.prototype,`onToggleNameReveal`,void 0),o([p({type:Array})],W.prototype,`nameReveals`,void 0),o([p({type:Boolean})],W.prototype,`anonymizeNames`,void 0),o([p({type:Number})],W.prototype,`nationCount`,void 0),o([p({type:Boolean})],W.prototype,`isPublicGame`,void 0),o([f()],W.prototype,`showTeamColors`,void 0),o([f()],W.prototype,`_ownHiddenBadge`,void 0),o([f()],W.prototype,`_cosmetics`,void 0),W=o([l(`lobby-player-view`)],W);function G(){if(!b.isAvailable())return;let e=t(`public_lobby.invite_friends`);return y`<button
    data-test-invite-friends
    type="button"
    @click=${()=>void b.openInviteDialog()}
    class="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 rounded-lg px-2 py-1 border border-white/10 text-white/60 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
    title=${e}
    aria-label=${e}
  >
    <svg
      class="w-4 h-4"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM16 7a1 1 0 00-2 0v2h-2a1 1 0 000 2h2v2a1 1 0 002 0v-2h2a1 1 0 000-2h-2V7z"
      ></path>
    </svg>
    ${e}
  </button>`}export{G as t};