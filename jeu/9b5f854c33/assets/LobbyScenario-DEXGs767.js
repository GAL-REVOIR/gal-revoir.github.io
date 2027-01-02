const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WorkerClient-D2s2S4Pg.js","./rolldown-runtime-DRW34idl.js","./index-TpVpnCcU.js","./vendor-BC4nIBJN.js","./index-a2NKsp7L.css"])))=>i.map(i=>d[i]);
import{$s as e,A as t,Cu as n,D as r,Il as i,O as a,Qs as o,Ro as s,Si as c,Xa as l,Ys as u,Zl as d,Zs as f,ac as p,ec as m,ml as h,nc as g,qs as _,xi as v}from"./index-TpVpnCcU.js";import{a as y,i as b,o as x,r as S}from"./SteamLogo-BXIqSP0-.js";import{a as C,i as w,n as T,t as E}from"./ScenarioBundle-Dxv1S9Hq.js";import{o as D}from"./ScenariosApi-BfdB-1Za.js";import{o as O}from"./ScenarioPicker-9OE8HBdz.js";function k(){return`${i()}#modal=scenario-editor`}function A(){let e=new URL(k(),window.location.href),t=window.location;e.origin===t.origin&&e.pathname===t.pathname&&e.search===t.search?(history.replaceState(null,``,e.href),t.reload()):t.href=e.href}var j=``,M=`inline-flex items-center gap-1 whitespace-nowrap rounded-sm font-bold underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer`,N=.5,P=class extends m{constructor(...e){super(...e),this.placement=`lobby_map`,this.scenarioId=``,this.kind=`map`,this.author=void 0,this.link=!0,this.userMe=!1,this.resolved=!1,this.settings=new n,this.impressionKey=null,this.watching=null,this.seen=null,this.confirming=null,this.onUserMe=e=>{this.userMe=e.detail,this.resolved=!0},this.onScenarioLoaded=()=>this.requestUpdate(),this.openEditor=async()=>{if(this.placement===`end_screen`){this.track(`editor_cta_click`),A();return}if(this.confirming!==null)return;let e=new AbortController;this.confirming=e;let t;try{t=await _(d(`make_your_own.leave_confirm`),void 0,e.signal)}finally{this.confirming=null}t&&this.isConnected&&(this.track(`editor_cta_click`),window.showPage===void 0?window.location.hash=`#modal=scenario-editor`:window.showPage(`page-scenario-editor`))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();let e=s();e!==null&&(this.userMe=e.response,this.resolved=!0),this.requestUpdate(),document.addEventListener(`userMeResponse`,this.onUserMe)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`userMeResponse`,this.onUserMe),this.stopSeen(),this.confirming?.abort()}variant(){return b(this.userMe,this.settings)}track(e){h().track({event:e,placement:this.placement,variant:this.variant()})}knownAuthor(){if(this.author!==void 0)return this.author;if(this.scenarioId===``)return null;if(c(this.scenarioId,this.onScenarioLoaded)!==void 0)return v(this.scenarioId)??null}updated(){let e=this.querySelector(`[data-make-your-own]`);if(!this.link||!this.resolved||this.variant()===`hidden`||e===null){this.stopSeen();return}let t=`${this.placement}:${this.scenarioId}`;this.impressionKey!==t&&(this.watching?.key!==t||this.watching.credit!==e)&&(this.stopSeen(),typeof IntersectionObserver<`u`&&(this.watching={key:t,credit:e},this.seen=new IntersectionObserver(e=>{e.some(e=>e.intersectionRatio>=N&&e.boundingClientRect.width>0&&e.boundingClientRect.height>0)&&(this.stopSeen(),this.impressionKey=t,this.track(`editor_cta_impression`))},{threshold:N}),this.seen.observe(e)))}stopSeen(){this.seen?.disconnect(),this.seen=null,this.watching=null}renderMade(e){let t=e!==null&&e.trim()!==``,n=d(y(this.kind,t?e:void 0),{author:j}),r=x(n,j);return p`<span data-cta-made
      >${!t||r===null?n:p`${r[0]}${this.renderName(e)}${r[1]}`}</span
    >`}renderName(e){return t(e,`font-bold text-white`)}renderLink(e){let t=p`${d(`make_your_own.link`)}<span
        aria-hidden="true"
        >›</span
      >`;if(e===`open_editor`)return p`<button
        type="button"
        data-cta-trigger
        data-cta-variant=${e}
        class="${M} text-[var(--color-aquarius)]"
        @click=${()=>void this.openEditor()}
      >
        <svg
          class="size-3.5 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25Zm17.7-10.2a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z"
          />
        </svg>
        ${t}
      </button>`;let n=`make_your_own_${this.placement}`,i=e===`web_access`?a(n):r(n);return p`<a
      href=${i}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-trigger
      data-cta-variant=${e}
      title=${e===`web_access`?d(`make_your_own.open_on_steam`):g}
      class="${M} text-steam-green"
      @click=${()=>this.track(`editor_cta_click`)}
    >
      ${S()}${t}
    </a>`}render(){if(!this.resolved)return g;let e=this.variant();if(e===`hidden`)return g;let t=this.knownAuthor();return t===void 0?g:p`<p
      class="m-0 text-xs leading-snug text-white/60 text-pretty"
      data-make-your-own
    >
      ${this.renderMade(t)}
      ${this.link?this.renderLink(e):g}
    </p>`}};u([o({type:String})],P.prototype,`placement`,void 0),u([o({type:String})],P.prototype,`scenarioId`,void 0),u([o({type:String})],P.prototype,`kind`,void 0),u([o({attribute:!1})],P.prototype,`author`,void 0),u([o({type:Boolean})],P.prototype,`link`,void 0),u([f()],P.prototype,`userMe`,void 0),u([f()],P.prototype,`resolved`,void 0),P=u([e(`make-your-own-cta`)],P);var F=class extends Error{constructor(e,t){super(t),this.problem=e}},I={current:null},L={current:null};function R(e){return`${e.id}:${e.version}:${e.hash}`}function z(e,t=!1){return V(I,e,t,G)}function B(e,t=!1){return V(L,e,t,K)}function V(e,t,n,r){let i=R(t);return e.current?.key===i&&!(n&&e.current.failed)?e.current.load:W(e,i,r(t))}function H(e,t){W(I,R(e),q(t,`scenario ${e.id} v${e.version}`))}function U(e,t){W(L,R(e),Promise.resolve(t))}function W(e,t,n){let r={key:t,load:n,failed:!1};return e.current=r,r.load.catch(()=>{r.failed=!0}),r.load}async function G({id:e,version:t,hash:n}){let r=`scenario ${e} v${t}`,i=await D(e,t);if(typeof i==`string`)throw new F(i,`${r}: download failed`);let a;try{a=await C(i,n)}catch(e){throw new F(e instanceof E?e.problem:`malformed`,`${r}: ${String(e)}`)}return q(a,r)}async function K({id:e,version:t,hash:n}){let r=`map ${e} v${t}`,i=await D(e,t);if(typeof i==`string`)throw new F(i,`${r}: download failed`);try{return await w(i,n)}catch(e){throw new F(e instanceof E?e.problem:`malformed`,`${r}: ${String(e)}`)}}async function q(e,t){let{readSnapshotHeader:n,UnreadableSnapshotError:r}=await l(async()=>{let{readSnapshotHeader:e,UnreadableSnapshotError:t}=await import(`./WorkerClient-D2s2S4Pg.js`).then(e=>e.r);return{readSnapshotHeader:e,UnreadableSnapshotError:t}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),i;try{i=await n(e.snapshot)}catch(e){throw e instanceof r?new F(`format`,`${t}: this build can't read its snapshot: ${String(e)}`):e}try{T(e.header,i)}catch(e){throw e instanceof E?new F(e.problem,`${t}: ${e.message}`):e}return{bundle:e,gameConfig:i.gameConfig}}function J(e){return e instanceof F?O(e.problem):`scenario_picker.error.start_failed`}function Y(e,t){return{...e,config:{...t,gameType:e.config.gameType}}}export{H as a,U as i,z as n,Y as o,J as r,B as t};