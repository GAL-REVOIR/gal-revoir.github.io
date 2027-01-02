import{$s as e,Ci as t,If as n,Ks as r,Nt as i,Qr as a,Rf as o,Wn as s,Ys as c,Zl as l,Zr as u,Zs as d,ac as f,da as p,fa as ee,ic as m,la as h,mf as g,nc as _,ps as v,qs as te}from"./index-TpVpnCcU.js";import"./MapPicker-Du_-Al53.js";import"./OfIcon-CeIot3qe.js";import{_ as ne,b as re,h as ie,i as y,l as b,o as x,s as S,v as ae,y as C}from"./EditorIcons-CY6zUPor.js";import{T as w,a as T,t as E,y as D}from"./ScenarioDocument-B-F1iUGp.js";import{C as O,E as k,S as A,_ as oe,a as se,i as ce,p as le,u as ue,w as j}from"./ScenariosApi-BfdB-1Za.js";import{a as M,f as N,h as P,n as F,o as I,r as L,s as R}from"./ScenarioEntry-DJuC5m3D.js";re.map(e=>1<<e);function z(e,t,n){let r=new Uint8Array(t*n),i=new Uint8Array(t*n),{pix:a}=e,o=null;if(e.kind===`nrgba8`){o=new Uint8Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++)o[e*256+t]=Math.floor(t*257*e/255)>>8}let s=e.kind===`rgba64`?8:0;for(let c=0;c<n;c++){let n=c*e.width*4,l=c*t;for(let e=0;e<t;e++,n+=4,l++){let e=a[n+3]>>s,t=a[n]>>s,c=a[n+1]>>s,u=a[n+2]>>s;if(o!==null){let n=e*256;t=o[n+t],c=o[n+c],u=o[n+u]}if(e<20||u===106)continue;if(t===0&&c===0&&u===0){r[l]=159;continue}let d=Math.min(200,Math.max(140,u))-140;i[l]=d,r[l]=128|d+1>>1}}return{terrain:r,elevation:i}}function B(e,t){let n=e=>Math.min(E,e-e%4),r={width:n(e),height:n(t)};return r.width<100||r.height<100?null:r}function V(e,t,n,r){let i=w(e,t,n);return i.terrain.set(z({kind:`nrgba8`,width:t,height:n,pix:r},t,n).terrain),i}function H(e,t,n){let r=new OffscreenCanvas(t,n).getContext(`2d`,{willReadFrequently:!0});if(r===null)throw Error(`no 2d canvas`);r.drawImage(e,0,0);let{data:i}=r.getImageData(0,0,t,n);return new Uint8Array(i.buffer,i.byteOffset,i.length)}function de(e){return createImageBitmap(e,{colorSpaceConversion:`none`,premultiplyAlpha:`none`})}var U=`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius`,W=`inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-1 text-sm text-white transition-colors disabled:opacity-50 ${U}`,G=`${W} bg-white/10 font-medium hover:bg-white/15`,K=`${W} bg-malibu-blue font-semibold hover:bg-aquarius`,q=`grid size-8 shrink-0 place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-50 ${U}`,J=`h-9 min-w-0 rounded-lg border border-white/10 bg-black/40 px-3 text-sm text-white placeholder-white/50 focus:border-aquarius focus:outline-none`,fe=y(m`<path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13 7l4 4" />`),pe=y(m`<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />`),me=[{label:`scenario_editor.size_small`,width:1e3,height:1e3,like:n.Pangaea},{label:`scenario_editor.size_medium`,width:2e3,height:1500,like:n.Iceland},{label:`scenario_editor.size_large`,width:2904,height:1672,like:n.Europe}],Y=28,X=e=>{let t=o.find(t=>t.type===e);return t===void 0?``:l(t.translationKey)},Z=class extends a{constructor(...e){super(...e),this.routerName=`scenario-editor`,this.drafts=[],this.pictures=new Map,this.listed=!1,this.makingNew=!1,this.source=`stock`,this.mapSearch=``,this.file=null,this.listError=``,this.localDrafts=[],this.moving=null,this.renaming=null,this.changing=!1,this.name=``,this.width=A,this.height=A,this.stockMap=``,this.stockSize=null,this.creating=!1,this.createError=``,this.leaving=!1,this.closes=0,this.listing=0}onOpen(){i(`scenario-editor`),this.leaving=!1,this.createError=``,this.listed=!1,this.listDrafts()}onClose(){this.leaving=!1,this.renaming=null,this.makingNew=!1,this.file=null,this.mapSearch=``,this.creating=!1,this.closes++}showsNew(){return this.makingNew||this.listed&&!this.hasList()}hasList(){return this.drafts.length>0||this.localDrafts.length>0||this.listError!==``}async focusOn(e){await this.updateComplete,this.querySelector(e)?.focus()}renderHeaderSlot(){let e=this.showsNew();return u({title:l(e?`scenario_editor.new_scenario`:`scenario_editor.title`),onBack:()=>{e&&(this.hasList()||!this.listed)?(this.makingNew=!1,this.focusOn(`[data-new-scenario]`)):this.close()},ariaLabel:l(`common.back`),rightContent:e?void 0:f`<button
            type="button"
            class=${K}
            data-new-scenario
            ?disabled=${this.leaving}
            @click=${()=>{this.makingNew=!0,this.focusOn(`[data-source] button[aria-pressed=true]`)}}
          >
            <of-icon name="plus" size="16"></of-icon>
            ${l(`scenario_editor.new_scenario`)}
          </button>`})}async listDrafts(){let e=++this.listing,t=v(),[n,r]=await Promise.all([ue(),k.list().catch(e=>(console.error(`scenario editor: listing local drafts failed:`,e),[]))]);if(e!==this.listing||(typeof n==`string`?(this.drafts=[],this.listError=O(n)):(this.drafts=n,this.listError=``),this.localDrafts=r,this.listed=!0,typeof n==`string`))return;let i=v();if(i===null||t!==null&&t!==i)return;let a=await ne(i,n.filter(e=>e.latestVersion===null));e===this.listing&&(this.pictures=a)}async moveDraft(e){if(this.moving===null){this.moving=e;try{let t=await le(e);typeof t==`string`&&r(O(t))}catch(e){console.error(`scenario editor: moving the draft failed:`,e),r(l(`scenario_editor.move_failed`))}finally{this.moving=null}await this.listDrafts()}}async saveRename(){let e=this.renaming;if(e===null||this.changing)return;let t=e.name.trim();if(b(t)){this.changing=!0;try{if(e.local){let n=await k.load(e.id);n===void 0?r(O(`not_found`)):await k.save(e.id,{...n,meta:{...n.meta,name:t}})}else{let n=this.drafts.find(t=>t.id===e.id),i=n===void 0?`not_found`:await oe(n,t,C);if(typeof i==`string`){r(O(i));return}}this.renaming=null}catch(e){console.error(`scenario editor: renaming the draft failed:`,e),r(l(`scenario_editor.rename_failed`));return}finally{this.changing=!1}await this.listDrafts()}}async deleteDraft(e,t){if(!this.changing&&await te(l(`scenario_editor.delete_draft_confirm`,{name:t}),{confirmText:l(`scenario_editor.delete_draft`)})&&!this.changing){this.changing=!0;try{if(e.local)await k.remove(e.id);else{let t=await se(e.id);t===!0?ae(e.id):r(O(t))}}catch(e){console.error(`scenario editor: deleting the draft failed:`,e),r(l(`scenario_editor.delete_failed`))}finally{this.changing=!1}await this.listDrafts()}}openDraft(e){this.leaving=!0,window.location.hash=s(e)}async createBlank(){if(!D(this.width,this.height)||!this.draftNameOk())return;let e=w(this.draftName(),this.width,this.height);await this.create(async()=>({doc:e}))}async createFromStock(){let e=o.find(e=>e.type===this.stockMap);e!==void 0&&this.draftNameOk()&&await this.create(async()=>ie(this.draftName(),await ee(p,e.type,g.Normal)))}async create(e){if(this.creating||this.leaving)return;this.creating=!0,this.createError=``;let t=this.closes,n=()=>this.closes!==t;try{let{doc:t,files:r}=await e(),i=await ce(t.meta);if(typeof i==`string`){n()||(this.createError=O(i));return}j({id:i.id,doc:t,files:r}),this.isModalOpen&&!n()&&this.openDraft(i.id)}catch(e){console.error(`scenario editor: creating the draft failed:`,e),n()||(this.createError=l(`scenario_editor.create_failed`))}finally{n()||(this.creating=!1)}}draftName(){let e=l(`scenario_editor.untitled`);return this.name.trim()||(b(e)?e:`Untitled scenario`)}draftNameOk(){return this.name.trim()===``||b(this.name.trim())}async pickStockMap(e){this.stockMap=e,this.stockSize=null;let t=o.find(t=>t.type===e);if(t!==void 0)try{let{width:n,height:r}=(await h(t.type)).map;this.stockMap===e&&(this.stockSize={width:n,height:r})}catch(e){console.error(`scenario editor: loading the map's manifest failed:`,e)}}async createFromHeightmap(e){if(this.creating||!this.draftNameOk())return;let t=this.draftName(),n=this.closes,i,a=null;try{a=await de(e);let n=B(a.width,a.height);if(n===null){r(l(`scenario_editor.import_heightmap_too_small`,{width:a.width,height:a.height,min:100}));return}let{width:o,height:s}=n;i=V(t,o,s,H(a,o,s))}catch(e){console.error(`scenario editor: reading the heightmap failed:`,e),r(l(`scenario_editor.import_heightmap_failed`));return}finally{a?.close()}this.isModalOpen&&this.closes===n&&!this.creating&&await this.create(async()=>({doc:i}))}async createFromFile(e){if(this.creating||!this.draftNameOk())return;let t=this.name.trim()!==``,n=this.draftName(),i=this.closes,a;try{a=T.parse(JSON.parse(await e.text()))}catch(e){console.error(`scenario editor: reading the scenario file failed:`,e),r(l(`scenario_editor.import_file_failed`));return}this.isModalOpen&&this.closes===i&&!this.creating&&((t||!b(a.meta.name))&&(a={...a,meta:{...a.meta,name:n}}),await this.create(async()=>({doc:a})))}createPicked(){this.source===`stock`?this.createFromStock():this.source===`blank`?this.createBlank():this.file?.kind===`heightmap`?this.createFromHeightmap(this.file.file):this.file?.kind===`scenario`&&this.createFromFile(this.file.file)}renderBody(){return this.showsNew()?this.renderNew():this.renderList()}renderList(){let e=this.drafts.filter(e=>e.latestVersion===null),t=this.drafts.filter(e=>e.latestVersion!==null),n=(e,t,n,r)=>n===0?_:f`<section class="flex flex-col gap-3" data-section=${e}>
            <h2 class="flex items-baseline gap-2 text-base font-semibold">
              ${l(t)}
              <span class="text-sm font-normal text-white/60">${n}</span>
            </h2>
            ${r()}
          </section>`;return f`<div class="flex flex-col gap-6 p-4 text-sm text-white lg:p-6">
      ${this.listError===``?_:f`<p class="text-red-400" data-list-error>${this.listError}</p>`}
      ${this.listed?_:f`<p class="text-white/60">
              ${l(`scenario_editor.loading`)}
            </p>`}
      ${n(`drafts`,`scenario_editor.drafts`,e.length,()=>f`<ul class=${L}>
            ${e.map(e=>this.renderDraft(e))}
          </ul>`)}
      ${n(`published`,`scenario_editor.published_scenarios`,t.length,()=>f`<ul class=${L}>
            ${t.map(e=>this.renderDraft(e))}
          </ul>`)}
      ${n(`local`,`scenario_editor.local_drafts`,this.localDrafts.length,()=>f`<p class="text-white/60">
              ${l(`scenario_editor.local_drafts_hint`)}
            </p>
            <ul class="flex flex-col gap-2">
              ${this.localDrafts.map(e=>this.renderLocalDraft(e))}
            </ul>`)}
    </div>`}renderDraft(e){let n={id:e.id,local:!1},r=e.latestVersion,i=r===null?this.pictures.get(e.id)??null:t(e.id,r);if(this.isRenaming(n))return f`<li class=${F} data-draft=${e.id}>
        ${P(i,I)}
        <div class="flex flex-col gap-2 px-1 pb-1">
          ${this.renderRenameField()}
        </div>
      </li>`;let a=r===null?[e.documentUpdatedAt?l(`scenario_editor.edited`,{when:x(new Date(e.documentUpdatedAt))}):null]:[l(`scenario_editor.version`,{version:r}),N(e)];return f`<li
      class="${F} transition-colors hover:bg-white/10"
      data-draft=${e.id}
    >
      <!-- The button covers the card, and the icons sit over it. -->
      <button
        type="button"
        class="flex min-w-0 flex-col gap-2 text-left after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-aquarius disabled:opacity-50"
        ?disabled=${this.creating||this.leaving||this.changing}
        @click=${()=>this.openDraft(e.id)}
      >
        ${P(i,I)}
        <span
          class="block w-full min-w-0 px-1 pb-1 ${r===null?`pe-18`:``}"
        >
          <span class="block truncate font-semibold">${e.name}</span>
          <span class="block truncate text-[13px] leading-5 text-white/60"
            >${a.filter(e=>e!==null).join(` · `)}</span
          >
        </span>
      </button>
      ${r===null?f`<span class="absolute end-2 bottom-3 z-10 flex">
              ${this.renderDraftActions(n,e.name)}
            </span>`:_}
    </li>`}renderLocalDraft(e){let t={id:e.id,local:!0};return this.isRenaming(t)?f`<li class=${M} data-local-draft=${e.id}>
        <div class="flex min-w-0 flex-1 flex-col gap-2 p-1">
          ${this.renderRenameField()}
        </div>
      </li>`:f`<li
      class="${M} flex-wrap"
      data-local-draft=${e.id}
    >
      ${P(null,R)}
      <div class="min-w-32 flex-1">
        <div class="truncate font-semibold">${e.name}</div>
        ${typeof e.savedAt==`number`?f`<div class="truncate text-[13px] leading-5 text-white/60">
                ${l(`scenario_editor.edited`,{when:x(new Date(e.savedAt))})}
              </div>`:_}
      </div>
      <button
        type="button"
        class=${G}
        ?disabled=${this.moving!==null||this.changing}
        @click=${()=>void this.moveDraft(e.id)}
      >
        ${l(this.moving===e.id?`scenario_editor.moving`:`scenario_editor.move_to_account`)}
      </button>
      <span class="flex">${this.renderDraftActions(t,e.name)}</span>
    </li>`}isRenaming(e){return this.renaming?.id===e.id&&this.renaming.local===e.local}renderDraftActions(e,t){let n=this.changing||this.creating||this.leaving||this.moving!==null,r=l(`scenario_editor.rename_draft`),i=l(`scenario_editor.delete_draft`);return f`<button
        type="button"
        class=${q}
        title=${r}
        aria-label="${r}: ${t}"
        ?disabled=${n}
        data-rename-draft
        @click=${()=>{this.renaming={...e,name:t},this.focusOn(`[data-rename-draft-input]`)}}
      >
        ${fe}
      </button>
      <button
        type="button"
        class=${q}
        title=${i}
        aria-label="${i}: ${t}"
        ?disabled=${n}
        data-delete-draft
        @click=${()=>void this.deleteDraft(e,t)}
      >
        ${pe}
      </button>`}renderRenameField(){let e=this.renaming?.name??``,t=b(e.trim());return f`<input
        class=${J}
        maxlength="29"
        aria-label=${l(`scenario_editor.name`)}
        aria-invalid=${!t}
        data-rename-draft-input
        .value=${e}
        @input=${e=>{this.renaming!==null&&(this.renaming={...this.renaming,name:e.target.value})}}
        @keydown=${e=>{e.key===`Enter`?this.saveRename():e.key===`Escape`&&(e.stopPropagation(),this.changing||(this.renaming=null))}}
      />
      ${t?_:Q()}
      <span class="flex gap-2">
        <button
          type="button"
          class=${K}
          ?disabled=${!t||this.changing}
          data-save-rename
          @click=${()=>void this.saveRename()}
        >
          ${l(`scenario_editor.save_name`)}
        </button>
        <button
          type="button"
          class=${G}
          ?disabled=${this.changing}
          @click=${()=>this.renaming=null}
        >
          ${l(`common.cancel`)}
        </button>
      </span>`}renderNew(){return f`<div class="flex min-h-full flex-col text-sm text-white">
      <div class="flex flex-1 flex-col gap-4 p-4 lg:p-6">
        <div data-source>
          ${S({ariaLabel:l(`scenario_editor.start_from`),value:this.source,onChange:e=>{this.source=e,this.createError=``},options:[{value:`stock`,label:l(`scenario_editor.from_map`)},{value:`blank`,label:l(`scenario_editor.from_blank`)},{value:`file`,label:l(`scenario_editor.from_file`)}]})}
        </div>
        ${this.source===`stock`?this.renderStock():this.source===`blank`?this.renderBlank():this.renderFiles()}
      </div>
      ${this.renderCreateBar()}
    </div>`}picked(){switch(this.source){case`stock`:{if(this.stockMap===``)return{text:l(`scenario_editor.choose_map`),ok:!1};let e=this.stockSize,t=X(this.stockMap);return e===null?{text:t,ok:!1}:D(e.width,e.height)?{text:`${t}, ${e.width} × ${e.height}`,ok:!0}:{text:$(e),ok:!1,problem:!0}}case`blank`:return D(this.width,this.height)?{text:`${this.width} × ${this.height}`,ok:!0}:{text:l(`scenario_editor.size_rule`,{max:E.toLocaleString()}),ok:!1,problem:!0};case`file`:return this.file===null?{text:l(`scenario_editor.choose_file`),ok:!1}:{text:this.file.file.name,ok:!0}}}renderCreateBar(){let e=this.draftNameOk(),t=this.picked(),n=this.creating||this.leaving;return f`<div
      class="sticky bottom-0 z-10 flex flex-col gap-2 border-t border-white/10 bg-[#101218] px-4 py-3 lg:px-6"
    >
      ${this.createError===``?_:f`<p class="text-red-400" data-create-error>
              ${this.createError}
            </p>`}
      ${e?_:Q()}
      ${t.problem?f`<p class="text-red-400" data-picked>${t.text}</p>`:_}
      <div class="flex flex-wrap items-center gap-3">
        <label class="flex min-w-48 flex-1 items-center gap-3">
          <span class="text-white/60"
            >${l(`scenario_editor.name`)}</span
          >
          <input
            class="${J} flex-1"
            maxlength="29"
            placeholder=${l(`scenario_editor.untitled`)}
            aria-invalid=${!e}
            .value=${this.name}
            @input=${e=>this.name=e.target.value}
          />
        </label>
        ${t.problem?_:f`<span
                class="max-w-72 min-w-0 truncate text-white/60"
                title=${t.text}
                data-picked
                >${t.text}</span
              >`}
        <button
          type="button"
          class="${K} max-sm:w-full"
          ?disabled=${!e||!t.ok||n}
          data-create
          @click=${()=>this.createPicked()}
        >
          ${l(n?`scenario_editor.loading`:`scenario_editor.create`)}
        </button>
      </div>
    </div>`}renderStock(){let e=l(`map_component.search_maps`);return f`<input
        type="search"
        class=${J}
        placeholder=${e}
        aria-label=${e}
        .value=${this.mapSearch}
        @input=${e=>this.mapSearch=e.target.value}
      />
      <map-picker
        .selectedMap=${this.stockMap}
        .searchQuery=${this.mapSearch}
        .hideRandom=${!0}
        .unavailable=${he}
        .onSelectMap=${e=>void this.pickStockMap(e)}
      ></map-picker>`}renderBlank(){let e=(e,t,n)=>f`<label class="flex items-center gap-2">
        <span class="text-white/60">${l(e)}</span>
        <input
          type="number"
          step="4"
          min=${100}
          max=${E}
          class="${J} w-24"
          .value=${String(t)}
          @input=${e=>n(Number(e.target.value))}
        />
      </label>`;return f`<div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        ${me.map(e=>f`<button
              type="button"
              class="flex flex-col rounded-xl border border-white/10 bg-white/5 p-3 text-left transition-colors hover:bg-white/10 aria-pressed:border-aquarius aria-pressed:bg-malibu-blue/20 ${U}"
              aria-pressed=${this.width===e.width&&this.height===e.height}
              data-size="${e.width}x${e.height}"
              @click=${()=>{this.width=e.width,this.height=e.height}}
            >
              <span class="grid h-24 place-items-center self-stretch">
                <span
                  class="block rounded-xs border border-white/60 bg-white/10"
                  style="width: ${e.width/Y}px; height: ${e.height/Y}px"
                ></span>
              </span>
              <span class="font-semibold">${l(e.label)}</span>
              <span class="text-[13px] leading-5 text-white/60"
                >${e.width} × ${e.height}</span
              >
              <span class="text-[13px] leading-5 text-white/60"
                >${l(`scenario_editor.same_size_as`,{map:X(e.like)})}</span
              >
            </button>`)}
      </div>
      <div class="flex flex-col gap-3">
        <h2 class="font-semibold">
          ${l(`scenario_editor.own_size`)}
        </h2>
        <div class="flex flex-wrap items-center gap-4">
          ${e(`scenario_editor.width`,this.width,e=>this.width=e)}
          ${e(`scenario_editor.height`,this.height,e=>this.height=e)}
        </div>
      </div>`}renderFiles(){let e=(e,t,n,r)=>f`<label
        class="relative flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors hover:bg-white/10 has-focus-visible:outline-2 has-focus-visible:outline-aquarius ${this.file?.kind===e?`border-aquarius bg-malibu-blue/20`:`border-white/10 bg-white/5`}"
      >
        <span class="min-w-0 flex-1">
          <span class="block font-semibold">${l(n)}</span>
          <span class="block text-[13px] leading-5 text-white/60">${r}</span>
        </span>
        <span class=${G} aria-hidden="true"
          >${l(`scenario_editor.browse_files`)}</span
        >
        <input
          type="file"
          accept=${t}
          class="sr-only"
          @change=${t=>{let n=t.target,r=n.files?.[0];n.value=``,r!==void 0&&(this.file={kind:e,file:r})}}
        />
      </label>`;return f`${e(`heightmap`,`image/png`,`scenario_editor.file_heightmap`,l(`scenario_editor.heightmap_hint`,{min:100,max:E.toLocaleString()}))}
    ${e(`scenario`,`.json,application/json`,`scenario_editor.file_scenario`,l(`scenario_editor.file_scenario_hint`))}`}};c([d()],Z.prototype,`drafts`,void 0),c([d()],Z.prototype,`pictures`,void 0),c([d()],Z.prototype,`listed`,void 0),c([d()],Z.prototype,`makingNew`,void 0),c([d()],Z.prototype,`source`,void 0),c([d()],Z.prototype,`mapSearch`,void 0),c([d()],Z.prototype,`file`,void 0),c([d()],Z.prototype,`listError`,void 0),c([d()],Z.prototype,`localDrafts`,void 0),c([d()],Z.prototype,`moving`,void 0),c([d()],Z.prototype,`renaming`,void 0),c([d()],Z.prototype,`changing`,void 0),c([d()],Z.prototype,`name`,void 0),c([d()],Z.prototype,`width`,void 0),c([d()],Z.prototype,`height`,void 0),c([d()],Z.prototype,`stockMap`,void 0),c([d()],Z.prototype,`stockSize`,void 0),c([d()],Z.prototype,`creating`,void 0),c([d()],Z.prototype,`createError`,void 0),c([d()],Z.prototype,`leaving`,void 0),Z=c([e(`scenario-editor-modal`)],Z);var Q=()=>f`<span class="text-sm text-red-400" data-name-invalid>
    ${l(`scenario_editor.name_invalid`)}
  </span>`,$=e=>l(`scenario_editor.stock_too_large`,{width:e.width,height:e.height,max:E.toLocaleString()}),he=e=>D(e.width,e.height)?null:$(e);export{Z as ScenarioEditorModal};