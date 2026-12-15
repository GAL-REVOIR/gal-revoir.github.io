import{Ba as e,In as t,Ji as n,Ln as r,Qi as i,Qs as a,Xi as o,ia as s}from"./index-CZPlNBPI.js";import"./RewardsPanel-BbPinvI7.js";var c=class extends r{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(a)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return t({title:e(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:e(`common.back`)})}renderBody(){return s`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};n([o()],c.prototype,`rewards`,void 0),n([o()],c.prototype,`signedIn`,void 0),c=n([i(`rewards-modal`)],c);export{c as RewardsModal};