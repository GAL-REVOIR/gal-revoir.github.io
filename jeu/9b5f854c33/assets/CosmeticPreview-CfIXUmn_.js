import{$s as e,C as t,Nd as n,Qs as r,S as i,Ys as a,Zl as o,Zs as s,ac as c,ec as l,ho as u,ic as d,jo as f,ko as p,nc as m,xo as h}from"./index-TpVpnCcU.js";import"./CapIcon-CPLp0mG-.js";import"./PlutoniumIcon-qFs_MVY_.js";var g=t(`#4ade80`),_=g.toHex(),v=g.darken(.125).toHex(),ee=`#4785b5`,te=`#bedc8a`,ne=.588,y=.588,b=`#ffffff`,x=j(_,.65),re=j(_,.1),S=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],ie=S.map((e,t)=>M(e,S[(t+2)%4])),C=1.2,w=.8,T=6,ae=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,oe=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],se=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],E=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],D=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],ce=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],O=1,k=2,A=5;function j(e,n){let r=t(e).toHsv();return t({h:r.h,s:r.s,v:r.v*n}).toHex()}function M(e,n,r=.5){let i=t(e).toRgb(),a=t(n).toRgb();return t({r:i.r+(a.r-i.r)*r,g:i.g+(a.g-i.g)*r,b:i.b+(a.b-i.b)*r}).toHex()}function le(e){return e.filter(e=>t(e).isValid()).map(e=>t(e).toHex())}var N=e=>({fill:e,anim:m});function P(e,t,n,r){let i=n.length;if(i===1||t.type===`spiral`)return{paint:N(n[0]),defs:m};if(t.type===`transition`){let e=t.frequency>0?d`<animate
            attributeName="fill"
            values=${[...n,n[0]].join(`;`)}
            dur="${i/t.frequency}s"
            repeatCount="indefinite"
          ></animate>`:m;return{paint:{fill:n[0],anim:e},defs:m}}let a=Math.max(t.colorSize,.001)*i,[o,s,c,l]=r.space===`world`?[0,0,a/2,a/2]:[r.x,r.y,r.size,r.size],u=t.movementSpeed,f=u===0?m:d`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(u)*c} ${Math.sign(u)*l}"
          dur="${Math.min(Math.max(a/Math.abs(u),w),T)}s"
          repeatCount="indefinite"
        ></animateTransform>`,p=d`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${o}
    y1=${s}
    x2=${o+c}
    y2=${s+l}
  >
    ${n.map((e,t)=>d`<stop offset=${t/i} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${n[0]}></stop>
    ${f}
  </linearGradient>`;return{paint:N(`url(#${e})`),defs:p}}function ue(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function F(e,t,n,r){let i=t-Math.floor(e[0].length/2),a=n-Math.floor(e.length/2);return d`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return d`<path d=${ue(e,t,i,a)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function I(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,r!==a||i!==o;){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function L(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===O?s||=o===0||o===2:e===k?s||=a===0||a===2:e===A&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function R(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function z(e,t,n){return c`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var B=e=>d`<rect width=${e} height=${e} fill=${ee}></rect>`,V=e=>d`<rect width=${e} height=${e} fill=${te}></rect>
    <rect width=${e} height=${e} fill=${_} fill-opacity=${ne}></rect>`;function H(e,t,n){let r=[[1,21],[7,16],[12,13],[18,8]],{paint:i,defs:a}=n.length>0?P(e,t,n,{space:`world`}):{paint:N(_),defs:m};return z(24,a,d`${B(24)}
      <path data-trail d=${I(r)} fill=${i.fill} opacity=${y} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${F(oe,18,8,{L:N(_),D:N(v)})}`)}function de(e,t,n){let{paint:r,defs:i}=n.length>0?P(e,t,n,{space:`world`}):{paint:N(_),defs:m},a=m;if(t.type===`spiral`&&n.length>0){let e=Math.min(Math.max(Math.round(t.strands),1),8),r=Math.min(Math.max(t.radius,1),8),i=t.rotationSpeed>0?2*Math.PI/t.rotationSpeed:0;a=d`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(t,a)=>{let o=R(0,17,12.5,r,10,8,a*2*Math.PI/e),s=n[a%n.length],c=-a*i/e,l=e=>i>0?d`<animate attributeName="opacity" values=${e} dur="${i}s" begin="${c}s" repeatCount="indefinite"></animate>`:m;return d`<g data-strand>
          ${l(`1;0.35;1`)}
          <path d=${o} stroke=${s} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${o} stroke=${s} stroke-width="0.9"></path>
          <path d=${o} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${l(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let o=e=>({fill:e[0],anim:d`<animate attributeName="fill" values=${e.join(`;`)} dur="${C}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return z(24,i,d`${B(24)}
      <path data-trail d=${I([[0,12],[17,12]])} fill=${r.fill} opacity=${y} shape-rendering="crispEdges">
        ${r.anim}
      </path>
      ${a}
      ${F(ce,17,12,{L:o(S),M:o(ie)})}`)}function fe(e,t,n){let{paint:r,defs:i}=n.length>0?P(e,t,n,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:N(x),defs:m};return z(1,d`${i}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,d`${V(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${re}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${r.fill}>${r.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${.20500000000000002} ${.20500000000000002}) scale(${.59/24})"
        >
          <path data-glyph d=${ae} fill="#fff"></path>
        </g>
      </g>`)}function pe(e,t,n){let{paint:r,defs:i}=n.length>0?P(e,t,n,{space:`icon`,x:2,y:2,size:11}):{paint:N(_),defs:m};return z(15,i,d`${B(15)}
      ${F(se,7,7,{L:r,D:N(v)})}`)}function me(e,t,n){let r=n.length>0?P(e,t,n,{space:`world`}):{paint:N(_),defs:m},i=n.length>0?P(`${e}-dark`,t,n.map(e=>he(e,.6)),{space:`world`}):{paint:N(v),defs:m},a=``;for(let e=0;e<24;e++)a+=L(k,e,11);return z(24,d`${r.defs}${i.defs}`,d`${V(24)}
      <path data-rails d=${a} fill=${b}></path>
      ${[13,15,17].map(e=>F(D,e,11,{L:r.paint,D:i.paint}))}
      ${F(E,19,11,{D:i.paint})}`)}function he(e,n){let r=t(e).toRgb();return t({r:r.r*n,g:r.g*n,b:r.b*n}).toHex()}function ge(e,t,n){let{paint:r,defs:i}=n.length>0?P(e,t,n,{space:`world`}):{paint:N(b),defs:m},a=``;for(let e=0;e<15;e++)a+=L(k,e,8);a+=L(A,15,8);for(let e=9;e<24;e++)a+=L(O,15,e);return z(24,i,d`${V(24)}
      <path data-rails d=${a} fill=${r.fill}>${r.anim}</path>`)}var _e=0,U=class extends l{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++_e}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return c``;let t=le(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=H(this.uid,e.attributes,t);break;case`nukeTrail`:n=de(this.uid,e.attributes,t);break;case`structures`:n=fe(this.uid,e.attributes,t);break;case`warship`:n=pe(this.uid,e.attributes,t);break;case`train`:n=me(this.uid,e.attributes,t);break;case`railroad`:n=ge(this.uid,e.attributes,t)}return c`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};a([r({attribute:!1})],U.prototype,`effect`,void 0),U=a([e(`effect-scene`)],U);var W=`#9919ff`,G=class extends l{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return c`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};a([r({attribute:!1})],G.prototype,`explosion`,void 0),G=a([e(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends l{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return c`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,r=Math.sqrt(K(t+101))*42,i=50+Math.cos(n)*r,a=50+Math.sin(n)*r;return c`<div
          data-dot
          class="absolute rounded-full"
          style="left:${i}%;top:${a}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};a([r({attribute:!1})],q.prototype,`explosion`,void 0),q=a([e(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?X=typeof IntersectionObserver>`u`?null:new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}):X}function ve(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends l{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return c`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():m}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(f(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic;if(e===null&&this.size===`card`)return this.renderPlainTerritory();let t=e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0};return i(t,150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderPlainTerritory():c`<img
        src=${e.url}
        alt=${h(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():n(e)?e.attributes.type===`sparkles`?c`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:c`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:c`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():c`<img
        src=${e.url}
        alt=${h(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,t=e.currency===`hard`,n=t?c`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:c`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,r=t?`text-green-400`:`text-amber-700`,i=t?`cosmetics.hard`:`cosmetics.soft`;return c`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${n}
        <span class="text-lg font-black leading-none ${r}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${o(i)}</span
        >
        ${e.product?.price&&!u()?c`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:m}
        ${e.bonusAmount>0?c`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${o(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:m}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,t=this.size===`detail`,n=t?36:24,r=t?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,i=t?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,a=`self-start text-left ${t?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,s=!e.requiresSteamLicence;return c`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${t?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${n}></plutonium-icon>
            <span class=${r}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${i}
              >${o(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${n}></plutonium-icon>
            <span class=${r}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${i}
              >${o(`cosmetics.per_day`)}</span
            >
          </div>
          ${s?c`<span
                  data-subscription-perk="verified_name"
                  class=${a}
                  ><span class="text-green-400">✓</span> ${o(`cosmetics.verified_name`)}</span
                >`:m}
          ${s&&e.canCreatePublicLobbies?c`<span
                  data-subscription-perk="public_lobbies"
                  class=${a}
                  ><span class="text-green-400">✓</span> ${o(`cosmetics.public_lobbies`)}</span
                >`:m}
        </div>
      </div>`}let e=this.resolved.cosmetic;return c`<img
      src=${e.url}
      alt=${h(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){if(e===`cardBackground`)return c`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`;let n=e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`;return c`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${n}`}
    >
      ${p(e,t)}
    </div>`}renderPackPreview(e){let t=e.slice(0,4),n=e.length-t.length;return c`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${t.map(e=>c`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${n>0?c`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${o(`cosmetics.pack_more_items`,{count:n})}</span
            >`:m}
    </div>`}renderPlainTerritory(){return c`<div
      data-plain-territory
      class="h-full w-full rounded-md border-4 border-[#1f6fb8] bg-[#3399f2]/70"
    ></div>`}renderDefaultPreview(){return c`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${o(`territory_patterns.pattern.default`)}
    </div>`}};a([r({attribute:!1})],$.prototype,`resolved`,void 0),a([r({type:String})],$.prototype,`size`,void 0),a([s()],$.prototype,`near`,void 0),$=a([e(`cosmetic-preview`)],$);export{Q as n,ve as t};