import{n as e}from"./rolldown-runtime-BpQH8Ho1.js";import{$i as t,Ao as n,Ba as r,Ha as i,Ji as a,Nr as o,Qi as s,Ri as c,Ur as l,Yo as u,Zi as d,ia as f,ta as p,ti as m}from"./index-CZPlNBPI.js";import{a as h,c as g,i as _}from"./CosmeticPreview-i-TG4X7d.js";import"./PurchaseButton-CqonhPbX.js";function v(e){return e.colorPalette?`pattern:${e.name}:${e.colorPalette.name}`:`pattern:${e.name}`}function y(e,t){let n=new Map(t.map(e=>[e.key,e])),r=new Map(t.filter(e=>e.type===`effect`).map(e=>[`${e.effectType}:${e.cosmetic?.name}`,e])),i=[],a=(e,t,r,a,o)=>{let s=n.get(t)??null;i.push({type:e,key:t,name:r,resolved:s,pattern:a,imageUrl:o,relationship:s?.relationship??`unknown`})};e.pattern&&a(`pattern`,v(e.pattern),e.pattern.name,e.pattern,null),e.skin&&a(`skin`,`skin:${e.skin.name}`,e.skin.name,null,e.skin.url),e.crown&&a(`crown`,`crown:${e.crown.name}`,e.crown.name,null,e.crown.url);for(let t of Object.values(e.effects??{}))a(`effect`,(r.get(`${t.effectType}:${t.name}`)??null)?.key??`effect:${t.effectType}:${t.name}`,t.name,null,null);return i}function b(e){return e.relationship===`purchasable`?e.type===`effect`?`#modal=store&tab=effects&from=equipped`:`#modal=store&tab=cosmetics&item=${encodeURIComponent(e.key)}&from=equipped`:null}function x(e,t){return e===t?!0:!e.startsWith(`pattern:`)||!t.startsWith(`pattern:`)?!1:e.split(`:`)[1]===t.split(`:`)[1]}var S,C=`cosmetic-card-styles`;if(!document.getElementById(C)){let e=document.createElement(`style`);e.id=C,e.textContent=`
    @keyframes cosmetic-card-legendary-pulse {
      0%, 100% { box-shadow: 0 0 15px rgba(251,146,60,0.8), 0 0 30px rgba(251,146,60,0.4); }
      50% { box-shadow: 0 0 25px rgba(251,146,60,0.9), 0 0 45px rgba(251,146,60,0.5); }
    }
    @keyframes cosmetic-card-shimmer {
      0% { left: -60%; }
      100% { left: 160%; }
    }
    @keyframes cosmetic-card-border-sweep {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes cosmetic-card-sparkle-0 {
      0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
      40%, 60% { opacity: 1; transform: scale(1.2) rotate(20deg); }
    }
    @keyframes cosmetic-card-sparkle-1 {
      0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
      30%, 55% { opacity: 1; transform: scale(1.1) rotate(-15deg); }
    }
    @keyframes cosmetic-card-sparkle-2 {
      0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
      45%, 65% { opacity: 1; transform: scale(1.3) rotate(10deg); }
    }
    @keyframes cosmetic-card-sparkle-3 {
      0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
      35%, 58% { opacity: 1; transform: scale(1) rotate(-20deg); }
    }

    [data-cosmetic-shell][data-cosmetic-rarity="common"] {
      background: linear-gradient(to top, rgba(80,80,80,0.55) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(255,255,255,0.15);
    }
    [data-cosmetic-shell][data-cosmetic-rarity="uncommon"] {
      background: linear-gradient(to top, rgba(30,100,30,0.65) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(74,222,128,0.45);
    }
    [data-cosmetic-shell][data-cosmetic-rarity="rare"] {
      background: linear-gradient(to top, rgba(20,60,160,0.7) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(96,165,250,0.5);
    }
    [data-cosmetic-shell][data-cosmetic-rarity="epic"] {
      background: linear-gradient(to top, rgba(90,20,160,0.75) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(192,132,252,0.6);
    }
    [data-cosmetic-shell][data-cosmetic-rarity="legendary"] {
      background: linear-gradient(to top, rgba(180,80,0,0.75) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(251,146,60,0.65);
    }

    cosmetic-card:hover { position: relative; z-index: 10; }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="common"] {
      transform: translateY(-4px);
      box-shadow: 0 0 10px rgba(255,255,255,0.5);
    }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="uncommon"] {
      transform: translateY(-4px);
      box-shadow: 0 0 12px rgba(74,222,128,0.6);
    }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="rare"] {
      transform: translateY(-4px);
      box-shadow: 0 0 14px rgba(96,165,250,0.7);
    }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="epic"] {
      transform: translateY(-4px);
      box-shadow: 0 0 14px rgba(192,132,252,0.85);
    }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="legendary"] {
      transform: translateY(-6px) scale(1.12);
      animation: cosmetic-card-legendary-pulse 1.4s ease-in-out infinite;
    }

    [data-cosmetic-main], [data-cosmetic-action] {
      position: relative;
      z-index: 3;
    }
    [data-cosmetic-shimmer] {
      pointer-events: none;
      position: absolute;
      inset: 0;
      z-index: 2;
      overflow: hidden;
      border-radius: 0.75rem;
      opacity: 0;
    }
    [data-cosmetic-shimmer]::after {
      content: "";
      pointer-events: none;
      position: absolute;
      top: 0;
      left: -60%;
      width: 40%;
      height: 100%;
      background: linear-gradient(90deg, transparent 0%, rgba(192,132,252,0.45) 50%, transparent 100%);
      transform: skewX(-15deg);
    }
    [data-cosmetic-rarity="legendary"] [data-cosmetic-shimmer]::after {
      background: linear-gradient(90deg, transparent 0%, rgba(255,200,80,0.5) 50%, transparent 100%);
    }
    cosmetic-card:hover [data-cosmetic-shimmer] { opacity: 1; }
    cosmetic-card:hover [data-cosmetic-shimmer]::after {
      animation: cosmetic-card-shimmer 0.8s ease-in-out;
    }

    /* A gold conic gradient spinning about the card's centre, clipped to the
       card's rounded box. z-index:-1 puts it above the shell's own background
       but below the card content, so it reads as a full-card overlay sweeping
       around behind the preview and name. */
    [data-cosmetic-border-sweep] {
      pointer-events: none;
      position: absolute;
      inset: -2px;
      z-index: -1;
      display: block;
      border-radius: 0.85rem;
      overflow: hidden;
      opacity: 0;
    }
    [data-cosmetic-border-sweep]::after {
      content: "";
      position: absolute;
      inset: -100%;
      transform-origin: center;
      will-change: transform;
      background: conic-gradient(
        from 0deg,
        transparent 0deg,
        rgba(255,200,80,0) 60deg,
        rgba(255,200,80,0.9) 120deg,
        rgba(255,200,80,1) 180deg,
        rgba(255,200,80,0.9) 240deg,
        rgba(255,200,80,0) 300deg,
        transparent 360deg
      );
    }
    cosmetic-card:hover [data-cosmetic-border-sweep] {
      opacity: 1;
    }
    cosmetic-card:hover [data-cosmetic-border-sweep]::after {
      animation: cosmetic-card-border-sweep 8s linear infinite;
    }

    [data-cosmetic-sparkle] {
      pointer-events: none;
      position: absolute;
      z-index: 11;
      display: block;
      color: rgba(255,220,100,0.9);
      font-size: 10px;
      line-height: 1;
      opacity: 0;
      text-shadow: 0 0 6px rgba(255,200,60,1);
    }
    cosmetic-card:hover [data-cosmetic-sparkle="0"] { animation: cosmetic-card-sparkle-0 1.6s ease-in-out infinite; }
    cosmetic-card:hover [data-cosmetic-sparkle="1"] { animation: cosmetic-card-sparkle-1 1.9s ease-in-out infinite 0.3s; }
    cosmetic-card:hover [data-cosmetic-sparkle="2"] { animation: cosmetic-card-sparkle-2 1.7s ease-in-out infinite 0.7s; }
    cosmetic-card:hover [data-cosmetic-sparkle="3"] { animation: cosmetic-card-sparkle-3 2s ease-in-out infinite 0.1s; }

    /* No prefers-reduced-motion opt-out: these animations are the legendary
       treatment, and suppressing them left the card with a frozen gold wash
       and invisible (opacity: 0) sparkles rather than a calmer effect. */

    /* A flash sale's item: the theme's accent (blue; orange under the
       Halloween theme, which overrides --color-aquarius), pulsing all the
       time (not only on hover), with a light running round the edge. Listed
       after the rarity rules so it wins over a legendary card's hover pulse. */
    @keyframes cosmetic-card-flash-pulse {
      0%, 100% { box-shadow: 0 0 0 2px var(--color-aquarius), 0 0 8px color-mix(in srgb, var(--color-aquarius) 40%, transparent); }
      50% { box-shadow: 0 0 0 2px var(--color-aquarius), 0 0 30px color-mix(in srgb, var(--color-aquarius) 90%, transparent); }
    }
    @keyframes cosmetic-card-flash-spin {
      to { transform: translate(-50%, -50%) rotate(360deg); }
    }
    cosmetic-card [data-cosmetic-shell][data-cosmetic-flash],
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-flash] {
      border-color: var(--color-aquarius);
      animation: cosmetic-card-flash-pulse 1.8s ease-in-out infinite;
    }
    [data-cosmetic-flash-ring] {
      pointer-events: none;
      position: absolute;
      inset: -4px;
      z-index: 8;
      border-radius: 15px;
      padding: 3px;
      overflow: hidden;
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
    }
    [data-cosmetic-flash-ring]::after {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      width: 250%;
      aspect-ratio: 1;
      background: conic-gradient(from 0deg, transparent 0 55%, var(--color-aquarius) 72%, #fff 80%, var(--color-aquarius) 88%, transparent 100%);
      transform: translate(-50%, -50%);
      animation: cosmetic-card-flash-spin 2.6s linear infinite;
    }
    /* Unlike the legendary hover, a flash item glows all the time, so it
       calms to a steady outline rather than pulsing and spinning. */
    @media (prefers-reduced-motion: reduce) {
      cosmetic-card [data-cosmetic-shell][data-cosmetic-flash],
      cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-flash] {
        animation: none;
        box-shadow: 0 0 0 2px var(--color-aquarius), 0 0 14px color-mix(in srgb, var(--color-aquarius) 60%, transparent);
      }
      [data-cosmetic-flash-ring] { display: none; }
    }
  `,document.head.appendChild(e)}var w=class extends t{static{S=this}constructor(...e){super(...e),this.variants=[],this.activeVariantKey=null,this.state=`idle`,this.showSwatches=!0,this.interactive=!0,this.showNewBadge=!1,this.previewSize=`card`,this.actionContent=p,this.onHoverStart=()=>{h(this.activeResolved)===`legendary`&&(S.ensureBackdrop().style.background=`rgba(0,0,0,0.6)`)},this.onHoverEnd=()=>{S.backdrop!==null&&(S.backdrop.style.background=`rgba(0,0,0,0)`)}}get activeResolved(){return this.variants.find(e=>e.key===this.activeVariantKey)??this.resolved}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.addEventListener(`mouseenter`,this.onHoverStart),this.addEventListener(`mouseleave`,this.onHoverEnd)}disconnectedCallback(){this.removeEventListener(`mouseenter`,this.onHoverStart),this.removeEventListener(`mouseleave`,this.onHoverEnd),this.onHoverEnd(),super.disconnectedCallback()}static{this.backdrop=null}static ensureBackdrop(){return S.backdrop??=(()=>{let e=document.createElement(`div`);return e.dataset.cosmeticBackdrop=``,e.style.cssText=`
        pointer-events: none;
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0);
        z-index: 9;
        transition: background 0.3s ease;
      `,document.body.appendChild(e),e})(),S.backdrop}updated(){this.dataset.cosmeticState=this.state}rarityClass(e){switch(e){case`uncommon`:return`border-zinc-300/70`;case`rare`:return`border-violet-300/70`;case`epic`:return`border-fuchsia-300/70`;case`legendary`:return`border-amber-400/70`;default:return`border-white/20`}}rarityHoverClass(e){switch(e){case`uncommon`:return`hover:shadow-[0_14px_30px_rgba(74,222,128,0.22)]`;case`rare`:return`hover:shadow-[0_14px_30px_rgba(96,165,250,0.28)]`;case`epic`:return`hover:shadow-[0_14px_34px_rgba(232,121,249,0.32)]`;case`legendary`:return`hover:shadow-[0_16px_38px_rgba(251,191,36,0.38)]`;default:return`hover:shadow-[0_12px_26px_rgba(255,255,255,0.14)]`}}renderSwatches(){let e=this.variants.filter(e=>e.colorPalette!==null||e.type===`pattern`&&e.cosmetic!==null);if(!this.interactive||!this.showSwatches||e.length===0)return p;let t=this.activeResolved.key;return f`<div
      data-cosmetic-swatches
      class="flex flex-wrap items-center justify-center gap-1 w-full pt-2"
    >
      ${e.map(e=>{let n=e.colorPalette,i=n?.primaryColor??`#ffffff`,a=n?.secondaryColor??`#000000`,o=e.key===t,s=n?m(`territory_patterns.color_palette`,n.name):r(`territory_patterns.pattern.default`);return f`<button
          type="button"
          data-variant-key=${e.key}
          title=${s}
          aria-label=${s}
          aria-pressed=${o?`true`:`false`}
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full p-0 m-0 appearance-none cursor-pointer outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-1 transition-transform duration-150 hover:scale-110"
          @click=${t=>{t.stopPropagation(),this.onVariantActivate?.(e)}}
        >
          <span
            data-cosmetic-swatch-dot
            aria-hidden="true"
            class="h-5 w-5 rounded-full ${o?`scale-110 ring-2 ring-white`:``}"
            style="background-image: linear-gradient(135deg, ${i} 0 calc(50% - 0.5px), rgba(255,255,255,0.55) calc(50% - 0.5px) calc(50% + 0.5px), ${a} calc(50% + 0.5px) 100%);"
          ></span>
        </button>`})}
    </div>`}subscriptionPerks(){if(this.activeResolved.type!==`subscription`)return[];let e=this.activeResolved.cosmetic;if(e.requiresSteamLicence)return[];let t=[{label:r(`cosmetics.verified_name`),info:r(`cosmetics.verified_name_info`)}];return e.canCreatePublicLobbies&&t.push({label:r(`cosmetics.public_lobbies`),info:r(`cosmetics.public_lobbies_info`)}),t}renderSaleRibbon(e){if(e.relationship!==`purchasable`)return p;let t=o(e.cosmetic);if(t===null)return p;let n=this.showsNew(e)?`-right-[26px] top-2 sm:-right-[34px] sm:top-3`:`-right-[26px] top-3.5 sm:-right-[34px] sm:top-5`;return f`<span
      data-cosmetic-sale=${t.kind===`flash`?`flash`:`sale`}
      class="pointer-events-none absolute right-0 top-0 z-[5] h-16 w-16 overflow-hidden rounded-tr-lg sm:h-[88px] sm:w-[88px]"
    >
      <span
        class="absolute ${n} w-24 rotate-45 bg-aquarius py-0.5 text-center text-xs font-black tabular-nums text-deep-navy shadow-[0_2px_6px_rgba(0,0,0,0.5)] sm:w-[130px] sm:py-[3px] sm:text-[15px]"
        >${r(`store.sale_percent_off`,{percent:t.percentOff})}</span
      >
    </span>`}showsNew(e){return this.showNewBadge&&e.relationship===`purchasable`&&l(e.cosmetic)}renderNewBadge(e){if(!this.showsNew(e))return p;let t=`absolute rotate-45 border-y border-deep-navy/60 bg-cyber-yellow text-center font-black uppercase tracking-wide text-deep-navy shadow-[0_2px_6px_rgba(0,0,0,0.5)]`;return o(e.cosmetic)===null?f`<span
        data-cosmetic-new="outer"
        class="pointer-events-none absolute right-0 top-0 z-[5] h-16 w-16 overflow-hidden rounded-tr-lg sm:h-[88px] sm:w-[88px]"
      >
        <span
          class="${t} -right-[26px] top-3.5 w-24 py-0.5 text-xs sm:-right-[34px] sm:top-5 sm:w-[130px] sm:py-[3px] sm:text-[15px]"
          >${r(`store.new_badge`)}</span
        >
      </span>`:f`<span
      data-cosmetic-new="inner"
      class="pointer-events-none absolute right-0 top-0 z-[4] h-[88px] w-[88px] overflow-hidden rounded-tr-lg sm:h-[120px] sm:w-[120px]"
    >
      <span
        class="${t} -right-[21px] top-[19px] w-[120px] py-px text-[10px] sm:-right-[24px] sm:top-[30px] sm:w-[150px] sm:py-0.5 sm:text-xs"
        >${r(`store.new_badge`)}</span
      >
    </span>`}renderFlashTimer(e){let t=this.flashSale(e);return t===null?p:f`<div
      data-cosmetic-flash-timer
      class="pointer-events-none absolute inset-x-0 bottom-0 z-[3] rounded-b-lg bg-gradient-to-t from-deep-navy via-deep-navy/90 via-70% to-transparent pb-1.5 pt-6 text-center leading-none"
    >
      <div
        class="mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-aquarius [text-shadow:0_1px_2px_rgba(0,0,0,0.9)]"
      >
        ${r(`store.flash_ends_in`)}
      </div>
      <sale-countdown
        class="text-base font-black tabular-nums text-white"
        format="clock"
        .endsAt=${t.endsAt}
      ></sale-countdown>
    </div>`}flashSale(e){if(e.relationship!==`purchasable`)return null;let t=o(e.cosmetic);return t?.kind===`flash`?t:null}render(){let e=this.activeResolved,t=h(e),n=_(e),i=this.state===`focused`,a=this.state===`equipped`,o=this.flashSale(e)!==null,s=`${this.rarityClass(t)} ${a?`ring-2 ring-emerald-400/70 shadow-[0_0_24px_rgba(52,211,153,0.45)]`:``} ${this.rarityHoverClass(t)}`,c=e.cosmetic,l=c?.priceHard===void 0?void 0:c.priceHard/20,d=f`
      <div class="relative w-full flex-1 ${e.type===`subscription`?`h-auto`:`aspect-square`}">
        <div
          class="flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-white/5 p-2"
        >
          <cosmetic-preview
            .resolved=${e}
            size=${this.previewSize}
          ></cosmetic-preview>
        </div>
        ${this.renderSaleRibbon(e)} ${this.renderFlashTimer(e)}
        ${this.renderNewBadge(e)}
        ${a?f`<span
                data-cosmetic-equipped="true"
                class="absolute bottom-1 left-1 z-[4] rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white shadow-lg shadow-emerald-950/60 ring-1 ring-emerald-200/70"
                >✓ ${r(`inventory.equipped`)}</span
              >`:p}
      </div>
    `,m=f`<span
      data-cosmetic-name
      class="w-full capitalize  whitespace-normal break-words px-3 pt-3 text-center text-sm font-bold leading-tight text-white ${this.interactive?`cursor-pointer`:``}"
      @click=${()=>this.interactive&&this.onActivate?.(e)}
      >${n}</span
    >`;return f`<div
      data-cosmetic-shell
      data-cosmetic-state=${this.state}
      data-cosmetic-rarity=${t}
      ?data-cosmetic-flash=${o}
      class="relative flex h-full flex-col items-center overflow-visible rounded-xl border transition-all duration-200 ease-out hover:-translate-y-1 ${s}"
    >
      ${o?f`<span data-cosmetic-flash-ring aria-hidden="true"></span>`:p}
      ${t===`epic`||t===`legendary`?f`<span data-cosmetic-shimmer aria-hidden="true"></span>`:p}
      ${t===`legendary`?f`<span data-cosmetic-border-sweep aria-hidden="true"></span>
              <span
                data-cosmetic-sparkle="0"
                aria-hidden="true"
                style="top: 4px; left: 4px"
                >✦</span
              >
              <span
                data-cosmetic-sparkle="1"
                aria-hidden="true"
                style="top: 4px; right: 4px"
                >✦</span
              >
              <span
                data-cosmetic-sparkle="2"
                aria-hidden="true"
                style="bottom: 4px; left: 4px"
                >✦</span
              >
              <span
                data-cosmetic-sparkle="3"
                aria-hidden="true"
                style="bottom: 4px; right: 4px"
                >✦</span
              >`:p}
      ${m}
      <!-- The info bubble anchors to this wrapper, not the whole card, so it
           lands on the artwork's corner instead of over the name — and stays
           outside the card's own button, which may not nest a control.
           flex-1 down this chain hands any row-stretch slack (a taller
           sibling card, e.g. the custom-amount slider) to the artwork box,
           instead of pooling it as a void between artwork and buttons. -->
      <div class="relative w-full flex-1 flex flex-col">
        ${this.interactive?f`<button
                type="button"
                data-cosmetic-main
                aria-label=${n}
                aria-pressed=${a?`true`:p}
                aria-current=${i?`true`:p}
                class="group relative flex flex-1 flex-col items-center gap-2 w-full rounded-xl px-3 pb-3 pt-2 cursor-pointer outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-1"
                @click=${()=>this.onActivate?.(e)}
              >
                ${d}
              </button>`:f`<div
                data-cosmetic-main
                class="group relative flex flex-1 w-full flex-col items-center gap-2 rounded-xl px-3 pb-3 pt-2"
              >
                ${d}
              </div>`}
        ${this.interactive&&e.cosmetic!==null?f`<cosmetic-info
                  .artist=${c?.artist}
                  .aiDisclosed=${c?.aiDisclosed}
                  .rarity=${t}
                  .colorPalette=${e.colorPalette?.name}
                  .showAdFree=${e.relationship===`purchasable`&&!u()}
                  .usdValue=${l}
                  .perks=${this.subscriptionPerks()}
                  .items=${(e.packItems??[]).map(g)}
                ></cosmetic-info>
                <cosmetic-preview-bubble
                  .resolved=${e}
                ></cosmetic-preview-bubble>`:p}
      </div>
      ${this.renderSwatches()}
      ${this.actionContent===p?p:f`<div
              data-cosmetic-action
              class="mt-auto w-full px-3 pb-3 pt-2"
            >
              ${this.actionContent}
            </div>`}
    </div>`}};a([d({attribute:!1})],w.prototype,`resolved`,void 0),a([d({attribute:!1})],w.prototype,`variants`,void 0),a([d({type:String})],w.prototype,`activeVariantKey`,void 0),a([d({type:String})],w.prototype,`state`,void 0),a([d({type:Boolean})],w.prototype,`showSwatches`,void 0),a([d({type:Boolean})],w.prototype,`interactive`,void 0),a([d({type:Boolean})],w.prototype,`showNewBadge`,void 0),a([d({type:String})],w.prototype,`previewSize`,void 0),a([d({attribute:!1})],w.prototype,`onActivate`,void 0),a([d({attribute:!1})],w.prototype,`onVariantActivate`,void 0),a([d({attribute:!1})],w.prototype,`actionContent`,void 0),w=S=a([s(`cosmetic-card`)],w);var T=e({CUSTOM_AMOUNT_ITEM_KEY:()=>M,StoreTracker:()=>L,sendStoreEvents:()=>I,storeItemKey:()=>j,storeOpenSource:()=>P,storePlatform:()=>F}),E=1e3,D=.5,O=3e4,k=50,A=120;function j(e){if(!e.startsWith(`pattern:`))return e;let[,t]=e.split(`:`);return`pattern:${t}`}var M=`pack:custom_amount`,N=new Set([`nav`,`news_banner`,`insufficient_currency`,`purchase_nudge`,`resume_purchase`,`inventory`,`equipped`,`subscription`,`username`,`host_lobby`,`matchmaking`,`clan`,`affiliate_link`,`link`,`other`]);function P(e){return e===void 0?`nav`:typeof e.from==`string`?N.has(e.from)?e.from:`other`:typeof e.affiliateCode==`string`?`affiliate_link`:`link`}function F(){return u()?`steam`:i.isOnCrazyGames()?`crazygames`:`web`}function I(e){try{let t=c();fetch(`${n()}/store/events`,{method:`POST`,keepalive:!0,headers:{"Content-Type":`application/json`,...t===``?{}:{Authorization:t}},body:JSON.stringify(e)}).catch(()=>{})}catch{}}var L=class{constructor(e={}){this.observer=null,this.watched=new Map,this.queue=[],this.opens=[],this.seenImpressions=new Set,this.seenClicks=new Set,this.onPageHide=()=>this.flush(),this.onVisibility=()=>{if(document.visibilityState===`hidden`){for(let e of this.watched.values())this.stopTimer(e);this.flush();return}for(let e of this.watched.values())e.visible&&this.startTimer(e)},this.send=e.send??I,this.interval=setInterval(()=>this.flush(),O),window.addEventListener(`pagehide`,this.onPageHide),document.addEventListener(`visibilitychange`,this.onVisibility)}beginPageView(){this.seenImpressions.clear(),this.seenClicks.clear();for(let[e,t]of this.watched)this.stopTimer(t),t.visible=!1,this.observer?.unobserve(e),this.observer?.observe(e)}observe(e,t,n){let r=j(t),i=this.watched.get(e);i!==void 0&&i.item===r&&JSON.stringify(i.placement)===JSON.stringify(n)||(this.observer??=new IntersectionObserver(e=>this.onEntries(e),{threshold:D}),i!==void 0&&(this.stopTimer(i),this.observer.unobserve(e)),this.watched.set(e,{item:r,placement:n,timer:null,visible:!1}),this.observer.observe(e))}releaseDetached(){for(let[e,t]of this.watched)e.isConnected||(t.timer!==null&&clearTimeout(t.timer),this.observer?.unobserve(e),this.watched.delete(e))}onEntries(e){for(let t of e){let e=this.watched.get(t.target);e!==void 0&&(this.stopTimer(e),e.visible=t.isIntersecting&&t.intersectionRatio>=D,e.visible&&document.visibilityState!==`hidden`&&this.startTimer(e))}}startTimer(e){this.stopTimer(e),e.timer=setTimeout(()=>{e.timer=null,!this.seenImpressions.has(e.item)&&(this.seenImpressions.add(e.item),this.enqueue({type:`impression`,item:e.item,placement:e.placement}))},E)}stopTimer(e){e.timer!==null&&(clearTimeout(e.timer),e.timer=null)}click(e,t){let n=j(e);this.seenClicks.has(n)||(this.seenClicks.add(n),this.enqueue({type:`click`,item:n,placement:t}))}open(e){this.opens.push({type:`open`,source:e})}enqueue(e){e.item.length>A||this.queue.push(e)}flush(){if(this.queue.length===0&&this.opens.length===0)return;let e=F(),t=this.opens;this.opens=[];for(let n=0;n<t.length;n+=k)this.send({platform:e,events:t.slice(n,n+k)});let n=this.queue;this.queue=[];for(let t=0;t<n.length;t+=k)this.send({platform:e,events:n.slice(t,t+k)})}dispose(){this.flush(),clearInterval(this.interval),window.removeEventListener(`pagehide`,this.onPageHide),document.removeEventListener(`visibilitychange`,this.onVisibility);for(let e of this.watched.values())e.timer!==null&&clearTimeout(e.timer);this.watched.clear(),this.observer?.disconnect(),this.observer=null}};export{y as a,P as i,L as n,x as o,T as r,b as s,M as t};