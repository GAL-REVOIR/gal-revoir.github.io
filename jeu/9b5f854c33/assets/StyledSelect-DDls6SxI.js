import{Ln as e,Lt as t,Rn as n,Rt as r,ac as i,nc as a,rc as o,zn as s}from"./index-TpVpnCcU.js";var c=e(class extends n{constructor(e){if(super(e),e.type!==s.PROPERTY&&e.type!==s.ATTRIBUTE&&e.type!==s.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!t(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===o||t===a)return t;let n=e.element,i=e.name;if(e.type===s.PROPERTY){if(t===n[i])return o}else if(e.type===s.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(i))return o}else if(e.type===s.ATTRIBUTE&&n.getAttribute(i)===t+``)return o;return r(e),t}}),l=({options:e,value:t,onChange:n,ariaLabel:r,className:a=``})=>i`
  <div class="relative ${a}">
    <select
      class="w-full appearance-none py-1.5 pl-3 pr-9 border border-white/20 rounded-lg bg-black/40 text-white text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
      aria-label=${r}
      @change=${e=>n(e.target.value)}
    >
      ${e.map(e=>i`<option
            value=${e.value}
            .selected=${c(e.value===t)}
            class="bg-surface text-white"
          >
            ${e.label}
          </option>`)}
    </select>
    <span
      class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/60"
      aria-hidden="true"
    >
      <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0L5.21 8.29a.75.75 0 0 1 .02-1.08z"
          clip-rule="evenodd"
        />
      </svg>
    </span>
  </div>
`;export{c as n,l as t};