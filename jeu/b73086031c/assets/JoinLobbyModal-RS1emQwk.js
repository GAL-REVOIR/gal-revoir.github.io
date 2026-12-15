import{Ao as e,Ba as t,Bc as n,Bs as r,Ca as i,Cr as a,Ec as o,Eo as s,Fn as c,In as l,Ji as u,Kt as d,Ln as f,Mn as p,Qi as m,So as h,Xi as g,Xn as _,Yi as v,Zi as y,_r as b,br as x,cl as S,fa as C,gr as w,hs as T,ia as E,ja as D,ka as O,oa as k,ps as A,vr as j,wa as M,wo as N,xa as P,ya as F,yr as I,ys as L,zc as R}from"./index-CZPlNBPI.js";import"./CopyButton-CrGvE6D4.js";import{a as z,d as B,p as V}from"./GameConfigHelpers-dn8FVScG.js";import{t as H}from"./InviteFriendsButton-CXNj4bc3.js";import{t as U}from"./GameStartAlertController-C4Co9Ptb.js";var W=class extends f{constructor(...e){super(...e),this.eventBus=null,this.players=[],this.playerCount=0,this.gameConfig=null,this.currentLobbyId=``,this.currentClientID=``,this.nationCount=0,this.lobbyStartAt=null,this.serverTimeOffset=0,this.isConnecting=!0,this.lobbyCreatorClientID=null,this.hostedLobbies=[],this.hostedLobbiesLoaded=!1,this.hostedServerTimeOffset=0,this.gameStartAlert=new U(this,()=>this.currentLobbyId!==``),this.leaveLobbyOnClose=!0,this.countdownTimerId=null,this.handledJoinTimeout=!1,this.hostedLobbySocket=new _(e=>{this.hostedServerTimeOffset=C(e.serverTime),this.hostedLobbies=e.games?.hosted??[],this.hostedLobbiesLoaded=!0}),this.handleLobbyInfo=e=>{let t=e.lobby;this.currentClientID=e.myClientID,this.isConnecting&&t.clients&&(this.isConnecting=!1),this.updateFromLobby({...t,startsAt:t.startsAt??void 0})}}isPrivateLobby(){return this.gameConfig?.gameType===n.Private}get isSpectating(){return this.players.find(e=>e.clientID===this.currentClientID)?.spectator===!0}setSpectating(e){this.eventBus?.emit(new p(e))}renderHeaderSlot(){if(!this.currentLobbyId)return l({title:t(`private_lobby.title`),onBack:()=>this.closeAndLeave(),ariaLabel:t(`common.close`)});let e=this.gameConfig?.gameType===n.Public&&this.gameConfig.gameMode!==R.Team,r=this.gameConfig!==null&&!e,i=r?E`<copy-button .lobbyId=${this.currentLobbyId}></copy-button>`:void 0,a=r?H():void 0;return l({titleContent:E`<span class="${c}"
          >${t(`public_lobby.title`)}</span
        >
        ${this.gameStartAlert.renderBell()}`,onBack:()=>this.closeAndLeave(),ariaLabel:t(`common.close`),rightContent:a?E`<div class="flex items-center gap-2">${i}${a}</div>`:i})}renderSpectateToggle(){if(this.isConnecting)return E``;let e=this.isSpectating,n=e=>`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest transition ${e?`bg-white text-black`:`text-white/60 hover:text-white`}`;return E`
      <div class="flex items-center gap-1 rounded-xl bg-white/5 p-1">
        <button
          class=${n(!e)}
          ?disabled=${!e}
          @click=${()=>this.setSpectating(!1)}
        >
          ${t(`private_lobby.play`)}
        </button>
        <button
          class=${n(e)}
          ?disabled=${e}
          @click=${()=>this.setSpectating(!0)}
        >
          ${t(`private_lobby.spectate`)}
        </button>
      </div>
    `}renderBody(){if(!this.currentLobbyId)return this.renderJoinForm();let e=this.lobbyStartAt===null?null:i(this.lobbyStartAt,this.serverTimeOffset),r=e===null?this.isPrivateLobby()?t(`private_lobby.joined_waiting`):t(`public_lobby.waiting_for_players`):e>0?t(`public_lobby.starting_in`,{time:D(e)}):t(`public_lobby.started`),a=this.gameConfig?.maxPlayers??0,o=this.players?.filter(e=>!e.spectator).length??0,s=this.isPrivateLobby()?this.lobbyCreatorClientID??``:``;return E`
      <div class="flex flex-col h-full">
        <div class="flex-1 custom-scrollbar p-6 space-y-4 mr-1">
          <jj-tracker></jj-tracker>
          ${this.isConnecting?E`
                  <div
                    class="min-h-[240px] flex flex-col items-center justify-center gap-4"
                  >
                    <div
                      class="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"
                    ></div>
                    <p class="text-center text-white/80 text-sm">
                      ${t(`public_lobby.connecting`)}
                    </p>
                  </div>
                `:E`
                  ${this.gameConfig?this.renderGameConfig():E``}
                  ${this.players.length>0?E`
                          <lobby-player-view
                            class="mt-6"
                            .gameMode=${this.gameConfig?.gameMode??R.FFA}
                            .clients=${this.players}
                            .lobbyCreatorClientID=${s}
                            .currentClientID=${this.currentClientID}
                            .anonymizeNames=${this.gameConfig?.anonymizeNames??!1}
                            .teamCount=${this.gameConfig?.playerTeams??2}
                            .isPublicGame=${this.gameConfig?.gameType===n.Public}
                            .nationCount=${z(this.gameConfig?.nations??`default`,this.nationCount)}
                          ></lobby-player-view>
                        `:``}
                `}
        </div>

        ${E`
          <div
            class="p-6 lg:p-6 border-t border-white/10 bg-black/60 backdrop-blur-md shrink-0 sticky bottom-0 z-10"
          >
            <div
              class="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between gap-3"
            >
              <div class="flex flex-col">
                <span
                  class="text-[10px] font-bold uppercase tracking-widest text-white/40"
                  >${t(`public_lobby.status`)}</span
                >
                <span class="text-sm font-bold text-white">${r}</span>
              </div>
              ${this.renderSpectateToggle()}
              ${a>0?E`
                      <div
                        class="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-widest"
                      >
                        <span>${o}/${a}</span>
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
                    `:E``}
            </div>
          </div>
        `}
      </div>
    `}renderJoinForm(){return E`
      <div class="custom-scrollbar p-6 space-y-4 mr-1">
        <form @submit=${this.joinLobbyFromInput}>
          <div class="flex flex-col gap-3">
            <div class="flex gap-2">
              <input
                type="text"
                id="lobbyIdInput"
                placeholder=${t(`private_lobby.enter_id`)}
                @keyup=${this.handleChange}
                class="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono text-sm tracking-wider"
              />
              <o-button
                variant="ghost"
                size="md"
                iconPosition="only"
                .title=${t(`common.paste`)}
                .icon=${E`<svg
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
                  title=${t(`private_lobby.join_lobby`)}
                  width="block"
                  submit
                ></o-button>
              </div>
              <div class="flex-1">
                <o-button
                  variant="ghost"
                  title=${t(`private_lobby.spectate`)}
                  width="block"
                  @click=${this.spectateLobbyFromInput}
                ></o-button>
              </div>
            </div>
          </div>
        </form>
        ${this.renderHostedLobbies()}
      </div>
    `}renderHostedLobbies(){let e;return e=this.hostedLobbiesLoaded?this.hostedLobbies.length===0?E`<p class="text-sm text-white/50">
        ${t(`private_lobby.no_open_lobbies`)}
      </p>`:E`<div class="flex flex-col gap-2">
        ${this.hostedLobbies.map(e=>this.renderHostedLobbyRow(e))}
      </div>`:E`<div class="flex justify-center py-3">
        <div
          class="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"
        ></div>
      </div>`,E`
      <div class="pt-2">
        <div
          class="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2"
        >
          ${t(`private_lobby.open_lobbies`)}
        </div>
        ${e}
      </div>
    `}renderHostedLobbyRow(e){let n=e.gameConfig,a=n?P(n.gameMap)??n.gameMap:``,o=n?r(`maps/${encodeURIComponent(O(n.gameMap))}/thumbnail.webp`):``,s=n?x(n,null):[],c=n?.disabledUnits?.length??0,l=e.featured?e.label:void 0,u=l===void 0?`text-white`:{gold:`text-amber-300`,blue:`text-sky-300`,green:`text-emerald-300`,red:`text-rose-300`}[e.accent??`gold`],d=n?F(n):``,f=l?[a,d].filter(Boolean).join(` · `):d,p=e.startsAt??e.autoStartAt,m=p===void 0?void 0:i(p,this.hostedServerTimeOffset);return E`
      <button
        type="button"
        @click=${()=>this.joinHostedLobby(e)}
        class="w-full px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 active:bg-white/15 transition-all flex items-center gap-3 text-left"
      >
        <img
          src=${o}
          alt=${a}
          class="w-12 h-12 rounded-lg object-cover border border-white/10 shrink-0"
          @error=${e=>{e.target.style.display=`none`}}
        />
        <div class="flex flex-col flex-1 min-w-0">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-sm font-bold truncate ${u}"
              >${l??a}</span
            >
            ${e.custom?E`<span
                    class="px-1.5 py-0.5 bg-orange-500 text-white text-[10px] rounded font-bold uppercase tracking-wider shrink-0"
                    >${t(`public_lobby.custom`)}</span
                  >`:``}
          </div>
          <span class="text-xs text-white/60">${f}</span>
          ${s.length>0||c>0?E`<div class="flex flex-wrap gap-1 mt-1">
                  ${s.map(e=>E`<span
                      class="px-1.5 py-0.5 bg-white/10 text-white/70 text-[10px] rounded font-bold"
                      >${I(e)}</span
                    >`)}
                  ${c>0?E`<span
                          class="px-1.5 py-0.5 bg-red-500/20 text-red-200 text-[10px] rounded font-bold border border-red-500/30"
                          >${t(`private_lobby.disabled_units`)}:
                          ${c}</span
                        >`:``}
                </div>`:``}
        </div>
        <div class="flex flex-col items-end gap-1 shrink-0">
          <div class="flex items-center gap-1 text-white/80 text-xs font-bold">
            ${e.numClients}${n?.maxPlayers?`/${n.maxPlayers}`:``}
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.972 0 004 15v3H1v-3a3 3 0 013.75-2.906z"
              ></path>
            </svg>
          </div>
          ${m===void 0?``:E`<span
                  class="text-amber-300 text-xs font-bold tabular-nums"
                  title=${t(`host_modal.auto_start_timer`)}
                  >${m>0?D(m):t(`public_lobby.starting_game`)}</span
                >`}
        </div>
      </button>
    `}async joinHostedLobby(e){let n=e.gameID;this.startTrackingLobby(n,e);try{await this.checkActiveLobby(n)||(this.resetTrackingState(),this.showMessage(t(`private_lobby.not_found`),`red`))}catch(e){console.error(`Error joining hosted lobby:`,e),this.resetTrackingState(),this.showMessage(t(`private_lobby.error`),`red`)}}onOpen(e){this.leaveLobbyOnClose=!0,this.hostedLobbiesLoaded=!1,this.hostedLobbySocket.start();let t=typeof e?.lobbyId==`string`?e.lobbyId:``,n=e?.lobbyInfo;t&&(this.startTrackingLobby(t,n),n||this.handleUrlJoin(t,e?.spectate===!0))}async handleUrlJoin(e,n=!1){try{if(await this.checkActiveLobby(e,n))return;switch(await this.checkArchivedGame(e)){case`success`:return;case`redirected`:return;case`not_found`:this.resetTrackingState(),this.showMessage(t(`private_lobby.not_found`),`red`);return;case`version_mismatch`:this.resetTrackingState(),this.showMessage(t(`private_lobby.version_mismatch`),`red`);return;case`error`:this.resetTrackingState(),this.showMessage(t(`private_lobby.error`),`red`);return}}catch(e){console.warn(`Error checking lobby from URL:`,e),this.resetTrackingState(),this.showMessage(t(`private_lobby.error`),`red`)}}startTrackingLobby(e,t){this.currentLobbyId=e,this.currentClientID=``,this.gameConfig=null,this.players=[],this.nationCount=0,this.lobbyStartAt=null,this.serverTimeOffset=0,this.lobbyCreatorClientID=null,this.gameStartAlert.reset(),this.isConnecting=!0,this.handledJoinTimeout=!1,this.startLobbyUpdates(),t&&(this.updateFromLobby(t),`clients`in t&&t.clients&&(this.isConnecting=!1))}resetTrackingState(){this.stopLobbyUpdates(),this.currentLobbyId=``,this.currentClientID=``,this.isConnecting=!1}leaveLobby(){this.currentLobbyId&&this.dispatchEvent(new CustomEvent(`leave-lobby`,{detail:{lobby:this.currentLobbyId},bubbles:!0,composed:!0}))}confirmBeforeClose(){return this.currentLobbyId?this.confirmClose(t(`host_modal.leave_confirmation`)):!0}onClose(){this.hostedLobbySocket.stop(),this.hostedLobbies=[],this.hostedLobbiesLoaded=!1,this.clearCountdownTimer(),this.stopLobbyUpdates(),this.leaveLobbyOnClose&&(this.leaveLobby(),this.updateHistory(`/`)),this.lobbyIdInput&&(this.lobbyIdInput.value=``),this.gameConfig=null,this.players=[],this.currentLobbyId=``,this.currentClientID=``,this.nationCount=0,this.lobbyStartAt=null,this.serverTimeOffset=0,this.lobbyCreatorClientID=null,this.gameStartAlert.reset(),this.isConnecting=!0}disconnectedCallback(){this.hostedLobbySocket.stop(),this.clearCountdownTimer(),this.stopLobbyUpdates(),super.disconnectedCallback()}closeAndLeave(){this.leaveLobby();try{this.updateHistory(`/`)}catch(e){console.warn(`Failed to restore URL on leave:`,e)}this.leaveLobbyOnClose=!1,this.close()}disarmLeaveOnClose(){this.leaveLobbyOnClose=!1}closeWithoutLeaving(){this.disarmLeaveOnClose(),this.close()}updateHistory(e){k.isOnGamePortal()||history.replaceState(null,``,e)}renderGameConfig(){if(!this.gameConfig)return E``;let e=this.gameConfig,t=P(e.gameMap),n=O(e.gameMap),i=r(`maps/${encodeURIComponent(n)}/thumbnail.webp`),a=F(e),o=x(e,this.nationCount).map(e=>E`<span class="${w}"
          >${I(e)}</span
        >`),s=S.find(t=>t.type===e.gameMap),c=B(s);return E`
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
        <span class="text-lg font-bold text-white">${t}</span>
        <span class="text-sm text-white/60">${a}</span>
      </div>
      <div class="flex flex-col sm:flex-row gap-4 mb-6">
        <div
          data-test-map-preview
          class="flex items-center justify-center w-full ${o.length>0||c?`sm:w-3/5`:``} shrink-0 rounded-lg border border-white/10 bg-black/20 overflow-hidden"
        >
          <img
            src=${i}
            alt=${t??e.gameMap}
            class="block w-full max-h-60 object-contain"
            @error=${e=>{let t=e.target.parentElement;t&&(t.style.display=`none`)}}
          />
        </div>
        ${o.length>0||c?E`<div class="flex flex-col gap-3 min-w-0 flex-1">
                ${o.length>0?E`<div
                        data-test-lobby-settings
                        class="flex flex-wrap content-start gap-1 uppercase"
                      >
                        ${o}
                      </div>`:E``}
                ${c?E`<div
                        data-test-map-details
                        class="flex flex-col gap-1 text-xs text-white/80"
                      >
                        ${V(s)}
                      </div>`:E``}
              </div>`:E``}
      </div>
      ${b(e,`mt-4 mb-6`)} ${j(e,`mt-4 mb-6`)}
    `}updateFromLobby(e){if(this.players=`clients`in e?e.clients??[]:[],`serverTime`in e&&typeof e.serverTime==`number`&&(this.serverTimeOffset=C(e.serverTime)),this.lobbyStartAt=e.startsAt??null,this.syncCountdownTimer(),e.gameConfig){let t=this.gameConfig?.gameMap!==e.gameConfig.gameMap;this.gameConfig=e.gameConfig,t&&this.loadNationCount()}this.lobbyCreatorClientID=`lobbyCreatorClientID`in e?e.lobbyCreatorClientID??null:null}startLobbyUpdates(){if(this.stopLobbyUpdates(),!this.eventBus){console.warn(`JoinLobbyModal: eventBus not set, cannot subscribe to lobby updates`);return}this.eventBus.on(L,this.handleLobbyInfo)}stopLobbyUpdates(){this.eventBus?.off(L,this.handleLobbyInfo)}syncCountdownTimer(){if(this.lobbyStartAt===null){this.clearCountdownTimer();return}this.countdownTimerId===null&&(this.countdownTimerId=window.setInterval(()=>{this.checkForJoinTimeout(),this.requestUpdate()},1e3))}clearCountdownTimer(){this.countdownTimerId!==null&&(clearInterval(this.countdownTimerId),this.countdownTimerId=null)}checkForJoinTimeout(){this.handledJoinTimeout||!this.isConnecting||this.lobbyStartAt===null||!this.isModalOpen||M(this.serverTimeOffset)<this.lobbyStartAt||(this.handledJoinTimeout=!0,window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:t(`public_lobby.join_timeout`),color:`red`,duration:3500}})),this.closeAndLeave())}async loadNationCount(){if(!this.gameConfig){this.nationCount=0;return}let e=this.gameConfig.gameMap;try{let t=await a.getMapData(e).manifest();this.gameConfig?.gameMap===e&&(this.nationCount=t.nations.length)}catch(t){console.warn(`Failed to load nation count`,t),this.gameConfig?.gameMap===e&&(this.nationCount=0)}}isValidLobbyId(e){return o.test(e)}normalizeLobbyId(e){let t=e.trim();if(!t)return null;let n=this.extractLobbyIdFromUrl(t).trim();return this.isValidLobbyId(n)?n:null}sanitizeForLog(e){return e.replace(/[\r\n]/g,``)}extractLobbyIdFromUrl(e){if(!e.startsWith(`http`))return e;try{let t=new URL(e);for(let e of[`gdgameId`,`gameId`]){let n=t.searchParams.get(e);if(n&&o.test(n))return n}let n=t.pathname.match(/game\/([^/]+)/)?.[1];return n&&o.test(n)?n:e}catch(t){return console.warn(`Failed to parse lobby URL`,t),e}}setLobbyId(e){this.lobbyIdInput&&(this.lobbyIdInput.value=this.extractLobbyIdFromUrl(e))}handleChange(e){let t=e.target.value.trim();this.setLobbyId(t)}async pasteFromClipboard(){try{let e=await navigator.clipboard.readText();this.setLobbyId(e)}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}joinLobbyFromInput(e){return e.preventDefault(),this.enterLobbyFromInput(!1)}spectateLobbyFromInput(){return this.enterLobbyFromInput(!0)}async enterLobbyFromInput(e){let n=this.normalizeLobbyId(this.lobbyIdInput.value);if(!n){this.showMessage(t(`private_lobby.not_found`),`red`);return}this.lobbyIdInput.value=n,console.log(`Joining lobby with ID: ${this.sanitizeForLog(n)}`),this.startTrackingLobby(n);try{if(await this.checkActiveLobby(n,e))return;switch(await this.checkArchivedGame(n)){case`success`:return;case`redirected`:return;case`not_found`:this.resetTrackingState(),this.showMessage(t(`private_lobby.not_found`),`red`);return;case`version_mismatch`:this.resetTrackingState(),this.showMessage(t(`private_lobby.version_mismatch`),`red`);return;case`error`:this.resetTrackingState(),this.showMessage(t(`private_lobby.error`),`red`);return}}catch(e){console.warn(`Error checking lobby existence:`,e),this.resetTrackingState(),this.showMessage(t(`private_lobby.error`),`red`)}}showMessage(e,t=`green`){window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:e,duration:3e3,color:t}}))}async checkActiveLobby(e,n=!1){if(await h(),N(e,n))return!0;let r;try{let t=`${A.gameHttpBase(e)}/${A.gameWorkerPath(e)}/api/game/${e}/exists`;r=await fetch(t,{method:`GET`,headers:{"Content-Type":`application/json`}})}catch{return!1}if(!r.ok||!(r.headers.get(`content-type`)??``).includes(`application/json`))return!1;let i;try{i=await r.json()}catch(e){return console.warn(`Failed to parse active lobby response`,e),!1}return i.exists?(this.showMessage(t(n?`private_lobby.spectating`:`private_lobby.joined_waiting`)),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e,source:`private`,spectator:n},bubbles:!0,composed:!0,cancelable:!0})),!0):!1}async checkArchivedGame(t){let n=await fetch(`${e()}/game/${t}`,{method:`GET`,headers:{"Content-Type":`application/json`}});if(n.status===404)return`not_found`;if(n.status!==200)return`error`;let r=await n.json(),i=T.safeParse(r);if(!i.success)return`version_mismatch`;let a=A.gitCommit();if(a!==`DEV`&&i.data.gitCommit!==a){let e=this.sanitizeForLog(t);return console.warn(`Git commit hash mismatch for game ${e}`,r.details),await this.redirectToVersionedShell(t)?`redirected`:`version_mismatch`}return this.leaveLobbyOnClose=!1,d(t,i.data)?(this.close(),`success`):(this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:t,gameRecord:i.data,source:`private`},bubbles:!0,composed:!0,cancelable:!0})),`success`)}async redirectToVersionedShell(e){let t=await s(A.jwtAudience(),e,window.location.hostname);return t===null?!1:(window.location.href=t,!0)}};u([v(`#lobbyIdInput`)],W.prototype,`lobbyIdInput`,void 0),u([y({attribute:!1})],W.prototype,`eventBus`,void 0),u([g()],W.prototype,`players`,void 0),u([g()],W.prototype,`playerCount`,void 0),u([g()],W.prototype,`gameConfig`,void 0),u([g()],W.prototype,`currentLobbyId`,void 0),u([g()],W.prototype,`currentClientID`,void 0),u([g()],W.prototype,`nationCount`,void 0),u([g()],W.prototype,`lobbyStartAt`,void 0),u([g()],W.prototype,`serverTimeOffset`,void 0),u([g()],W.prototype,`isConnecting`,void 0),u([g()],W.prototype,`lobbyCreatorClientID`,void 0),u([g()],W.prototype,`hostedLobbies`,void 0),u([g()],W.prototype,`hostedLobbiesLoaded`,void 0),W=u([m(`join-lobby-modal`)],W);export{W as JoinLobbyModal};