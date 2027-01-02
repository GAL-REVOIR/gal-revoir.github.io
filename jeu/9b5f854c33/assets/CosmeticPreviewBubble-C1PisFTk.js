import{$s as e,Do as t,Qs as n,Ya as r,Ys as i,Zl as a,ac as o,bo as s,ec as c,jo as l,nc as u}from"./index-TpVpnCcU.js";var d={common:`text-white/60`,uncommon:`text-green-400`,rare:`text-blue-400`,epic:`text-purple-300`,legendary:`text-orange-400`},f=class extends c{constructor(...e){super(...e),this.showAdFree=!1,this.perks=[],this.items=[]}createRenderRoot(){return this}render(){if(!this.artist&&!this.rarity&&!this.colorPalette&&!this.showAdFree&&this.usdValue===void 0&&this.perks.length===0&&this.items.length===0)return u;let e=s(this.aiDisclosed,this.artist),t=d[this.rarity??``]??`text-white/70`;return o`<div
      data-cosmetic-info
      class="group/cosmetic-info pointer-events-none absolute inset-x-2 top-2 z-10 flex justify-start"
      @click=${e=>e.stopPropagation()}
    >
      <button
        type="button"
        aria-label="Show cosmetic details"
        class="pointer-events-auto flex h-7 w-7 cursor-help items-center justify-center rounded-full bg-black/55 text-xs font-black text-white/80 ring-1 ring-white/20 transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        ?
      </button>
      <div
        role="tooltip"
        class="pointer-events-none absolute left-0 top-9 hidden w-max max-w-full flex-col gap-0.5 whitespace-normal rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-left text-xs text-white shadow-xl group-hover/cosmetic-info:flex group-focus-within/cosmetic-info:flex"
      >
        ${this.rarity?o`<div
                class="font-bold uppercase tracking-wider ${t}"
              >
                ${a(`cosmetics.${this.rarity}`)}
              </div>`:u}
        ${this.showAdFree?o`<div class="font-bold text-green-400">
                ${a(`cosmetics.adfree`)}
              </div>`:u}
        ${this.usdValue===void 0?u:o`<div>
                ${a(`cosmetics.usd_value`,{usd:`$${this.usdValue.toFixed(2)}`})}
              </div>`}
        ${this.perks.map(e=>o`<div class="max-w-56">
              <span class="font-bold text-purple-300">${e.label}:</span>
              <span class="text-white/80">${e.info}</span>
            </div>`)}
        ${this.items.length>0?o`<div data-cosmetic-info-items class="max-w-56">
                <span class="font-bold text-purple-300"
                  >${a(`cosmetics.pack_includes`)}</span
                >
                <span class="text-white/80">${this.items.join(`, `)}</span>
              </div>`:u}
        ${this.colorPalette?o`<div>
                ${a(`cosmetics.color_label`)}
                ${r(`territory_patterns.color_palette`,this.colorPalette)}
              </div>`:u}
        ${this.artist?o`<div>
                ${a(`cosmetics.artist_label`)} ${this.artist}
              </div>`:u}
        ${e?o`<div class="text-white/70">
                ${a(e)}
              </div>`:u}
      </div>
    </div>`}};i([n({type:String})],f.prototype,`artist`,void 0),i([n({type:Boolean})],f.prototype,`aiDisclosed`,void 0),i([n({type:String})],f.prototype,`rarity`,void 0),i([n({type:String})],f.prototype,`colorPalette`,void 0),i([n({type:Boolean})],f.prototype,`showAdFree`,void 0),i([n({type:Number})],f.prototype,`usdValue`,void 0),i([n({type:Array})],f.prototype,`perks`,void 0),i([n({type:Array})],f.prototype,`items`,void 0),f=i([e(`cosmetic-info`)],f);function p(e){return t(e)?o`<span
    data-cosmetic-steam-exclusive
    class="pointer-events-none absolute right-0 top-0 z-[5] h-20 w-20 overflow-hidden rounded-tr-lg @min-[140px]:h-28 @min-[140px]:w-28"
  >
    <span
      class="absolute -right-[21px] top-[27px] w-[110px] rotate-45 truncate bg-aquarius px-[10px] py-px text-center text-[9px] font-black uppercase leading-[12px] tracking-normal text-deep-navy shadow-[0_2px_6px_rgba(0,0,0,0.5)] @min-[140px]:-right-[26px] @min-[140px]:top-[35px] @min-[140px]:w-[140px] @min-[140px]:px-[18px] @min-[140px]:text-[11px] @min-[140px]:leading-4"
      >${a(`cosmetics.steam_exclusive`)}</span
    >
  </span>`:u}function m(e){if(!e||e.cosmetic===null)return!1;let t=e.type;return t!==`flag`&&t!==`crown`&&t!==`subscription`&&t!==`pack`&&t!==`cosmeticPack`&&!l(t)}var h=class extends c{createRenderRoot(){return this}isPreviewable(){return m(this.resolved)}onBubbleClick(e){e.stopPropagation(),e.preventDefault(),this.dispatchEvent(new CustomEvent(`open-cosmetic-preview`,{bubbles:!0,composed:!0,detail:this.resolved}))}render(){return this.isPreviewable()?o`<div
      data-cosmetic-preview-bubble
      class="group/preview-bubble absolute right-2 bottom-2 z-10"
      @click=${this.onBubbleClick}
    >
      <button
        type="button"
        aria-label=${a(`store.preview_cosmetic`)}
        title=${a(`store.preview_cosmetic`)}
        class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/60 text-cyan-300 ring-1 ring-cyan-400/40 shadow-md shadow-black/60 transition-all duration-150 hover:scale-110 hover:bg-cyan-950/80 hover:text-cyan-200 hover:ring-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <svg
          class="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
      </button>
    </div>`:u}};i([n({attribute:!1})],h.prototype,`resolved`,void 0),h=i([e(`cosmetic-preview-bubble`)],h);export{p as n,m as t};