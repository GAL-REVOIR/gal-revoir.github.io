import{$s as e,Qs as t,Ys as n,Zl as r,ac as i,ec as a,nc as o}from"./index-TpVpnCcU.js";function s(e){let t=e=>Math.round(e/5)*5,n=Math.max(t(e/1e6*50),5);return[n,t(n*.75),t(n*.5)]}function c(e){let{width:t,height:n,num_land_tiles:r}=e.map;return{width:t,height:n,landPercent:Math.round(r/(t*n)*100),nations:e.nations.length,players:s(r)[0]}}function l(e){return e?.author!==void 0||e?.descriptionKey!==void 0}function u(e,t){return i`${e.descriptionKey===void 0?o:i`<div>${r(e.descriptionKey)}</div>`}
  ${t===void 0?o:i`<div
          data-map-stats
          class="grid grid-cols-[repeat(auto-fit,minmax(5.5rem,1fr))] gap-x-4 whitespace-nowrap text-[11px] text-white/60"
        >
          <span>${t.width}×${t.height}</span>
          <span>
            ${r(`map_component.stat_nations`,{count:t.nations})}
          </span>
          <span>
            ${r(`map_component.stat_land`,{percent:t.landPercent})}
          </span>
          <span>
            ${r(`map_component.stat_players`,{count:t.players})}
          </span>
        </div>`}
  ${e.author===void 0?o:i`<div class="text-[11px] text-white/60">
          ${r(`map_component.by_author`,{author:e.author})}
        </div>`}`}var d=class extends a{constructor(...e){super(...e),this.isHovered=!1,this.isFocused=!1,this.onPointerEnter=()=>{this.isHovered=!0,this.clampTooltip()},this.onPointerLeave=()=>{this.isHovered=!1,this.isFocused||this.resetTooltip()},this.onFocusIn=()=>{this.isFocused=!0,this.clampTooltip()},this.onFocusOut=()=>{this.isFocused=!1,this.isHovered||this.resetTooltip()},this.clampTooltip=()=>{let e=this.querySelector(`[role="tooltip"]`);if(!e)return;e.style.transform=``;let t=e.getBoundingClientRect();if(t.width===0)return;let n=this.parentElement,r=8,i=window.innerWidth-8;for(;n&&n!==document.body;){let e=window.getComputedStyle(n);if(e.overflowX===`auto`||e.overflowX===`scroll`||e.overflowX===`hidden`||e.overflowY===`auto`||e.overflowY===`scroll`){let e=n.getBoundingClientRect();r=Math.max(r,e.left+8),i=Math.min(i,e.right-8);break}n=n.parentElement}let a=0;t.left<r?a=r-t.left:t.right>i&&(a=i-t.right),a!==0&&(e.style.transform=`translateX(${a}px)`)},this.resetTooltip=()=>{let e=this.querySelector(`[role="tooltip"]`);e&&(e.style.transform=``)}}createRenderRoot(){return this}render(){let e=this.map;return e===void 0||!l(e)&&!this.stats?o:i`<div
      class="group/map-details pointer-events-none absolute inset-x-3 top-3 z-10 flex p-1.5"
      @click=${e=>e.stopPropagation()}
      @keydown=${e=>e.stopPropagation()}
      @pointerenter=${this.onPointerEnter}
      @pointerleave=${this.onPointerLeave}
      @focusin=${this.onFocusIn}
      @focusout=${this.onFocusOut}
    >
      <button
        type="button"
        aria-label=${r(`map_component.info`)}
        class="pointer-events-auto flex h-7 w-7 cursor-help items-center justify-center rounded-full bg-black/40 text-xs font-black text-white backdrop-blur-sm opacity-0 transition-opacity duration-200 hover:bg-black/70 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 group-hover:opacity-100 pointer-coarse:opacity-100"
      >
        ?
      </button>
      <div
        role="tooltip"
        class="pointer-events-none absolute left-1/2 top-10 hidden w-72 sm:w-80 max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col gap-1 whitespace-normal rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-left text-xs normal-case tracking-normal text-white/90 shadow-xl group-hover/map-details:flex group-focus-within/map-details:flex"
      >
        ${u(e,this.stats)}
      </div>
    </div>`}};n([t({attribute:!1})],d.prototype,`map`,void 0),n([t({attribute:!1})],d.prototype,`stats`,void 0),d=n([e(`map-details`)],d);export{c as n,u as r,l as t};