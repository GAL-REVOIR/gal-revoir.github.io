import{$s as e,Gl as t,Qr as n,Ys as r,Zl as i,Zr as a,Zs as o,ac as s,hd as c}from"./index-TpVpnCcU.js";import"./RewardsPanel-DAhB8rG5.js";var l=class extends n{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{if(this.rewards=e.detail.rewards,this.hasClaimable())return;this.close();let n=e.detail.claimed??0;n>0&&t(i(`rewards_modal.claimed`,{count:n}),`green`)}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(c)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return a({title:i(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:i(`common.back`)})}renderBody(){return s`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};r([o()],l.prototype,`rewards`,void 0),r([o()],l.prototype,`signedIn`,void 0),l=r([e(`rewards-modal`)],l);export{l as RewardsModal};