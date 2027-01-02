import{$s as e,If as t,Lf as n,Pf as r,Qs as i,Rf as a,Xs as o,Ys as s,Zl as c,Zs as l,ac as u,as as d,da as f,ec as p,ff as m,la as h,nc as g}from"./index-TpVpnCcU.js";import{t as _}from"./repeat-BiIwvyYF.js";import{n as v,r as y}from"./MapDetails-BnPVYi_k.js";var b=1.340264,x=-.081106,S=893e-6,C=.003796,w=Math.sqrt(3)/2;function T(e,t){let n=Math.asin(w*Math.sin(e*Math.PI/180)),r=n*n,i=r*r*r;return[t*Math.PI/180*Math.cos(n)/(w*(b+3*x*r+i*(7*S+9*C*r))),n*(b+x*r+i*(S+C*r))]}var E=1e3,D=E/2/T(0,180)[0],O=Math.ceil(2*T(90,0)[1]*D);function k(e,t){let[n,r]=T(e,t);return[E/2+n*D,O/2-r*D]}var A=r.flatMap(e=>{if(e.location===void 0)return[];let[t,n]=k(e.location.lat,e.location.lon);return[{map:e,x:t,y:n,continental:e.categories.includes(`continental`)}]}).sort((e,t)=>Number(t.continental)-Number(e.continental)),j=A.filter(e=>e.continental),M=new Set(j.filter(e=>j.some(t=>t.y<e.y&&e.y-t.y<30&&Math.abs(t.x-e.x)<60))),N=O/E,P=E/10,F=1.6,I=5,L=null;function R(){return L??=fetch(d(`images/AtlasMap.svg`)).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.text()}).then(e=>{let t=new DOMParser().parseFromString(e,`image/svg+xml`),n=e=>t.getElementById(e)?.getAttribute(`d`)??``,r={sphere:n(`sphere`),land:n(`land`)};if(!r.sphere||!r.land)throw Error(`AtlasMap.svg is missing the sphere or land path`);return r}).catch(e=>{throw L=null,e})}var z=class extends p{constructor(...e){super(...e),this.selectedMap=t.World,this.useRandomMap=!1,this.paths={sphere:``,land:``},this.view={x:0,y:0,width:E},this.hovered=null,this.stats=new Map,this.revealDetails=!1,this.pointers=new Map,this.dragDistance=0}createRenderRoot(){return this}updated(e){this.revealDetails&&(e.has(`revealDetails`)||e.has(`stats`))&&this.querySelector(`[role="tooltip"]`)?.scrollIntoView({block:`nearest`})}connectedCallback(){super.connectedCallback(),R().then(e=>this.paths=e).catch(e=>console.warn(`Failed to load the atlas map:`,e))}get zoomed(){return this.view.width<E}setView(e,t,n){let r=n*N;this.view={x:Math.min(E-n,Math.max(0,e)),y:Math.min(O-r,Math.max(0,t)),width:n}}zoomTo(e,t=.5,n=.5){let{x:r,y:i,width:a}=this.view,o=Math.min(E,Math.max(P,e));this.setView(r+t*(a-o),i+n*(a-o)*N,o)}frameFraction(e,t){let n=this.frame.getBoundingClientRect();return[(e-n.left)/n.width,(t-n.top)/n.height]}handleWheel(e){if(e.deltaY>0&&!this.zoomed||e.deltaY<0&&this.view.width<=P)return;e.preventDefault();let t=e.deltaY*(e.deltaMode===1?16:1);this.zoomTo(this.view.width*Math.exp(Math.max(-100,Math.min(100,t))/250),...this.frameFraction(e.clientX,e.clientY))}handlePointerDown(e){(e.pointerType!==`mouse`||e.button===0)&&(e.pointerType===`touch`&&!this.isOnPin(e)&&(this.hovered=null),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1&&(this.dragDistance=0))}handlePointerMove(e){let t=this.pointers.get(e.pointerId);if(t===void 0)return;let n=[...this.pointers].filter(([t])=>t!==e.pointerId);if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),n.length===0){let n=e.clientX-t.x,r=e.clientY-t.y;if(this.dragDistance+=Math.abs(n)+Math.abs(r),this.dragDistance<=I)return;this.frame.hasPointerCapture(e.pointerId)||(this.frame.setPointerCapture(e.pointerId),this.hovered=null);let i=this.view.width/this.frame.clientWidth;this.setView(this.view.x-n*i,this.view.y-r*i,this.view.width);return}let r=n[0][1],i=Math.hypot(t.x-r.x,t.y-r.y),a=Math.hypot(e.clientX-r.x,e.clientY-r.y);this.dragDistance=1/0,this.hovered=null,i>0&&a>0&&this.zoomTo(this.view.width*i/a,...this.frameFraction((e.clientX+r.x)/2,(e.clientY+r.y)/2))}handlePointerUp(e){this.pointers.delete(e.pointerId)}isOnPin(e){return e.target.closest(`[data-atlas-pin]`)!==null}hover(e){this.hovered=e,this.revealDetails=!1;let t=e.map.type;this.stats.has(t)||h(t).then(e=>{this.stats=new Map(this.stats).set(t,v(e))}).catch(e=>console.warn(`Failed to load map stats:`,e))}selectPin(e){this.dragDistance>I||(this.hover(e),this.revealDetails=!0,this.onSelectMap?.(e.map.type))}position(e){return[(e.x-this.view.x)/this.view.width*100,(e.y-this.view.y)/(this.view.width*N)*100]}renderPin(e){let[t,n]=this.position(e);if(t<-2||t>102||n<-2||n>102)return g;let r=!this.useRandomMap&&e.map.type===this.selectedMap,i=c(e.map.translationKey);return u`<button
      type="button"
      tabindex="-1"
      data-atlas-pin=${e.map.id}
      aria-label=${i}
      aria-pressed=${r}
      class="group/pin absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center ${r?`z-10`:``}"
      style="left: ${t}%; top: ${n}%"
      @pointerenter=${()=>this.hover(e)}
      @pointerleave=${t=>{t.pointerType!==`touch`&&this.hovered===e&&(this.hovered=null)}}
      @click=${()=>this.selectPin(e)}
    >
      ${e.continental?u`<span
              class="flex h-4 w-4 items-center justify-center rounded-full border-2 bg-black/40 transition-transform duration-150 group-hover/pin:scale-125 ${r?`border-cyber-yellow shadow-[0_0_10px_rgba(255,215,0,0.7)]`:`border-aquarius`}"
            >
              <span
                class="h-1.5 w-1.5 rounded-full ${r?`bg-cyber-yellow`:`bg-aquarius`}"
              ></span>
            </span>`:u`<span
              class="rounded-full ring-2 ring-black/50 transition-transform duration-150 group-hover/pin:scale-150 ${r?`h-3.5 w-3.5 bg-cyber-yellow shadow-[0_0_10px_rgba(255,215,0,0.8)]`:`h-2.5 w-2.5 bg-emerald-400`}"
            ></span>`}
    </button>`}renderContinentLabel(e){let[t,n]=this.position(e);return t<0||t>100||n<0||n>100?g:u`<span
      class="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap text-[11px] font-bold text-aquarius [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]"
      style="left: ${t}%; ${M.has(e)?`top: calc(${n}% + 10px)`:`bottom: calc(${100-n}% + 10px)`}"
    >
      ${c(e.map.translationKey)}
    </span>`}renderTooltip(){let e=this.hovered;if(e===null)return g;let[t,n]=this.position(e),r=Math.max(0,Math.min(100,t)),i=Math.max(0,Math.min(100,n));return u`<div
      class="pointer-events-none mt-2 @lg:absolute @lg:inset-y-1 @lg:z-30 @lg:mt-0 @lg:flex @lg:w-56 @lg:flex-col"
      style=${r<50?`left: calc(${r}% + 16px)`:`right: calc(${100-r}% + 16px)`}
    >
      <div style="flex-grow: ${i}"></div>
      <div
        role="tooltip"
        class="flex shrink-0 flex-col gap-1 rounded-lg border border-white/10 bg-zinc-900/95 p-2 text-xs text-white/90 shadow-xl"
      >
        <div class="flex items-center gap-2 @lg:flex-col @lg:items-stretch">
          <img
            src=${f.getMapData(e.map.type).webpPath}
            alt=""
            draggable="false"
            class="aspect-[2/1] w-24 shrink-0 rounded-md bg-black/30 object-contain @lg:mb-1 @lg:w-full"
          />
          <div class="text-sm font-bold uppercase tracking-wider text-white">
            ${c(e.map.translationKey)}
          </div>
        </div>
        ${y(e.map,this.stats.get(e.map.type))}
      </div>
      <div style="flex-grow: ${100-i}"></div>
    </div>`}renderControls(){let e=`flex h-8 w-8 items-center justify-center text-lg font-bold text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent`;return u`<div
      class="absolute right-2 top-2 z-20 flex flex-col overflow-hidden rounded-lg border border-white/10 bg-black/50 backdrop-blur-sm"
      @pointerdown=${e=>e.stopPropagation()}
    >
      <button
        type="button"
        class=${e}
        aria-label=${c(`map_component.zoom_in`)}
        title=${c(`map_component.zoom_in`)}
        ?disabled=${this.view.width<=P}
        @click=${()=>this.zoomTo(this.view.width/F)}
      >
        +
      </button>
      <button
        type="button"
        class=${e}
        aria-label=${c(`map_component.zoom_out`)}
        title=${c(`map_component.zoom_out`)}
        ?disabled=${!this.zoomed}
        @click=${()=>this.zoomTo(this.view.width*F)}
      >
        −
      </button>
      ${this.zoomed?u`<button
              type="button"
              class=${e}
              aria-label=${c(`map_component.atlas_reset`)}
              title=${c(`map_component.atlas_reset`)}
              @click=${()=>this.setView(0,0,E)}
            >
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  fill-rule="evenodd"
                  d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H3.989a.75.75 0 00-.75.75v4.242a.75.75 0 001.5 0v-2.43l.31.31a7 7 0 0011.712-3.138.75.75 0 00-1.449-.39zm1.23-3.723a.75.75 0 00.219-.53V2.929a.75.75 0 00-1.5 0V5.36l-.31-.31A7 7 0 003.239 8.188a.75.75 0 101.448.389A5.5 5.5 0 0113.89 6.11l.311.31h-2.432a.75.75 0 000 1.5h4.243a.75.75 0 00.53-.219z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>`:g}
    </div>`}renderLegend(){return u`<div
      class="pointer-events-none absolute bottom-2 left-2 z-20 flex items-center gap-3 rounded-lg bg-black/50 px-2.5 py-1.5 text-[11px] text-white/70 backdrop-blur-sm"
    >
      <span class="flex items-center gap-1.5">
        <span
          class="h-3 w-3 rounded-full border-2 border-aquarius bg-black/40"
        ></span>
        ${c(`map_component.atlas_continental`)}
      </span>
      <span class="flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
        ${c(`map_component.atlas_regional`)}
      </span>
    </div>`}render(){let{x:e,y:t,width:n}=this.view;return u`<div class="@container relative">
      <div
        data-atlas-frame
        class="relative w-full select-none overflow-hidden rounded-xl border border-white/10 bg-slate-950/60 ${this.zoomed?`cursor-grab active:cursor-grabbing`:``}"
        style="aspect-ratio: ${E} / ${O}; touch-action: ${this.zoomed?`none`:`pan-y`}"
        @wheel=${{handleEvent:e=>this.handleWheel(e),passive:!1}}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @pointerup=${this.handlePointerUp}
        @pointercancel=${this.handlePointerUp}
        @pointerleave=${this.handlePointerUp}
      >
        <svg
          class="absolute inset-0 h-full w-full ${this.paths.land?``:`animate-pulse`}"
          viewBox="${e} ${t} ${n} ${n*N}"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d=${this.paths.sphere}
            vector-effect="non-scaling-stroke"
            stroke-width="0.75"
            class="fill-slate-900/80 stroke-slate-500/30"
          ></path>
          <path
            d=${this.paths.land}
            fill-rule="evenodd"
            vector-effect="non-scaling-stroke"
            stroke-width="0.75"
            class="fill-slate-700/60 stroke-slate-400/30"
          ></path>
        </svg>
        ${j.map(e=>this.renderContinentLabel(e))}
        ${A.map(e=>this.renderPin(e))} ${this.renderControls()}
        ${this.renderLegend()}
      </div>
      ${this.renderTooltip()}
    </div>`}};s([i({type:String})],z.prototype,`selectedMap`,void 0),s([i({type:Boolean})],z.prototype,`useRandomMap`,void 0),s([i({attribute:!1})],z.prototype,`onSelectMap`,void 0),s([l()],z.prototype,`paths`,void 0),s([l()],z.prototype,`view`,void 0),s([l()],z.prototype,`hovered`,void 0),s([l()],z.prototype,`stats`,void 0),s([l()],z.prototype,`revealDetails`,void 0),s([o(`[data-atlas-frame]`)],z.prototype,`frame`,void 0),z=s([e(`atlas-map`)],z);var B=`map-favorites`,V=new Set(Object.values(t));function H(){try{let e=localStorage.getItem(B);if(e===null)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>typeof e==`string`&&V.has(e)):[]}catch(e){return console.warn(`Failed to read favorite maps from localStorage:`,e),[]}}function U(e){let t=H(),n=t.indexOf(e);n>=0?t.splice(n,1):t.push(e);try{localStorage.setItem(B,JSON.stringify(t))}catch(e){console.warn(`Failed to save favorite maps to localStorage:`,e)}return t}function W(e,t=``){return u`<svg
    viewBox="0 0 24 24"
    class=${t}
    fill=${e?`currentColor`:`none`}
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
    />
  </svg>`}var G=`url('data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path d="m59.903346 13.687732v6.602231h6.60223v19.806691h-6.60223v6.602231H40.096654v-6.602231h-6.60223V20.289963h6.60223v-6.602231z" fill="white"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M33.494424.48327138V7.0855019h-6.602231v6.6022301h-6.60223v33.011153h6.60223v6.60223h6.602231v6.602231h-6.602231v39.613383h6.602231v-6.602231h6.60223v-6.60223h4.951673v-6.602231h6.602231v6.602231h6.60223v6.60223h6.602231v6.602231h6.60223V59.903346h-4.951673v-6.602231h6.602231v-6.60223h6.60223V13.687732h-6.60223V7.0855019H66.505576V.48327138ZM58.252788 86.312268v-6.602231h-6.60223v-6.60223h-6.602231v6.60223h-6.60223v6.602231H33.494424V59.903346H64.855019V86.312268ZM59.903346 7.0855019H40.096654v6.6022301h-6.60223v6.602231h-6.602231v19.806691h6.602231v6.602231h6.60223v6.60223h19.806692v-6.60223h6.60223v-6.602231h6.602231V20.289963h-6.602231v-6.602231h-6.60223z" fill="white"/>
</svg>
`)}') no-repeat center / contain`,K=[m.Easy,m.Medium,m.Hard,m.Impossible],q={[m.Easy]:`var(--medal-easy)`,[m.Medium]:`var(--medal-medium)`,[m.Hard]:`var(--medal-hard)`,[m.Impossible]:`var(--medal-impossible)`};function J(e,t=`w-5 h-5`,n=!0){return u`<div
    class="${t} ${n?`opacity-100`:`opacity-25`}"
    style="background-color:${q[e]}; mask:${G}; -webkit-mask:${G};"
    title=${c(`difficulty.${e.toLowerCase()}`)}
  ></div>`}var Y=class extends p{constructor(...e){super(...e),this.mapKey=``,this.selected=!1,this.translation=``,this.showMedals=!1,this.favorite=!1,this.wins=new Set,this.mapWebpPath=null,this.mapName=null,this.isLoading=!0,this.hasNations=!0,this.observer=null,this.dataLoaded=!1}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.observer=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&!this.dataLoaded&&(this.dataLoaded=!0,this.loadMapData(),this.observer?.disconnect())},{rootMargin:`200px`}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),this.observer=null,super.disconnectedCallback()}updated(e){let t=e.get(`mapKey`);e.has(`mapKey`)&&t!==void 0&&t!==this.mapKey&&this.dataLoaded&&this.loadMapData()}async loadMapData(){if(this.mapKey)try{this.isLoading=!0,this.stats=void 0;let e=t[this.mapKey];this.mapWebpPath=f.getMapData(e).webpPath;let n=await h(e);this.mapName=n.name,this.stats=v(n),this.hasNations=Array.isArray(n.nations)&&n.nations.length>0}catch(e){console.warn(`Failed to load map data:`,e)}finally{this.isLoading=!1}}handleKeydown(e){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.target.click())}preventImageDrag(e){e.preventDefault()}handleToggleFavorite(e){e.stopPropagation(),e.preventDefault(),this.onToggleFavorite?.()}renderFavoriteButton(){return this.onToggleFavorite?u`<button
      type="button"
      @click=${this.handleToggleFavorite}
      @keydown=${e=>e.stopPropagation()}
      aria-pressed=${this.favorite}
      aria-label=${c(this.favorite?`map_component.unfavorite`:`map_component.favorite`)}
      title=${c(this.favorite?`map_component.unfavorite`:`map_component.favorite`)}
      class="absolute top-1.5 right-1.5 w-7 h-7 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm transition-all duration-200 active:scale-90 ${this.favorite?`opacity-100 text-cyber-yellow`:`opacity-0 group-hover:opacity-100 text-white hover:text-cyber-yellow`}"
    >
      ${W(this.favorite,`w-4 h-4`)}
    </button>`:null}render(){let e=this.stats===void 0?null:this.unavailable?.(this.stats)??null;return u`
      <div
        role="button"
        tabindex="0"
        aria-selected="${this.selected}"
        aria-label="${this.translation??this.mapName??this.mapKey}"
        @keydown="${this.handleKeydown}"
        class="relative w-full h-full p-3 flex flex-col items-center justify-between rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 gap-3 group hover:z-10 focus-within:z-10 ${this.selected?`bg-malibu-blue/20 border-malibu-blue/50 shadow-[var(--shadow-malibu-blue-strong)]`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-105`} ${e===null?``:`opacity-50`}"
      >
        ${this.isLoading?u`<div
                class="w-full aspect-[2/1] text-white/40 transition-transform duration-200 rounded-lg bg-black/20 text-xs font-bold uppercase tracking-wider flex items-center justify-center animate-pulse"
              >
                ${c(`common.loading`)}
              </div>`:this.mapWebpPath?u`<div
                  class="w-full aspect-[2/1] relative overflow-hidden rounded-lg bg-black/20"
                >
                  <img
                    src="${this.mapWebpPath}"
                    alt="${this.translation||this.mapName}"
                    draggable="false"
                    @dragstart=${this.preventImageDrag}
                    class="w-full h-full object-cover ${this.selected?`opacity-100`:`opacity-80`} group-hover:opacity-100 transition-opacity duration-200"
                  />
                  ${this.renderFavoriteButton()}
                </div>`:u`<div
                  class="w-full aspect-[2/1] text-red-400 transition-transform duration-200 rounded-lg bg-red-500/10 text-xs font-bold uppercase tracking-wider flex items-center justify-center"
                >
                  ${c(`map_component.error`)}
                </div>`}
        ${this.showMedals&&this.hasNations?u`<div class="flex gap-1 justify-center w-full">
                ${this.renderMedals()}
              </div>`:null}
        <div
          class="text-xs font-bold text-white uppercase tracking-wider text-center leading-tight break-words hyphens-auto"
        >
          ${this.translation||this.mapName}
        </div>
        ${e===null?null:u`<div
                class="text-xs text-white text-center"
                data-map-unavailable
              >
                ${e}
              </div>`}
        <map-details
          class="contents"
          .map=${a.find(e=>e.id===this.mapKey)}
          .stats=${this.stats}
        ></map-details>
      </div>
    `}renderMedals(){let e=this.readWins();return K.map(t=>J(t,`w-5 h-5`,e.has(t)))}readWins(){return this.wins??new Set}};s([i({type:String})],Y.prototype,`mapKey`,void 0),s([i({type:Boolean})],Y.prototype,`selected`,void 0),s([i({type:String})],Y.prototype,`translation`,void 0),s([i({type:Boolean})],Y.prototype,`showMedals`,void 0),s([i({type:Boolean})],Y.prototype,`favorite`,void 0),s([i({attribute:!1})],Y.prototype,`wins`,void 0),s([i({attribute:!1})],Y.prototype,`onToggleFavorite`,void 0),s([i({attribute:!1})],Y.prototype,`unavailable`,void 0),s([l()],Y.prototype,`mapWebpPath`,void 0),s([l()],Y.prototype,`mapName`,void 0),s([l()],Y.prototype,`isLoading`,void 0),s([l()],Y.prototype,`hasNations`,void 0),s([l()],Y.prototype,`stats`,void 0),Y=s([e(`map-display`)],Y);var X=d(`images/RandomMap.webp`),Z=r.filter(e=>e.categories.includes(`featured`)).sort((e,t)=>(e.featuredRank??2**53-1)-(t.featuredRank??2**53-1));function Q(e){return r.filter(t=>t.categories.includes(e))}var $=class extends p{constructor(...e){super(...e),this.selectedMap=t.World,this.useRandomMap=!1,this.showMedals=!1,this.randomMapDivider=!1,this.searchQuery=``,this.mapWins=new Map,this.hideRandom=!1,this.activeTab=`featured`,this.expandedCategories=new Set,this.favorites=H(),this.handleSelectRandomMap=()=>{this.onSelectRandom?.()}}createRenderRoot(){return this}willUpdate(e){e.has(`selectedMap`)&&this.selectedMap===`Custom`&&this.customTab!==void 0&&(this.activeTab=`custom`)}showCustomTab(){this.customTab!==void 0&&(this.activeTab=`custom`)}handleToggleFavorite(e){this.favorites=U(e)}handleMapSelection(e){this.onSelectMap?.(e)}toggleCategory(e){let t=new Set(this.expandedCategories);t.has(e)?t.delete(e):t.add(e),this.expandedCategories=t}get allCategories(){return n.filter(e=>e!==`featured`)}toggleExpandAll(){this.expandedCategories=this.expandedCategories.size>0?new Set:new Set(this.allCategories)}preventImageDrag(e){e.preventDefault()}get filteredMaps(){if(!this.searchQuery.trim())return[];let e=this.searchQuery.trim().toLowerCase();return r.filter(t=>{let n=c(t.translationKey).toLowerCase(),r=t.id.toLowerCase();return n.includes(e)||r.includes(e)})}getWins(e){return this.mapWins?.get(e)??new Set}renderMapCard(e){return u`
      <div
        @click=${()=>this.handleMapSelection(e.type)}
        class="cursor-pointer"
      >
        <map-display
          .mapKey=${e.id}
          .selected=${!this.useRandomMap&&this.selectedMap===e.type}
          .showMedals=${this.showMedals}
          .wins=${this.getWins(e.type)}
          .favorite=${this.favorites.includes(e.type)}
          .onToggleFavorite=${()=>this.handleToggleFavorite(e.type)}
          .translation=${c(e.translationKey)}
          .unavailable=${this.unavailable}
        ></map-display>
      </div>
    `}renderMapGrid(e){return u`<div
      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
    >
      ${_(e,e=>e.id,e=>this.renderMapCard(e))}
    </div>`}renderSectionHeading(e){return u`<h4
      class="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 pl-2"
    >
      ${e}
    </h4>`}renderCategoryBar(e,t){let n=this.expandedCategories.has(e);return u`<div class="w-full">
      <button
        type="button"
        aria-expanded=${n}
        @click=${()=>this.toggleCategory(e)}
        class="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all duration-200 active:scale-[0.99] ${n?`bg-malibu-blue/20 border-malibu-blue/50`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`}"
      >
        <span
          class="flex items-center gap-3 text-sm font-bold text-white uppercase tracking-wider"
        >
          <svg
            class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${n?`rotate-90`:``}"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M4 2l5 4-5 4z" />
          </svg>
          ${c(`map_categories.${e}`)}
        </span>
        <span class="text-xs font-bold text-white/40">${t.length}</span>
      </button>
      ${n?u`<div class="mt-4">${this.renderMapGrid(t)}</div>`:null}
    </div>`}renderFeaturedTab(){let e=Z,t=a.find(e=>e.type===this.selectedMap);return!this.useRandomMap&&t!==void 0&&!Z.includes(t)&&(e=[t,...Z]),u`<div class="w-full">
      ${this.renderSectionHeading(c(`map_categories.featured`))}
      ${this.renderMapGrid(e)}
    </div>`}renderAllTab(){return u`<div class="space-y-3">
      ${this.allCategories.map(e=>this.renderCategoryBar(e,Q(e)))}
    </div>`}renderExpandToggle(){let e=this.expandedCategories.size>0;return u`<div
      class="shrink-0 rounded-xl border border-white/10 bg-black/20 p-1"
    >
      <button
        type="button"
        aria-expanded=${e}
        title=${c(e?`common.collapse_all`:`common.expand_all`)}
        @click=${()=>this.toggleExpandAll()}
        class="h-full flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white/60 hover:text-white transition-all active:scale-95"
      >
        <svg
          class="w-3 h-3 shrink-0 transition-transform duration-200 ${e?`rotate-180`:``}"
          viewBox="0 0 12 12"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M2 4l4 5 4-5z" />
        </svg>
        <span class="hidden sm:inline">
          ${c(e?`common.collapse_all`:`common.expand_all`)}
        </span>
      </button>
    </div>`}renderFavoritesTab(){if(this.favorites.length===0)return u`<div
        class="w-full flex flex-col items-center justify-center gap-3 py-12 px-4 text-center rounded-xl border border-dashed border-white/10 bg-black/20"
      >
        <div class="text-white/30">${W(!1,`w-8 h-8`)}</div>
        <p class="text-sm text-white/50 leading-relaxed max-w-xs">
          ${c(`map_component.favorites_empty`)}
        </p>
      </div>`;let e=this.favorites.map(e=>a.find(t=>t.type===e)).filter(e=>e!==void 0);return u`<div class="w-full">
      ${this.renderSectionHeading(c(`map_categories.favorites`))}
      ${this.renderMapGrid(e)}
    </div>`}renderAtlasTab(){return u`<atlas-map
      class="block"
      .selectedMap=${this.selectedMap}
      .useRandomMap=${this.useRandomMap}
      .onSelectMap=${e=>this.handleMapSelection(e)}
    ></atlas-map>`}renderActiveTab(){switch(this.activeTab){case`all`:return this.renderAllTab();case`atlas`:return this.renderAtlasTab();case`favorites`:return this.renderFavoritesTab();case`custom`:return this.customTab===void 0?this.renderFeaturedTab():this.customTab;default:return this.renderFeaturedTab()}}renderSearchResults(){let e=this.filteredMaps;return e.length===0?u`<div
        class="w-full flex flex-col items-center justify-center gap-3 py-12 px-4 text-center rounded-xl border border-dashed border-white/10 bg-black/20"
      >
        <svg
          class="w-8 h-8 text-white/30"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
            clip-rule="evenodd"
          />
        </svg>
        <p class="text-sm text-white/50 leading-relaxed max-w-xs">
          ${c(`map_component.no_results`)}
        </p>
      </div>`:u`<div class="w-full">
      ${this.renderSectionHeading(`${c(`map_component.search_results`)} (${e.length})`)}
      ${this.renderMapGrid(e)}
    </div>`}renderTabButton(e,t){let n=this.activeTab===e;return u`<button
      type="button"
      role="tab"
      aria-selected=${n}
      class="min-w-0 truncate px-1 sm:px-3 py-2 rounded-lg text-xs font-bold uppercase sm:tracking-wider transition-all active:scale-95 ${n?`bg-malibu-blue/20 text-white shadow-[var(--shadow-malibu-blue-soft)]`:`text-white/60 hover:text-white`}"
      @click=${()=>this.activeTab=e}
    >
      ${t}
    </button>`}renderRandom(){return u`
      <div
        class="w-full ${this.randomMapDivider?`pt-4 border-t border-white/5`:``}"
      >
        ${this.renderSectionHeading(c(`map_categories.special`))}
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <button
            type="button"
            class="w-full h-full p-3 flex flex-col items-center justify-between rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 gap-3 group ${this.useRandomMap?`bg-malibu-blue/20 border-malibu-blue/50 shadow-[var(--shadow-malibu-blue-strong)]`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1`}"
            @click=${this.handleSelectRandomMap}
          >
            <div
              class="w-full aspect-[2/1] relative overflow-hidden rounded-lg bg-black/20"
            >
              <img
                src=${X}
                alt=${c(`map.random`)}
                draggable="false"
                @dragstart=${this.preventImageDrag}
                class="w-full h-full object-cover ${this.useRandomMap?`opacity-100`:`opacity-80`} group-hover:opacity-100 transition-opacity duration-200"
              />
            </div>
            <div
              class="text-xs font-bold text-white uppercase tracking-wider text-center leading-tight break-words hyphens-auto"
            >
              ${c(`map.random`)}
            </div>
          </button>
        </div>
      </div>
    `}render(){let e=this.searchQuery.trim().length>0;return u`
      <div class="space-y-8">
        <div class="w-full flex items-center gap-2">
          ${e?null:u`<div
                    role="tablist"
                    aria-label="${c(`map.map`)}"
                    class="flex-1 grid ${this.customTab===void 0?`grid-cols-4`:`grid-cols-5`} gap-1 sm:gap-2 rounded-xl border border-white/10 bg-black/20 p-1"
                  >
                    ${this.renderTabButton(`featured`,c(`map.featured`))}
                    ${this.renderTabButton(`all`,c(`map.all`))}
                    ${this.renderTabButton(`atlas`,c(`map.atlas`))}
                    ${this.renderTabButton(`favorites`,c(`map.favorites`))}
                    ${this.customTab===void 0?null:this.renderTabButton(`custom`,c(`custom_maps.tab`))}
                  </div>
                  ${this.activeTab===`all`?this.renderExpandToggle():null}`}
        </div>
        ${e?this.renderSearchResults():this.renderActiveTab()}
        ${this.hideRandom?null:this.renderRandom()}
      </div>
    `}};s([i({type:String})],$.prototype,`selectedMap`,void 0),s([i({type:Boolean})],$.prototype,`useRandomMap`,void 0),s([i({type:Boolean})],$.prototype,`showMedals`,void 0),s([i({type:Boolean})],$.prototype,`randomMapDivider`,void 0),s([i({type:String})],$.prototype,`searchQuery`,void 0),s([i({attribute:!1})],$.prototype,`mapWins`,void 0),s([i({attribute:!1})],$.prototype,`onSelectMap`,void 0),s([i({attribute:!1})],$.prototype,`onSelectRandom`,void 0),s([i({attribute:!1})],$.prototype,`customTab`,void 0),s([i({type:Boolean})],$.prototype,`hideRandom`,void 0),s([i({attribute:!1})],$.prototype,`unavailable`,void 0),s([l()],$.prototype,`activeTab`,void 0),s([l()],$.prototype,`expandedCategories`,void 0),s([l()],$.prototype,`favorites`,void 0),$=s([e(`map-picker`)],$);export{J as n,K as t};