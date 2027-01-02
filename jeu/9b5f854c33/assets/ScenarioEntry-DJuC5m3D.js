import{$s as e,Ci as t,Qs as n,Ys as r,Zl as i,Zs as a,ac as o,ec as s,nc as c}from"./index-TpVpnCcU.js";import{h as l}from"./ScenariosApi-BfdB-1Za.js";var u=`border border-white/10 bg-white/5`,d=`${u} text-left transition-colors hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-aquarius`,f=`grid gap-3 grid-cols-[repeat(auto-fill,minmax(13rem,1fr))]`,p=`flex h-full w-full flex-col gap-2 rounded-xl p-2 ${d}`,m=`relative flex h-full w-full flex-col gap-2 rounded-xl p-2 ${u}`,h=`flex w-full items-center gap-3 rounded-xl p-2 ${d}`,g=`flex w-full items-center gap-3 rounded-xl p-2 ${u}`,_=`w-full aspect-[16/9]`,v=`w-24 aspect-[16/9]`,y=class extends s{constructor(...e){super(...e),this.src=null,this.broken=null}createRenderRoot(){return this}render(){return this.src===null||this.src===this.broken?o`<div
        class="flex h-full w-full items-center justify-center text-white/30"
        data-thumbnail-placeholder
      >
        <svg
          class="size-8 max-h-3/5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />
        </svg>
      </div>`:o`<img
      class="h-full w-full object-cover"
      src=${this.src}
      alt=""
      loading="lazy"
      @error=${()=>this.broken=this.src}
    />`}};r([n({type:String})],y.prototype,`src`,void 0),r([a()],y.prototype,`broken`,void 0),y=r([e(`scenario-thumbnail`)],y);var b=(e,t)=>o`<scenario-thumbnail
    class="${t} block shrink-0 overflow-hidden rounded-md bg-black/30"
    .src=${e}
  ></scenario-thumbnail>`,x=(e,n)=>b(t(e.id,e.version),n);function S(e){if(e.upvotes===void 0||e.downvotes===void 0)return null;let t=l(e.upvotes,e.downvotes);return t===null?i(`scenario_browser.not_rated`):i(`scenario_browser.rating`,{percent:t})}function C(e){let t=[];e.mapWidth&&e.mapHeight&&t.push(`${e.mapWidth}×${e.mapHeight}`),typeof e.nations==`number`&&t.push(i(`scenario_browser.nation_count`,{count:e.nations})),typeof e.players==`number`&&t.push(i(`scenario_browser.player_count`,{count:e.players}));let n=S(e);return n!==null&&t.push(n),e.publishedAt&&t.push(i(`scenario_browser.published`,{date:new Date(e.publishedAt).toLocaleDateString()})),t}function w(e){return(e.kinds??[]).filter(e=>e===`scenario`||e===`map`).map(e=>o`<span
          class="shrink-0 rounded px-1.5 py-0.5 text-xs leading-4 ${e===`map`?`bg-emerald-500/20 text-emerald-300`:`bg-sky-500/20 text-sky-300`}"
          data-kind=${e}
          >${i(`scenario_browser.badge_${e}`)}</span
        >`)}function T(e){return e.author===void 0?c:o`<div class="truncate text-[13px] leading-5 text-white/60">
    ${e.author===null?i(`scenario_browser.unknown_author`):i(`scenario_browser.by_author`,{author:e.author})}
  </div>`}function E(e){let t=C(e);return t.length===0?c:o`<div
    class="flex flex-wrap gap-x-3 text-[13px] leading-5 text-white/60"
  >
    ${t.map(e=>o`<span>${e}</span>`)}
  </div>`}var D=e=>o`<div class="flex min-w-0 items-center gap-2">
    <div class="min-w-0 flex-1 truncate font-semibold text-white">
      ${e.name}
    </div>
    ${w(e)}
  </div>`,O=e=>o`
  ${x(e,_)}
  <div class="px-1 pb-1">
    ${D(e)} ${T(e)} ${E(e)}
  </div>
`,k=e=>o`
  ${x(e,v)}
  <div class="min-w-0 flex-1">
    ${D(e)} ${T(e)}
    ${e.description===``?c:o`<div class="line-clamp-2 text-[13px] leading-5 text-white/60">
            ${e.description}
          </div>`}
    ${E(e)}
  </div>
`;export{g as a,T as c,E as d,S as f,b as h,h as i,w as l,x as m,m as n,_ as o,k as p,f as r,v as s,p as t,O as u};