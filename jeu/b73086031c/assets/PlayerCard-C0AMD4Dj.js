import{$i as e,Ba as t,Bs as n,Ji as r,L as i,Qi as a,Xi as o,Zi as s,bc as c,ia as l,ta as u,yc as d}from"./index-CZPlNBPI.js";import{d as f,f as p,u as m}from"./CosmeticPreview-i-TG4X7d.js";var ee=2*Math.PI;function h(e){return e-Math.floor(e)}function te(e,t){let n=t.period??d.period,r=t.min??d.min,i=t.max??d.max,a=t.strength??d.strength;return(r+(i-r)*(.5-.5*Math.cos(ee*e/n)))*a}var g=.18;function _(e,t){let n=Math.max(-80,Math.min(80,t.angle??d.angle)),r=Math.abs(n)*Math.PI/180,i=g/2*(1/Math.cos(r)-1),a=.5*Math.tan(r),o=h(e/(t.period??d.period)),s=-.21-i;return{centreW:s+o*(1.3900000000000001+i-s),centreH:-a+o*2*a,lengthW:1+g*Math.tan(r),lengthH:1/Math.cos(r),angle:n}}function v(e,t){return h(e/(t.period??d.driftPeriod))}var y={low:[4,8],medium:[2,4],high:[1,2]},b=.06,x=.12,S=.08,C=.2,w=3;function T(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);let n=t>>>0;return()=>{n=n+1831565813>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function E(e,t,n){let r=T(e),i=(e,t)=>e+(t-e)*r(),[a,o]=y[t],s=[],c=0;for(;;){c+=i(a,o);let e=1+Math.floor(r()*3),t=c;for(let r=0;r<e;r++){r>0&&(c+=i(S,C));let e=i(b,x);if(c+e>n)return s;let a=s[s.length-w];a!==void 0&&c-(a.start+a.duration)<1||s.push({start:c,duration:e}),c+=e,t=c}c=t}}function D(e,t,n){let r=e-Math.floor(e/n)*n;for(let e of t){if(r<e.start)return!1;if(r<e.start+e.duration)return!0}return!1}var ne=20,O=50,re=2,ie=125,k=4,ae=2,oe=2e3,A=100,j=600,M=`card`,N=new Set,P=new Set,F=new Set;function I(e){N.add(e);for(let t of[...P])t.surface===e&&t.destroy();for(let t of[...F])t(e)}function L(e){return e.closest(`[data-player-card]`)?.getAttribute(`data-player-card`)??M}function R(){return document.body.classList.contains(`in-game`)}function z(e){let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2==1?t[n]:(t[n-1]+t[n])/2}var B=`(prefers-reduced-motion: reduce)`;function V(){return typeof matchMedia==`function`&&matchMedia(B).matches}var H=new Set,U=null,W=()=>{for(let e of[...H])e()};function G(e){return typeof matchMedia==`function`?(H.add(e),U===null&&(U=matchMedia(B),U.addEventListener(`change`,W)),()=>{H.delete(e),H.size===0&&U!==null&&(U.removeEventListener(`change`,W),U=null)}):()=>{}}function K(e,t,n=M){if(!e||t==null||N.has(n)||V())return null;let r=c.safeParse(t);return r.success?r.data:null}var se=`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;`,q=7,ce=`linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.85),rgba(255,255,255,0))`,le=class{constructor(e,t,n,r,i=M){this.host=e,this.container=t,this.animation=n,this.seed=r,this.surface=i,this.mounted=[],this.pending=0,this.ready=!1,this.destroyed=!1,this.onScreen=!0,this.observer=null,this.raf=null,this.last=null,this.t=0,this.windowMs=0,this.windowFrames=0,this.windowStutters=0,this.cadence=null,this.cadenceInGame=!1,this.intervals=[],this.flashes=null,this.onLayerLoad=()=>{this.destroyed||(this.pending--,!(this.pending>0)&&(this.ready=!0,this.apply(),this.container.style.visibility=``,this.update()))},this.onLayerError=()=>{this.destroy()},this.update=()=>{let e=this.ready&&!this.destroyed&&!N.has(this.surface)&&this.onScreen&&!document.hidden;e&&this.raf===null?this.raf=requestAnimationFrame(this.tick):!e&&this.raf!==null&&(cancelAnimationFrame(this.raf),this.raf=null,this.last=null,this.remeasure())},this.tick=e=>{if(this.raf=null,this.last!==null){let t=e-this.last;if(this.t+=t/1e3,this.tooSlow(t)){I(this.surface);return}}this.last=e,this.apply(),this.update()}}start(){if(!(this.destroyed||N.has(this.surface)||this.mounted.length>0)){P.add(this),this.container.style.visibility=`hidden`;for(let e of this.animation.layers)this.container.appendChild(this.mountLayer(e));typeof IntersectionObserver==`function`&&(this.onScreen=!1,this.observer=new IntersectionObserver(e=>{let t=e[e.length-1];t!==void 0&&(this.onScreen=t.isIntersecting),this.update()}),this.observer.observe(this.container)),document.addEventListener(`visibilitychange`,this.update)}}destroy(){this.destroyed||(this.destroyed=!0,P.delete(this),this.update(),this.observer?.disconnect(),this.observer=null,document.removeEventListener(`visibilitychange`,this.update),this.container.replaceChildren(),this.container.style.visibility=``,this.mounted=[])}image(e,t,r){let i=document.createElement(`img`);return r!==void 0&&(i.crossOrigin=r),i.dataset.cardFxImg=``,i.alt=``,i.decoding=`async`,i.setAttribute(`style`,t),this.pending++,i.addEventListener(`load`,this.onLayerLoad,{once:!0}),i.addEventListener(`error`,this.onLayerError,{once:!0}),i.src=n(e),i}mountLayer(e){let t=e.strength??d.strength,r=document.createElement(`div`);r.dataset.cardFxLayer=e.effect,r.setAttribute(`style`,`${se}overflow:hidden;`);let i=r;switch(e.effect){case`pulse`:case`flicker`:r.appendChild(this.image(e.src,`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;object-fit:cover;object-position:center;`)),r.style.opacity=`0`;break;case`drift`:{r.style.opacity=String(t),r.style.setProperty(`container-type`,`size`);let n=document.createElement(`div`);n.dataset.cardFxArt=``;let a=`max(100cqw, ${q*100}cqh)`,o=`max(100cqh, ${100/q}cqw)`;n.setAttribute(`style`,`position:absolute;width:${a};height:${o};left:calc((100cqw - ${a}) / 2);top:calc((100cqh - ${o}) / 2);`),i=document.createElement(`div`),i.setAttribute(`style`,`position:absolute;top:0;left:0;height:100%;width:200%;display:flex;will-change:transform;`);let s=`height:100%;width:50%;flex:none;`;i.append(this.image(e.src,s),this.image(e.src,s)),n.appendChild(i),r.appendChild(n);break}case`shimmer`:{let a=`url("${n(e.src)}")`;for(let e of[``,`-webkit-`])r.style.setProperty(`${e}mask-image`,a),r.style.setProperty(`${e}mask-size`,`cover`),r.style.setProperty(`${e}mask-position`,`center`),r.style.setProperty(`${e}mask-repeat`,`no-repeat`);let o=this.image(e.src,`display:none;`,`anonymous`);r.appendChild(o),r.style.setProperty(`container-type`,`size`);let{lengthW:s,lengthH:c}=_(0,e),l=`${(s*100).toFixed(2)}cqw + ${(c*100).toFixed(2)}cqh`;i=document.createElement(`div`),i.setAttribute(`style`,`position:absolute;left:0;top:calc(50cqh - (${l}) / 2);height:calc(${l});width:${g*100}cqw;opacity:${t};will-change:transform;background:${ce};`),r.appendChild(i);break}}return i.dataset.cardFxMove=``,this.mounted.push({layer:e,move:i,flashes:e.effect===`flicker`?this.cardFlashes():[]}),r}cardFlashes(){if(this.flashes===null){let e=this.animation.layers.filter(e=>e.effect===`flicker`).map(e=>e.rate??d.rate),t=[`high`,`medium`,`low`].find(t=>e.includes(t));this.flashes=E(this.seed,t,j)}return this.flashes}remeasure(){this.cadence=null,this.intervals=[],this.resetWindow()}resetWindow(){this.windowMs=0,this.windowFrames=0,this.windowStutters=0}tooSlow(e){let t=R();if(this.cadence!==null&&t!==this.cadenceInGame&&this.remeasure(),this.cadence===null)return this.intervals.push(Math.min(e,A)),this.intervals.length>=ne&&(this.cadence=z(this.intervals),this.cadenceInGame=t,this.intervals=[]),!1;let n=t?Math.max(A,k*this.cadence):A;if(this.windowMs+=Math.min(e,n),this.windowFrames++,!t&&e>Math.max(k*this.cadence,A)&&this.windowStutters++,this.windowMs<oe)return!1;let r=this.windowMs/this.windowFrames>(t?Math.min(Math.max(O,re*this.cadence),ie):O)||this.windowStutters>=ae;return this.resetWindow(),r}apply(){let e=this.t;for(let{layer:t,move:n,flashes:r}of this.mounted){let i=t.strength??d.strength;switch(t.effect){case`pulse`:n.style.opacity=te(e,t).toFixed(3);break;case`flicker`:n.style.opacity=D(e,r,j)?String(i):`0`;break;case`drift`:{let r=-v(e,t)*50;n.style.transform=`translateX(${r.toFixed(3)}%)`;break}case`shimmer`:{let r=_(e,t),i=((r.centreW-g/2)*100).toFixed(2),a=(r.centreH*100).toFixed(2);n.style.transform=`translateX(calc(${i}cqw + ${a}cqh)) rotate(${r.angle}deg)`;break}}}}},J=class extends e{constructor(...e){super(...e),this.background=null,this.animated=!1,this.failedUrl=null,this.loadedUrl=null,this.fx=null,this.fxKey=null,this.unsubscribeMotion=null,this.onError=()=>{this.failedUrl=this.background?.url??null},this.onLoad=()=>{this.loadedUrl=this.background?.url??null}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.unsubscribeMotion??=G(()=>this.syncFx()),this.hasUpdated&&this.syncFx()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeMotion?.(),this.unsubscribeMotion=null,this.stopFx()}updated(){this.syncFx()}stopFx(){this.fx?.destroy(),this.fx=null,this.fxKey=null}syncFx(){let e=this.background,t=e!==null&&this.isConnected?K(this.animated,e.animation,L(this)):null,n=e===null?null:`${e.name}\n${e.url}\n${JSON.stringify(e.animation)}`;if(t===null||e===null||e.url===this.failedUrl||e.url!==this.loadedUrl){this.stopFx();return}if(this.fx!==null&&this.fxKey===n)return;this.stopFx();let r=this.querySelector(`[data-card-fx]`);r!==null&&(this.fx=new le(this,r,t,e.name,L(this)),this.fxKey=n,this.fx.start())}render(){let e=this.background;return l`<div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        data-card-bg-default
        class="absolute inset-0 bg-gradient-to-br from-[#0b1424] to-[#132644]"
      ></div>
      ${e!==null&&e.url!==this.failedUrl?l`<img
              data-card-bg-base
              class="absolute inset-0 h-full w-full object-cover object-center"
              src=${n(e.url)}
              alt=""
              decoding="async"
              @load=${this.onLoad}
              @error=${this.onError}
            />`:u}
      <div data-card-fx class="absolute inset-0"></div>
      <div
        class="absolute inset-0"
        style="background: linear-gradient(90deg, rgba(8,15,30,0.92) 0%, rgba(8,15,30,0.7) 30%, rgba(8,15,30,0) 45%)"
      ></div>
    </div>`}};r([s({attribute:!1})],J.prototype,`background`,void 0),r([s({type:Boolean})],J.prototype,`animated`,void 0),r([o()],J.prototype,`failedUrl`,void 0),r([o()],J.prototype,`loadedUrl`,void 0),J=r([a(`card-background`)],J);function ue(e,t){let n=e.card??null,r=n?.background===void 0?void 0:t?.cardBackgrounds?.[n.background],i=n?.title===void 0?void 0:t?.cardTitles?.[n.title];return{username:e.username,clanTag:e.clanTag,badge:e.badge,background:r===void 0?null:{name:r.name,url:r.url,rarity:String(r.rarity),animation:r.animation},title:i===void 0?null:{name:i.name,text:i.text,accent:i.accent},trackers:(n?.trackers??[]).flatMap(e=>e.value===void 0?[]:[{stat:e.stat,value:e.value}])}}function Y(e,t,n){return e===`win_rate`&&Number.isFinite(t)?`${Math.round(t)}%`:de(t,n)}function de(e,t){if(!Number.isFinite(e))return`—`;if(!t||Math.abs(e)<1e3)return e.toLocaleString();let[n,r]=Math.abs(e)>=1e6?[1e6,`M`]:[1e3,`k`],i=Math.floor(e/n*10)/10;return`${i%1==0?i.toFixed(0):i.toFixed(1)}${r}`}function X(e,t){return e.title===null?u:l`<div
    data-card-title
    class="truncate font-bold leading-tight ${t}"
    style="color: ${e.title.accent??`#fbbf24`}"
  >
    ${e.title.text}
  </div>`}var Z=400,Q=class extends e{constructor(...e){super(...e),this.view=null,this.size=`end`,this.narrow=!1,this.animated=!1,this.resizeObserver=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),fe(),typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(e=>{let t=e[0]?.contentRect.width??0;t>0&&(this.narrow=t<Z)}),this.resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),this.resizeObserver=null}renderBadge(e){let t=e.badge;if(t===null)return u;let n=this.size===`account`?96:64;return l`<div class="relative grid shrink-0 place-items-center">
      <div
        aria-hidden="true"
        class="absolute -inset-3 rounded-full"
        style="background: radial-gradient(circle, ${i(t.prestige,t.legend)}55 0%, transparent 70%)"
      ></div>
      <level-badge
        class="relative"
        .level=${t.level}
        .prestige=${t.prestige}
        .legend=${t.legend}
        .size=${n}
      ></level-badge>
    </div>`}renderTrackers(e){return e.trackers.length===0?u:this.narrow?l`<div
        data-card-trackers-inline
        class="mt-0.5 flex flex-wrap gap-x-3 text-xs text-white/70"
      >
        ${e.trackers.map(e=>l`<span data-card-tracker=${e.stat}
              ><span class="font-black text-white tabular-nums"
                >${Y(e.stat,e.value,!0)}</span
              >
              ${t(`player_card.tracker_${e.stat}`)}</span
            >`)}
      </div>`:l`<div data-card-trackers class="flex shrink-0 items-stretch">
      ${e.trackers.map((e,n)=>l`<div
            data-card-tracker=${e.stat}
            class="flex min-w-[4.5rem] flex-col items-center justify-center px-3 ${n>0?`border-l border-white/15`:``}"
          >
            <span
              class="font-black tabular-nums leading-none text-white ${this.size===`account`?`text-2xl`:`text-xl`}"
              >${Y(e.stat,e.value,!1)}</span
            >
            <span
              class="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/55"
              >${t(`player_card.tracker_${e.stat}`)}</span
            >
          </div>`)}
    </div>`}renderPanel(e,n){let r=e.badge;return l`<section
      data-player-card="panel"
      data-card-rarity=${n}
      class="player-card relative w-full overflow-hidden rounded-xl border-2 text-white"
    >
      <card-background
        .background=${e.background}
        .animated=${!1}
      ></card-background>
      <div
        data-card-row
        class="relative flex min-h-[52px] items-center gap-1.5 px-3 py-2"
      >
        ${r===null?u:l`<level-badge
                class="shrink-0"
                .level=${r.level}
                .prestige=${r.prestige}
                .legend=${r.legend}
                .size=${28}
              ></level-badge>`}
        <div class="min-w-fit flex-1">
          <div class="flex w-0 min-w-full items-center gap-1.5">
            ${m(e.clanTag,!0)}
            ${p(e.username,`min-w-0 text-base`)}
          </div>
          ${X(e,`w-0 min-w-full text-xs`)}
          ${r===null?u:l`<div
                  class="whitespace-nowrap [&_[data-profile-level-line]]:text-[11px] [&_[data-profile-level-line]]:tracking-normal"
                >
                  ${f(r,!0)}
                </div>`}
        </div>
        ${e.trackers.length===0?u:l`<div
                data-card-trackers-inline
                class="flex min-w-0 items-stretch"
              >
                ${e.trackers.map((e,n)=>l`<div
                      data-card-tracker=${e.stat}
                      class="flex min-w-0 max-w-[4.5rem] flex-col items-center justify-center px-1 ${n>0?`border-l border-white/15`:``}"
                    >
                      <span
                        class="text-sm font-black leading-none text-white tabular-nums"
                        >${Y(e.stat,e.value,!0)}</span
                      >
                      <span
                        class="mt-0.5 max-w-full truncate text-[11px] leading-tight text-white/60"
                        >${t(`player_card.tracker_${e.stat}`)}</span
                      >
                    </div>`)}
              </div>`}
      </div>
    </section>`}render(){let e=this.view;if(e===null)return u;let t=e.background?.rarity??`common`,n=this.size===`thumb`?`h-16 w-40`:this.size===`account`?`min-h-[140px] w-full`:`min-h-[92px] w-full`;return this.size===`panel`?this.renderPanel(e,t):this.size===`thumb`?l`<section
        data-player-card="thumb"
        data-card-rarity=${t}
        class="player-card relative overflow-hidden rounded-lg border-2 ${n}"
      >
        <card-background .background=${e.background}></card-background>
        ${e.title===null?u:l`<div
                class="absolute inset-x-0 bottom-0 bg-black/45 px-2 py-0.5 text-center"
              >
                ${X(e,`text-xs`)}
              </div>`}
      </section>`:l`<section
      data-player-card=${this.size}
      data-card-rarity=${t}
      class="player-card relative overflow-hidden rounded-xl border-2 text-white ${n}"
    >
      <card-background
        .background=${e.background}
        .animated=${this.animated}
      ></card-background>
      <div
        class="relative flex h-full items-center gap-4 ${this.size===`account`?`px-6 py-5`:`px-4 py-3`}"
      >
        ${this.renderBadge(e)}
        <div class="min-w-0 flex-1">
          <div class="flex min-w-0 items-center gap-2">
            ${m(e.clanTag,!0)}
            ${p(e.username,this.size===`account`?`text-3xl`:`text-2xl`)}
          </div>
          ${e.badge===null?u:f(e.badge,!0)}
          ${X(e,`text-sm`)}
          ${this.narrow?this.renderTrackers(e):u}
        </div>
        ${this.narrow?u:this.renderTrackers(e)}
      </div>
    </section>`}};r([s({attribute:!1})],Q.prototype,`view`,void 0),r([s({type:String})],Q.prototype,`size`,void 0),r([s({type:Boolean})],Q.prototype,`narrow`,void 0),r([s({type:Boolean})],Q.prototype,`animated`,void 0),Q=r([a(`player-card`)],Q);var $=!1;function fe(){if($||typeof document>`u`)return;$=!0;let e=document.createElement(`style`);e.textContent=`
    /* A block, so the ResizeObserver sees its width (an inline host reads 0
       and the phone layout never turns on). */
    player-card { display: block; }
    .player-card[data-card-rarity="common"] { border-color: rgba(255,255,255,0.15); }
    .player-card[data-card-rarity="uncommon"] { border-color: rgba(74,222,128,0.45); }
    .player-card[data-card-rarity="rare"] { border-color: rgba(96,165,250,0.5); }
    .player-card[data-card-rarity="epic"] { border-color: rgba(192,132,252,0.6); }
    .player-card[data-card-rarity="legendary"] { border-color: rgba(251,146,60,0.65); }
    .player-card[data-card-rarity="oneofone"] {
      border-color: rgba(253,224,71,0.85);
      box-shadow: 0 0 0 1px rgba(232,121,249,0.5), 0 0 18px rgba(253,224,71,0.25);
    }
  `,document.head.appendChild(e)}export{Y as n,ue as t};