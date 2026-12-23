// Generated from home-assistant/frontend 20261125.7 (Apache-2.0) by update.ts.
var nb=Object.create;var Tn=Object.defineProperty;var Fc=Object.getOwnPropertyDescriptor;var ab=Object.getOwnPropertyNames;var sb=Object.getPrototypeOf,lb=Object.prototype.hasOwnProperty;var d=(i,n,e)=>()=>{if(e)throw e[0];try{return i&&(n=i(i=0)),n}catch(t){throw e=[t],t}};var cb=(i,n)=>()=>{try{return n||i((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}},Ue=(i,n)=>{for(var e in n)Tn(i,e,{get:n[e],enumerable:!0})},db=(i,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of ab(n))!lb.call(i,o)&&o!==e&&Tn(i,o,{get:()=>n[o],enumerable:!(t=Fc(n,o))||t.enumerable});return i};var _=(i,n,e)=>(e=i!=null?nb(sb(i)):{},db(n||!i||!i.__esModule?Tn(e,"default",{value:i,enumerable:!0}):e,i));var r=(i,n,e,t)=>{for(var o=t>1?void 0:t?Fc(n,e):n,a=i.length-1,s;a>=0;a--)(s=i[a])&&(o=(t?s(n,e,o):s(o))||o);return t&&o&&Tn(n,e,o),o};import Oc from"@home-assistant/webawesome/dist/components/button/button.js";import{css as pb}from"lit";import{customElement as ub,property as mb}from"lit/decorators.js";var ir,ct=d(()=>{ir=class extends Oc{constructor(){super(...arguments);this.variant="brand"}updated(e){super.updated(e),this.ariaPressed!=null?this.button.setAttribute("aria-pressed",this.ariaPressed):e.has("ariaPressed")&&this.button.removeAttribute("aria-pressed")}static get styles(){return[Oc.styles,pb`
        :host {
          --wa-form-control-padding-inline: var(--ha-space-4);
          --wa-font-weight-action: var(--ha-font-weight-medium);
          --wa-form-control-border-radius: var(
            --ha-button-border-radius,
            var(--ha-border-radius-pill)
          );

          --wa-form-control-height: var(
            --ha-button-height,
            var(--button-height, 40px)
          );
        }
        .button {
          font-size: var(--ha-font-size-m);
          line-height: 1;
          -webkit-tap-highlight-color: transparent;

          transition: background-color var(--ha-animation-duration-fast)
            ease-out;
          text-wrap: wrap;
          box-shadow: var(--ha-button-box-shadow);
        }

        :host([size="xs"]) .button {
          --wa-form-control-height: var(
            --ha-button-height,
            var(--button-height, 24px)
          );
          font-size: var(--ha-font-size-m);
          --wa-form-control-padding-inline: var(--ha-space-2);
        }

        /* A default 24px icon would fill the whole xs button. */
        :host([size="xs"]) slot[name="start"]::slotted(*),
        :host([size="xs"]) slot[name="end"]::slotted(*) {
          --mdc-icon-size: 16px;
        }

        :host([size="s"]) .button {
          --wa-form-control-height: var(
            --ha-button-height,
            var(--button-height, 32px)
          );
          font-size: var(--ha-font-size-m);
          --wa-form-control-padding-inline: var(--ha-space-3);
        }

        :host([size="l"]) .button {
          --wa-form-control-height: var(
            --ha-button-height,
            var(--button-height, 48px)
          );
          font-size: var(--ha-font-size-l);
        }

        :host([variant="brand"]) {
          --button-color-fill-normal-active: var(
            --ha-color-fill-primary-normal-active
          );
          --button-color-fill-normal-hover: var(
            --ha-color-fill-primary-normal-hover
          );
          --button-color-fill-loud-active: var(
            --ha-color-fill-primary-loud-active
          );
          --button-color-fill-loud-hover: var(
            --ha-color-fill-primary-loud-hover
          );
          --button-color-fill-quiet-active: var(
            --ha-color-fill-primary-quiet-active
          );
        }

        :host([variant="neutral"]) {
          --button-color-fill-normal-active: var(
            --ha-color-fill-neutral-normal-active
          );
          --button-color-fill-normal-hover: var(
            --ha-color-fill-neutral-normal-hover
          );
          --button-color-fill-loud-active: var(
            --ha-color-fill-neutral-loud-active
          );
          --button-color-fill-loud-hover: var(
            --ha-color-fill-neutral-loud-hover
          );
          --button-color-fill-quiet-active: var(
            --ha-color-fill-neutral-normal-active
          );
        }

        :host([variant="success"]) {
          --button-color-fill-normal-active: var(
            --ha-color-fill-success-normal-active
          );
          --button-color-fill-normal-hover: var(
            --ha-color-fill-success-normal-hover
          );
          --button-color-fill-loud-active: var(
            --ha-color-fill-success-loud-active
          );
          --button-color-fill-loud-hover: var(
            --ha-color-fill-success-loud-hover
          );
          --button-color-fill-quiet-active: var(
            --ha-color-fill-success-quiet-active
          );
        }

        :host([variant="warning"]) {
          --button-color-fill-normal-active: var(
            --ha-color-fill-warning-normal-active
          );
          --button-color-fill-normal-hover: var(
            --ha-color-fill-warning-normal-hover
          );
          --button-color-fill-loud-active: var(
            --ha-color-fill-warning-loud-active
          );
          --button-color-fill-loud-hover: var(
            --ha-color-fill-warning-loud-hover
          );
          --button-color-fill-quiet-active: var(
            --ha-color-fill-warning-quiet-active
          );
        }

        :host([variant="danger"]) {
          --button-color-fill-normal-active: var(
            --ha-color-fill-danger-normal-active
          );
          --button-color-fill-normal-hover: var(
            --ha-color-fill-danger-normal-hover
          );
          --button-color-fill-loud-active: var(
            --ha-color-fill-danger-loud-active
          );
          --button-color-fill-loud-hover: var(
            --ha-color-fill-danger-loud-hover
          );
          --button-color-fill-quiet-active: var(
            --ha-color-fill-danger-quiet-active
          );
        }

        :host([appearance~="plain"]) .button {
          color: var(--wa-color-on-normal);
          background-color: transparent;
        }
        :host([appearance~="plain"]) .button.disabled {
          background-color: transparent;
          color: var(--ha-color-on-disabled-quiet);
        }

        :host([appearance~="outlined"]) .button.disabled {
          background-color: transparent;
          color: var(--ha-color-on-disabled-quiet);
          border-color: var(--ha-color-on-disabled-quiet);
        }

        @media (hover: hover) {
          :host([appearance~="filled"])
            .button:not(.disabled):not(.loading):hover {
            background-color: var(--button-color-fill-normal-hover);
          }
          :host([appearance~="accent"])
            .button:not(.disabled):not(.loading):hover {
            background-color: var(--button-color-fill-loud-hover);
          }
          :host([appearance~="plain"])
            .button:not(.disabled):not(.loading):hover {
            color: var(--wa-color-on-normal);
          }
        }
        :host([appearance~="filled"]) .button {
          color: var(--wa-color-on-normal);
          background-color: var(--wa-color-fill-normal);
          border-color: transparent;
        }
        :host([appearance~="filled"])
          .button:not(.disabled):not(.loading):active {
          background-color: var(--button-color-fill-normal-active);
        }
        :host([appearance~="filled"]) .button.disabled {
          background-color: var(--ha-color-fill-disabled-normal-resting);
          color: var(--ha-color-on-disabled-normal);
        }
        :host([appearance~="plain"])
          .button:not(.disabled):not(.loading):active {
          background-color: var(--button-color-fill-quiet-active);
        }

        :host([appearance~="accent"]) .button {
          background-color: var(
            --wa-color-fill-loud,
            var(--wa-color-neutral-fill-loud)
          );
        }
        :host([appearance~="accent"])
          .button:not(.disabled):not(.loading):active {
          background-color: var(--button-color-fill-loud-active);
        }
        :host([appearance~="accent"]) .button.disabled {
          background-color: var(--ha-color-fill-disabled-loud-resting);
          color: var(--ha-color-on-disabled-loud);
        }

        :host([loading]) {
          pointer-events: none;
        }

        .button.disabled {
          opacity: 1;
        }

        slot[name="start"]::slotted(*) {
          margin-inline-end: var(--ha-space-1);
        }
        slot[name="end"]::slotted(*) {
          margin-inline-start: var(--ha-space-1);
        }

        .button.has-start {
          padding-inline-start: var(--ha-space-2);
        }
        .button.has-end {
          padding-inline-end: var(--ha-space-2);
        }

        .label {
          overflow: var(--ha-button-label-overflow, hidden);
          text-overflow: ellipsis;
          padding: var(--ha-space-1) 0;
        }
      `]}};r([mb({attribute:"aria-pressed"})],ir.prototype,"ariaPressed",2),ir=r([ub("ha-button")],ir)});import{ContextEvent as hb}from"@lit/context";var Es,fb,g,L=d(()=>{Es=class{constructor(n,e,t,o=!0){this._host=n;this._context=e;this._assign=t;this._subscribe=o;this._callback=(n,e)=>{this._unsubscribe&&this._unsubscribe!==e&&this._unsubscribe(),this._subscribe?this._unsubscribe=e:(e?.(),this._unsubscribe=void 0),this._assign(n)};this._host.addController(this)}hostConnected(){this._host.dispatchEvent(new hb(this._context,this._host,this._callback,this._subscribe))}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}},fb=({context:i,subscribe:n=!1})=>(e,t)=>{if(typeof t=="object")throw new Error("This decorator does not support this compilation type.");e.constructor.addInitializer(o=>{new Es(o,i,a=>{o[t]=a},n)})},g=fb});var p,v=d(()=>{p=(i,n,e,t)=>{t=t||{},e=e??{};let o=new Event(n,{bubbles:t.bubbles===void 0?!0:t.bubbles,cancelable:!!t.cancelable,composed:t.composed===void 0?!0:t.composed});return o.detail=e,i.dispatchEvent(o),o}});var wi,gb,Mr=d(()=>{wi=(i,n)=>gb(i.attributes,n),gb=(i,n)=>(i.supported_features&n)!==0});var kn,ws=d(()=>{kn=(i,n="_")=>{let e="\xE0\xE1\xE2\xE4\xE6\xE3\xE5\u0101\u0103\u0105\u0430\u0431\xE7\u0107\u010D\u0111\u010F\u0434\xE8\xE9\xEA\xEB\u0113\u0117\u0119\u011B\u0435\u0451\u044D\u0444\u011F\u01F5\u0433\u1E27\xEE\xEF\xED\u012B\u012F\xEC\u0131\u0130\u0438\u0439\u043A\u0142\u043B\u1E3F\u043C\xF1\u0144\u01F9\u0148\u043D\xF4\xF6\xF2\xF3\u0153\xF8\u014D\xF5\u0151\u043E\u1E55\u043F\u0155\u0159\u0440\xDF\u015B\u0161\u015F\u0219\u0441\u0165\u021B\u0442\xFB\xFC\xF9\xFA\u016B\u01D8\u016F\u0171\u0173\u0443\u0432\u1E83\u1E8D\xFF\xFD\u044B\u017E\u017A\u017C\u0437\xB7",t=`aaaaaaaaaaabcccdddeeeeeeeeeeefggghiiiiiiiiijkllmmnnnnnoooooooooopprrrsssssstttuuuuuuuuuuvwxyyyzzzz${n}`,o=new RegExp(e.split("").join("|"),"g"),a={\u0436:"zh",\u0445:"kh",\u0446:"ts",\u0447:"ch",\u0448:"sh",\u0449:"shch",\u044E:"iu",\u044F:"ia"},s;return i===""?s="":(s=i.toString().toLowerCase().replace(o,l=>t.charAt(e.indexOf(l))).replace(/[а-я]/g,l=>a[l]||"").replace(/(\d),(?=\d)/g,"$1").replace(/[^a-z0-9]+/g,n).replace(new RegExp(`(${n})\\1+`,"g"),"$1").replace(new RegExp(`^${n}+`),"").replace(new RegExp(`${n}+$`),""),s===""&&(s="unknown")),s}});var Pc,Nc=d(()=>{Pc=async(i,n,e,t,o,...a)=>{let s=t[i];s||(s=t[i]={});let l=s[o];if(l)return l;let c=e(t,o,...a);return s[o]=c,c.then(()=>setTimeout(()=>{s[o]=void 0},n),()=>{s[o]=void 0}),c}});var bb,Vc,Uc=d(()=>{bb=()=>!1,Vc=i=>bb()?new URL(i,"").toString():i});var Si,Hc,So=d(()=>{Si=window.externalAppV2||window.externalApp||window.webkit?.messageHandlers?.getExternalAuth||location.search.includes("external_auth=1"),Hc=window.externalApp||window.externalAppV2});var yb,Bc,Wc=d(()=>{Uc();So();yb=1e4,Bc=(i,n="")=>{let e=document.createElement("a");e.target="_blank",e.href=Vc(i),e.download=n,e.style.display="none",document.body.appendChild(e),e.dispatchEvent(new MouseEvent("click")),document.body.removeChild(e),i.startsWith("blob:")&&(Hc?setTimeout(()=>URL.revokeObjectURL(i),yb):URL.revokeObjectURL(i))}});var qc,jc=d(()=>{qc=(i,n)=>i.callWS({type:"auth/sign_path",path:n})});var ke,di,Kc,Gc,Ss=d(()=>{ke="web_rtc",di="mjpeg",Kc=({supportedTypes:i,hlsStreams:n,webRtcStreams:e})=>{if(!i)return[];if(i.length===0)return[{type:di,visible:!0}];if(i.length===1)return i[0]==="hls"&&n?.hasVideo===!1||i[0]===ke&&e?.hasVideo===!1?[{type:di,visible:!0}]:[{type:i[0],visible:!0}];let t=n?.hasVideo===!1;return e?.hasVideo?[{type:ke,visible:!0}]:e?.hasVideo===!1?t?[{type:di,visible:!0}]:[{type:"hls",visible:!0}]:t?[{type:ke,visible:!0}]:[{type:"hls",visible:!0},{type:ke,visible:!1}]},Gc=(i,n,e,t)=>{let o=i.find(c=>c.visible);if(!o)return{connecting:!0,hasAudio:!1};let a=i.find(c=>!c.visible),s=o.type==="hls"?e:o.type===ke?t:void 0,l=!n.has(o.type);return{type:o.type,connecting:l,upgrading:a&&!l?a.type:void 0,hasAudio:!l&&(s?.hasAudio??!1)}}});var Yc=d(()=>{});var Cs,Zc,Xc,vb,Qc,Jc,ed,Ts,td,id,rr=d(()=>{ws();Nc();Wc();jc();Ss();Yc();Cs=(i,n,e)=>`${i}&width=${n}&height=${e}`,Zc=i=>i.attributes.access_token?`/api/camera_proxy_stream/${i.entity_id}?token=${i.attributes.access_token}`:void 0,Xc=async(i,n,e,t)=>{let o=await Pc("_cameraTmbUrl",9e3,vb,i,n);return Cs(o,e,t)},vb=async(i,n)=>{let e=await qc(i,`/api/camera_proxy/${n}`);return i.hassUrl(e.path)},Qc=async(i,n)=>{let e=await i.callApiRaw("GET",`camera_proxy/${n}`);if(!e)throw new Error("No response from API");let o=e.headers.get("content-type")==="image/png"?"png":"jpg",a=new Date().toLocaleString(),s=`snapshot_${kn(n)}_${a}.${o}`,l=await e.blob(),c=window.URL.createObjectURL(l);Bc(c,s)},Jc=async(i,n,e)=>{let t={type:"camera/stream",entity_id:n};e&&(t.format=e);let o=await i.callWS(t);return o.url=i.hassUrl(o.url),o},ed=(i,n,e,t)=>i.connection.subscribeMessage(t,{type:"camera/webrtc/offer",entity_id:n,offer:e}),Ts=(i,n,e,t)=>i.callWS({type:"camera/webrtc/candidate",entity_id:n,session_id:e,candidate:t}),td=async(i,n)=>i.callWS({type:"camera/capabilities",entity_id:n}),id=async(i,n)=>i.callWS({type:"camera/webrtc/get_client_config",entity_id:n})});import{createContext as M}from"@lit/context";var Ci,Ft,pD,I,fe,Ie,Ti,re,Rr,To,rd,uD,mD,hD,fD,In,gD,bD,yD,_D,vD,xD,ED,wD,SD,CD,TD,kD,ID,DD,$D,AD,od,F=d(()=>{v();Ci=M("hassRegistries"),Ft=M("states"),pD=M("services"),I=M("hassInternationalization"),fe=M("hassApi"),Ie=M("hassConnection"),Ti=M("hassUi"),re=M("hassConfig"),Rr=M("hassFormatters"),To=M("entities"),rd=M("devices"),uD=M("areas"),mD=M("floors"),hD=M("narrowViewport"),fD=M("reducedMotion"),In=M("brandsAccessToken"),gD=M("labels"),bD=M("extendedEntities"),yD=M("configEntries"),_D=M("manifests"),vD=M("triggerDescriptions"),xD=M("conditionDescriptions"),ED=M("connection"),wD=M("localize"),SD=M("locale"),CD=M("config"),TD=M("themes"),kD=M("selectedTheme"),ID=M("user"),DD=M("userData"),$D=M("panels"),AD=M("auth"),od=M("related")});var Dn,ks=d(()=>{Dn=i=>(n,e)=>i.includes(n,e)});var De,ko,Is,xb,FD,pi=d(()=>{ks();De="unavailable",ko="unknown",Is="off",xb=[De,ko,Is],FD=Dn(xb)});import{css as Eb,LitElement as wb,nothing as nd,svg as Ds}from"lit";import{customElement as Sb,property as $s}from"lit/decorators.js";var ki,ee=d(()=>{ki=class extends wb{render(){return Ds`
    <svg
      viewBox=${this.viewBox||"0 0 24 24"}
      preserveAspectRatio="xMidYMid meet"
      focusable="false"
      role="img"
      aria-hidden="true"
    >
      <g>
        ${this.path?Ds`<path class="primary-path" d=${this.path}></path>`:nd}
        ${this.secondaryPath?Ds`<path class="secondary-path" d=${this.secondaryPath}></path>`:nd}
      </g>
    </svg>`}};ki.styles=Eb`
    :host {
      display: var(--ha-icon-display, inline-flex);
      align-items: center;
      justify-content: center;
      position: relative;
      vertical-align: middle;
      fill: var(--icon-primary-color, currentcolor);
      width: var(--mdc-icon-size, 24px);
      height: var(--mdc-icon-size, 24px);
    }
    svg {
      width: 100%;
      height: 100%;
      pointer-events: none;
      display: block;
    }
    path.primary-path {
      opacity: var(--icon-primary-opactity, 1);
    }
    path.secondary-path {
      fill: var(--icon-secondary-color, currentcolor);
      opacity: var(--icon-secondary-opactity, 0.5);
    }
  `,r([$s()],ki.prototype,"path",2),r([$s({attribute:!1})],ki.prototype,"secondaryPath",2),r([$s({attribute:!1})],ki.prototype,"viewBox",2),ki=r([Sb("ha-svg-icon")],ki)});var Ii,$n=d(()=>{Ii=(i,n)=>i&&i.components.includes(n)});function x(i){return i==null||Array.isArray(i)?i:[i]}var ge=d(()=>{});function xe(i){return(n,e)=>{if(typeof e=="object")throw new Error("This decorator does not support this compilation type.");let t=String(e),o=n;if(o._transformers){if(!o.hasOwnProperty("_transformers")){let l=o._transformers;o._transformers=new Map,l.forEach((c,u)=>o._transformers.set(u,c))}}else{o._transformers=new Map,o._watching=new Map;let l=o.willUpdate;o.willUpdate=function(c){l.call(this,c);let u=new Set;c.forEach((m,f)=>{let b=this._watching.get(f);b!==void 0&&b.forEach(R=>u.add(R))}),u.forEach(m=>{this[m]=this[`__original_${String(m)}`]})}}o._transformers.set(e,i.transformer),i.watch&&i.watch.forEach(l=>{let c=o._watching.get(l);c||(c=new Set,o._watching.set(l,c)),c.add(e)});let a=Object.getOwnPropertyDescriptor(n,e),s;if(a===void 0)s={get(){return this[`__transform_${t}`]},set(l){let c=this[`__transform_${t}`],u=this._transformers.get(t);u?this[`__transform_${t}`]=u.call(this,l):this[`__transform_${t}`]=l,this[`__original_${t}`]=l,this.requestUpdate(t,c)},configurable:!0,enumerable:!0};else{let l=a.set;s={...a,set(c){let u=this[`__transform_${t}`],m=this._transformers.get(t);m?this[`__transform_${t}`]=m.call(this,c):this[`__transform_${t}`]=c,this[`__original_${t}`]=c,this.requestUpdate(t,u),l?.call(this,c)}}}Object.defineProperty(n,e,s)}}var Di=d(()=>{});var ad,$b,sd,ld,cd,An,B,He=d(()=>{F();ge();L();Di();ad=(i,n)=>{let e=i;for(let t of n){if(e==null)return;e=e[t]}return e},$b=(i,n)=>{if(!i)return n;let e=Object.keys(n);if(Object.keys(i).length!==e.length)return n;for(let t of e)if(i[t]!==n[t])return n;return i},sd=i=>g({context:i,subscribe:!0}),ld=(i,n,e)=>{let t=xe({transformer:function(a){return e.call(this,a)},watch:n?[n]:[]}),o=sd(i);return(a,s)=>{t(a,s),o(a,s)}},cd=i=>ld(Ft,i.entityIdPath[0],function(n){let e=ad(this,i.entityIdPath);return typeof e=="string"?n?.[e]:void 0}),An=i=>{let n=i.entityIdPath[0],e=function(t){let o=x(ad(this,i.entityIdPath));if(!o||!t)return;let a={};for(let s of o){if(typeof s!="string")continue;let l=t[s];l!==void 0&&(a[s]=l)}return a};return(t,o)=>{let a=String(o),s=xe({transformer:function(c){let u=e.call(this,c);if(u===void 0)return;let m=this[`__transform_${a}`];return $b(m,u)},watch:n?[n]:[]}),l=sd(Ft);s(t,o),l(t,o)}},B=()=>ld(I,void 0,({localize:i})=>i)});var Ab,Gt,Lr=d(()=>{Ab=i=>{requestAnimationFrame(()=>setTimeout(i,0))},Gt=()=>new Promise(i=>{Ab(i)})});function fd(i){let n=String(i||"");return Mb.test(n)?"rtl":Rb.test(n)?"ltr":"neutral"}var md,hd,Mb,Rb,gd=d(()=>{md="\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC",hd="A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\u02B8\u0300-\u0590\u0800-\u1FFF\u200E\u2C00-\uFB1C\uFE00-\uFE6F\uFEFD-\uFFFF",Mb=new RegExp(`^[^${hd}]*[${md}]`),Rb=new RegExp(`^[^${md}]*[${hd}]`)});import{css as Lb,html as Rs,LitElement as Fb}from"lit";import{customElement as Ob,property as Ot}from"lit/decorators.js";import{ifDefined as zb}from"lit/directives/if-defined.js";var Ee,Xe=d(()=>{ct();ee();Ee=class extends Fb{constructor(){super(...arguments);this.disabled=!1;this.hideTitle=!1;this.selected=!1}render(){return Rs`
      <ha-button
        appearance="plain"
        variant="neutral"
        .accessibleLabel=${this.label??""}
        .title=${this.hideTitle?"":this.label??""}
        aria-haspopup=${zb(this.ariaHasPopup)}
        .ariaPressed=${this.ariaPressed??null}
        .disabled=${this.disabled}
        .iconTag=${this.path?"ha-svg-icon":"span"}
        .href=${this.href}
        .target=${this.target}
        .rel=${this.rel}
        .download=${this.download}
      >
        ${this.path?Rs`<ha-svg-icon
                aria-hidden="true"
                .path=${this.path}
              ></ha-svg-icon>`:Rs`<span><slot></slot></span>`}
      </ha-button>
    `}};Ee.shadowRootOptions={mode:"open",delegatesFocus:!0},Ee.styles=Lb`
    :host {
      display: inline-block;
      outline: none;
      --ha-button-height: var(--ha-icon-button-size, 48px);
      background: var(--ha-icon-button-background);
      border: var(--ha-icon-button-border);
      border-radius: var(--ha-icon-button-border-radius);
    }
    ha-button {
      position: relative;
      isolation: isolate;
      --wa-form-control-padding-inline: var(
        --ha-icon-button-padding-inline,
        --ha-space-2
      );
      --wa-color-on-normal: currentColor;
      --wa-color-fill-quiet: transparent;
      --ha-button-label-overflow: visible;
      --ha-button-border-radius: var(--ha-icon-button-border-radius, 50%);
    }
    ha-button::after {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: var(--ha-icon-button-border-radius, 50%);
      background-color: currentColor;
      opacity: 0;
      pointer-events: none;
    }
    ha-button::part(base) {
      width: var(--wa-form-control-height);
      aspect-ratio: 1;
      outline-offset: -4px;
    }
    ha-button::part(label) {
      display: flex;
    }
    :host([selected]) ha-button::after {
      opacity: 0.1;
    }

    @media (hover: hover) {
      :host(:hover:not([disabled])) ha-button::after {
        opacity: 0.1;
      }
    }
  `,r([Ot({type:Boolean,reflect:!0})],Ee.prototype,"disabled",2),r([Ot({type:String})],Ee.prototype,"path",2),r([Ot({type:String})],Ee.prototype,"label",2),r([Ot({type:String,attribute:"aria-haspopup"})],Ee.prototype,"ariaHasPopup",2),r([Ot({attribute:!1})],Ee.prototype,"ariaPressed",2),r([Ot({attribute:"hide-title",type:Boolean})],Ee.prototype,"hideTitle",2),r([Ot({type:Boolean,reflect:!0})],Ee.prototype,"selected",2),r([Ot()],Ee.prototype,"href",2),r([Ot()],Ee.prototype,"target",2),r([Ot()],Ee.prototype,"rel",2),r([Ot()],Ee.prototype,"download",2),Ee=r([Ob("ha-icon-button")],Ee)});import{mdiAlertCircleOutline as Pb,mdiAlertOutline as Nb,mdiCheckboxMarkedCircleOutline as Vb,mdiClose as Ub,mdiInformationOutline as Hb}from"@mdi/js";import{css as Bb,html as Ls,LitElement as Wb,nothing as bd}from"lit";import{customElement as qb,property as Ln,state as jb}from"lit/decorators.js";import{classMap as yd}from"lit/directives/class-map.js";var Kb,Yt,$i=d(()=>{gd();He();v();Xe();ee();Kb={info:Hb,warning:Nb,error:Pb,success:Vb},Yt=class extends Wb{constructor(){super(...arguments);this.title="";this.alertType="info";this.dismissable=!1;this.narrow=!1}render(){return Ls`
      <div
        class="issue-type ${yd({[this.alertType]:!0,ltr:fd(this.title)!=="rtl"})}"
        role="alert"
      >
        <div class="icon ${this.title?"":"no-title"}">
          <slot name="icon">
            <ha-svg-icon .path=${Kb[this.alertType]}></ha-svg-icon>
          </slot>
        </div>
        <div class=${yd({content:!0,narrow:this.narrow})}>
          <div class="main-content">
            ${this.title?Ls`<div class="title">${this.title}</div>`:bd}
            <slot></slot>
          </div>
          <div class="action">
            <slot name="action">
              ${this.dismissable?Ls`<ha-icon-button
                      @click=${this._dismissClicked}
                      .label=${this._localize?.("ui.common.dismiss_alert")}
                      .path=${Ub}
                    ></ha-icon-button>`:bd}
            </slot>
          </div>
        </div>
      </div>
    `}_dismissClicked(){p(this,"alert-dismissed-clicked")}};Yt.styles=Bb`
    .issue-type {
      position: relative;
      padding: var(--ha-alert-padding, 8px);
      display: flex;
    }
    .icon {
      height: var(--ha-alert-icon-size, 24px);
      width: var(--ha-alert-icon-size, 24px);
    }
    .issue-type::after {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      opacity: 0.12;
      pointer-events: none;
      content: "";
      border-radius: var(--ha-border-radius-sm);
    }
    .icon.no-title {
      align-self: center;
    }
    .content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      text-align: var(--float-start);
    }
    .content.narrow {
      flex-direction: column;
      align-items: flex-end;
    }
    .action {
      z-index: 1;
      width: min-content;
      --mdc-theme-primary: var(--primary-text-color);
    }
    .main-content {
      overflow-wrap: anywhere;
      word-break: break-word;
      line-height: normal;
      margin-left: 8px;
      margin-right: 0;
      margin-inline-start: 8px;
      margin-inline-end: 8px;
    }
    .title {
      margin-top: 2px;
      font-weight: var(--ha-font-weight-bold);
    }
    .action ha-icon-button {
      --mdc-theme-primary: var(--primary-text-color);
      --ha-icon-button-size: 36px;
    }
    .issue-type.info > .icon {
      color: var(--info-color);
    }
    .issue-type.info::after {
      background-color: var(--info-color);
    }

    .issue-type.warning > .icon {
      color: var(--warning-color);
    }
    .issue-type.warning::after {
      background-color: var(--warning-color);
    }

    .issue-type.error > .icon {
      color: var(--error-color);
    }
    .issue-type.error::after {
      background-color: var(--error-color);
    }

    .issue-type.success > .icon {
      color: var(--success-color);
    }
    .issue-type.success::after {
      background-color: var(--success-color);
    }
    :host ::slotted(ul) {
      margin: 0;
      padding-inline-start: 20px;
    }
    .ltr {
      direction: ltr;
    }
  `,r([Ln()],Yt.prototype,"title",2),r([Ln({attribute:"alert-type"})],Yt.prototype,"alertType",2),r([Ln({type:Boolean})],Yt.prototype,"dismissable",2),r([jb(),B()],Yt.prototype,"_localize",2),r([Ln({type:Boolean})],Yt.prototype,"narrow",2),Yt=r([qb("ha-alert")],Yt)});var y=cb(()=>{});var zt,Or=d(()=>{v();zt=(i,n)=>p(i,"hass-notification",n)});import kd from"@home-assistant/webawesome/dist/components/dropdown/dropdown.js";import{css as $y}from"lit";import{customElement as Ay,property as Id}from"lit/decorators.js";var Pr,zn=d(()=>{Pr=class extends kd{constructor(){super(...arguments);this.dropdownTag="ha-dropdown";this.dropdownItemTag="ha-dropdown-item"}get anchorElement(){return this.popup?.anchor}set anchorElement(e){this.popup&&(this.popup.anchor&&this.popup.anchor.localName==="ha-icon-button"&&(this.popup.anchor.selected=!1),this.popup.anchor=e)}getTrigger(){return this.anchorElement?this.anchorElement:super.getTrigger()}async showMenu(){await super.showMenu();let e=this.getTrigger();e&&e.localName==="ha-icon-button"&&(e.selected=!0)}async hideMenu(){let e=this.getTrigger();e&&e.localName==="ha-icon-button"&&(e.selected=!1),await super.hideMenu()}static get styles(){return[kd.styles,$y`
        :host {
          font-size: var(--ha-dropdown-font-size, var(--ha-font-size-m));
          --wa-color-surface-raised: var(
            --card-background-color,
            var(--ha-dialog-surface-background, var(--mdc-theme-surface, #fff)),
          );
        }

        #menu {
          padding: var(--ha-space-1);
          --auto-size-available-width: calc(
            var(--safe-width, 100vw) - var(--ha-space-5)
          );
        }
        wa-popup::part(popup) {
          z-index: 200;
        }

        /* The auto size ignores safe areas, so a long menu could end up
           behind the Android navigation bar or the notch. */
        wa-popup[data-current-placement^="bottom"] #menu {
          max-height: calc(
            var(--auto-size-available-height) - var(
                --safe-area-inset-bottom,
                0px
              )
          ) !important;
        }
        wa-popup[data-current-placement^="top"] #menu {
          max-height: calc(
            var(--auto-size-available-height) - var(--safe-area-inset-top, 0px)
          ) !important;
        }
      `]}};r([Id({attribute:!1})],Pr.prototype,"dropdownTag",2),r([Id({attribute:!1})],Pr.prototype,"dropdownItemTag",2),Pr=r([Ay("ha-dropdown")],Pr)});import Dd from"@home-assistant/webawesome/dist/components/dropdown-item/dropdown-item.js";import"@home-assistant/webawesome/dist/components/icon/icon.js";import{mdiCheckboxBlankOutline as My,mdiCheckboxMarked as Ry,mdiMinusBox as Ly}from"@mdi/js";import{css as Fy,html as Oy}from"lit";import{customElement as zy,property as $d}from"lit/decorators.js";var Nr,Ao=d(()=>{ee();Nr=class extends Dd{constructor(){super(...arguments);this.selected=!1;this.indeterminate=!1}updated(e){super.updated(e),this.type==="checkbox"&&(e.has("checked")||e.has("indeterminate")||e.has("type"))&&this.setAttribute("aria-checked",this.indeterminate?"mixed":this.checked?"true":"false")}renderCheckboxIcon(){return Oy`
      <ha-svg-icon
        id="check"
        part="checkmark"
        class=${this.checked||this.indeterminate?"checked":""}
        .path=${this.indeterminate?Ly:this.checked?Ry:My}
      ></ha-svg-icon>
    `}static get styles(){return[Dd.styles,Fy`
        :host {
          min-height: var(--ha-space-10);
          overflow-wrap: break-word;
        }

        #check {
          visibility: visible;
          flex-shrink: 0;
          color: var(--ha-color-border-neutral-normal);
        }

        #check.checked {
          color: var(--ha-color-fill-primary-loud-resting);
        }

        #icon ::slotted(*) {
          color: var(--ha-color-on-neutral-normal);
        }

        :host([variant="danger"]) #icon ::slotted(*) {
          color: var(--ha-color-on-danger-quiet);
        }

        :host([selected]) {
          font-weight: var(--ha-font-weight-medium);
          color: var(--primary-color);
          background-color: var(--ha-color-fill-primary-quiet-resting);
          --icon-primary-color: var(--primary-color);
        }
        :host([selected]:hover) {
          background-color: var(--ha-color-fill-primary-quiet-hover);
        }

        /* Long submenus, like the label list on a phone, scroll instead of
           running off the screen. */
        #submenu[popover] {
          max-height: calc(100dvh - var(--ha-space-4));
          overflow-y: auto;
        }
      `]}};r([$d({type:Boolean,reflect:!0})],Nr.prototype,"selected",2),r([$d({type:Boolean})],Nr.prototype,"indeterminate",2),Nr=r([zy("ha-dropdown-item")],Nr)});import{noChange as Py}from"lit";import{Directive as Ny,directive as Vy,PartType as Uy}from"lit/directive.js";var ui,Mo=d(()=>{ui=Vy(class extends Ny{constructor(i){if(super(i),i.type!==Uy.CHILD)throw new Error("dynamicElementDirective can only be used in content bindings")}update(i,[n,e]){return this._element&&this._element.localName===n?(e&&Object.entries(e).forEach(([t,o])=>{this._element[t]=o}),Py):this.render(n,e)}render(i,n){return this._element=document.createElement(i),n&&Object.entries(n).forEach(([e,t])=>{this._element[e]=t}),this._element}})});var C,de=d(()=>{C=i=>i.substring(0,i.indexOf("."))});var $e,Xt=d(()=>{de();$e=i=>C(i.entity_id)});var Hy,Pn,Ns=d(()=>{ks();Hy=["input_boolean","input_button","input_text","input_number","input_datetime","input_select","counter","timer","schedule"],Pn=Dn(Hy)});var Ad,Nn,X,nr,Vs,By,Wy,cA,dA,Md,pA,uA,Rd=d(()=>{Ad="(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])",Nn=`(?:${Ad}\\.){3}${Ad}`,X="[0-9a-fA-F]{1,4}",nr=`(?:${X}:${X}|${Nn})`,Vs=`(?:${[`(?:${X}:){6}${nr}`,`::(?:${X}:){5}${nr}`,`(?:${X})?::(?:${X}:){4}${nr}`,`(?:(?:${X}:){0,1}${X})?::(?:${X}:){3}${nr}`,`(?:(?:${X}:){0,2}${X})?::(?:${X}:){2}${nr}`,`(?:(?:${X}:){0,3}${X})?::${X}:${nr}`,`(?:(?:${X}:){0,4}${X})?::${nr}`,`(?:(?:${X}:){0,5}${X})?::${X}`,`(?:(?:${X}:){0,6}${X})?::`].join("|")})`,By="(?:3[0-2]|[12]?[0-9])",Wy="(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])",cA=`${Nn}|${Vs}`,dA=`${Nn}(?:/${By})?|${Vs}(?:/${Wy})?`,Md=i=>new RegExp(`^(?:${i})$`),pA=Md(Nn),uA=Md(Vs)});import Ld from"memoize-one";var bA,qy,jy,ut,mi=d(()=>{Rd();bA=Ld(i=>new Intl.Collator(i,{numeric:!0})),qy=Ld(i=>new Intl.Collator(i,{sensitivity:"accent",numeric:!0})),jy=(i,n)=>i<n?-1:i>n?1:0,ut=(i,n,e=void 0)=>Intl?.Collator?qy(e).compare(i,n):jy(i.toLowerCase(),n.toLowerCase())});var Ro,Lo=d(()=>{Ro=(i,n,e=!1)=>{let t,o,a=(...s)=>{let l=e&&!t;t&&(o=s),clearTimeout(t),t=window.setTimeout(()=>{t=void 0,o?(i(...o),o=void 0):e||i(...s)},n),l&&i(...s)};return a.cancel=()=>{clearTimeout(t),t=void 0,o=void 0},a}});import{createCollection as xA}from"home-assistant-js-websocket";var Fd=d(()=>{Lo()});var Us,Od,zd,Fo,Vr=d(()=>{mi();Fd();Us=new WeakMap,Od=(i,n)=>{let e=Us.get(i);return e||(e=n({type:"config/device_registry/list_composite_splits"}).catch(t=>{throw Us.delete(i),t}),Us.set(i,e)),e},zd=i=>{let n={};for(let e of i)e.device_id&&(e.device_id in n||(n[e.device_id]=[]),n[e.device_id].push(e));return n},Fo=(i,n,e)=>{let t={};for(let o of i)!o.platform||o.device_id===null||(t[o.device_id]=t[o.device_id]||new Set,t[o.device_id].add(o.platform));if(n&&e)for(let o of n)for(let a of o.config_entries){let s=e.find(l=>l.entry_id===a);s?.domain&&(t[o.id]=t[o.id]||new Set,t[o.id].add(s.domain))}return t}});var Ky,Oo,Vn=d(()=>{Ky=/^(\w+)\.(\w+)$/,Oo=i=>Ky.test(i)});var Pd=d(()=>{ge();Vn()});import OA from"deep-clone-simple";var Nd,Vd,Ud,Hs,Gy,Un,Hd,Bd,Wd,Ur=d(()=>{ge();Xt();Mr();Ns();Vr();Pd();Nd=i=>i?.mode??(i?.allow_negative?"signed":"positive"),Vd=i=>({enableDay:!!i?.enable_day,enableSecond:i?.enable_second??!0,enableMillisecond:!!i?.enable_millisecond}),Ud=(i,n)=>{let e=Object.values(i)[0];if(!e?.context)return;let t={};for(let[o,a]of Object.entries(e.context))t[o]=n?.[a];return t},Hs=(i,n,e)=>{let{manufacturer:t,model:o,model_id:a,integration:s}=i;return!(t&&n.manufacturer!==t||o&&n.model!==o||a&&n.model_id!==a||s&&e&&!e?.[n.id]?.has(s))},Gy=(i,n)=>{for(let[e,t]of Object.entries(n)){let o=i.attributes[e];if(o==null)return!1;let a=Array.isArray(o)?o:[o];if(!t.some(l=>x(l).every(c=>a.includes(c))))return!1}return!0},Un=(i,n,e,t,o,a)=>{let{domain:s,device_class:l,supported_features:c,unit_of_measurement:u,capabilities:m,integration:f,device:h}=i;if(s){let b=$e(n);if(Array.isArray(s)?!s.includes(b):b!==s)return!1}if(l){let b=n.attributes.device_class;if(b&&Array.isArray(l)?!l.includes(b):b!==l)return!1}if(c&&!x(c).some(b=>wi(n,b)))return!1;if(u){let b=n.attributes.unit_of_measurement;if(!b||(Array.isArray(u)?!u.includes(b):b!==u))return!1}if(m&&!Gy(n,m))return!1;if(h){if(!t||!o)return!1;let b=t[n.entity_id]?.device_id;if(!b)return!1;let R=o[b];if(!R||!Hs(h,R,a))return!1}return!(f&&(t?.[n.entity_id]?.platform??e?.[n.entity_id]?.domain)!==f)},Hd=i=>{if(!i.entity)return{entity:null};if("filter"in i.entity)return i;let{domain:n,integration:e,device_class:t,...o}=i.entity;return n||e||t?{entity:{...o,filter:{domain:n,integration:e,device_class:t}}}:{entity:o}},Bd=i=>{if(!i.device)return{device:null};if("filter"in i.device)return i;let{integration:n,manufacturer:e,model:t,...o}=i.device;return n||e||t?{device:{...o,filter:{integration:n,manufacturer:e,model:t}}}:{device:o}},Wd=i=>{let n;if("target"in i)n=x(i.target?.entity);else if("entity"in i){if(i.entity?.include_entities)return;n=x(i.entity?.filter)}if(!n)return;let e=n.flatMap(t=>!t.integration&&!t.device_class&&!t.supported_features&&!t.capabilities&&!t.device&&t.domain?x(t.domain).filter(o=>Pn(o)):[]);return[...new Set(e)]}});import{property as wt}from"lit/decorators.js";var Hn,Bs=d(()=>{Hn=i=>{class n extends i{constructor(){super(...arguments);this.disabled=!1;this.required=!1;this.unknown=!1;this.hideClearIcon=!1}}return r([wt({type:Boolean})],n.prototype,"disabled",2),r([wt({type:Boolean})],n.prototype,"required",2),r([wt()],n.prototype,"icon",2),r([wt()],n.prototype,"image",2),r([wt()],n.prototype,"label",2),r([wt()],n.prototype,"placeholder",2),r([wt()],n.prototype,"helper",2),r([wt()],n.prototype,"value",2),r([wt({type:Boolean,reflect:!0})],n.prototype,"unknown",2),r([wt({attribute:"unknown-item-text"})],n.prototype,"unknownItemText",2),r([wt({attribute:"hide-clear-icon",type:Boolean})],n.prototype,"hideClearIcon",2),r([wt({attribute:!1})],n.prototype,"valueRenderer",2),n}});var Bn,Ws=d(()=>{Bn=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)});var Hr,Wn=d(()=>{Ws();Hr=i=>!!i&&Bn});var Yy,Zy,qd,jd=d(()=>{Yy=new Set(["ha-control-slider","ha-slider","ha-control-switch","ha-control-circular-slider","ha-state-control-cover","ha-hs-color-picker","ha-map","ha-chart-base","ha-more-info-control-select-container","ha-filter-chip","notification-manager"]),Zy=new Set(["volume-slider-container","forecast","camera-player-zoomed"]),qd=(i,n)=>{for(let e of i){if(e===n)return!1;if(e instanceof HTMLElement&&(e.scrollTop>0||Yy.has(e.localName)||Array.from(e.classList).some(t=>Zy.has(t))))return!0}return!1}});var qs,Xy,Ri,js=d(()=>{qs=[],Xy=new Set,Ri=(i,n)=>{if(n&&!i.isConnected)return;let e=qs.indexOf(i);e===-1&&!n||(e!==-1&&qs.splice(e,1),n&&qs.push(i),Xy.forEach(t=>t()))}});var qn,Kd=d(()=>{qn=class{constructor(n={}){this._startY=0;this._delta=0;this._startTime=0;this._lastY=0;this._lastTime=0;this._velocityThreshold=n.velocitySwipeThreshold??.5,this._movementTimeThreshold=n.movementTimeThreshold??100}start(n){let e=Date.now();this._startY=n,this._startTime=e,this._lastY=n,this._lastTime=e,this._delta=0}move(n){let e=Date.now();return this._delta=this._startY-n,this._lastY=n,this._lastTime=e,this._delta}end(){let n=this.getVelocity(),e=Math.abs(n)>this._velocityThreshold;return{velocity:n,delta:this._delta,isSwipe:e,isDownwardSwipe:n>0}}getDelta(){return this._delta}getVelocity(){if(Date.now()-this._lastTime>=this._movementTimeThreshold)return 0;let t=this._lastTime-this._startTime;return t>0?(this._lastY-this._startY)/t:0}reset(){this._startY=0,this._delta=0,this._startTime=0,this._lastY=0,this._lastTime=0}}});import{ResizeController as Qy}from"@lit-labs/observers/resize-controller.js";import{css as Jy,html as e_}from"lit";import{classMap as Gd}from"lit/directives/class-map.js";import{state as Yd}from"lit/decorators.js";var t_,Li,zo=d(()=>{t_=i=>i===void 0?[]:Array.isArray(i)?i:[i],Li=i=>{let e=class e extends i{constructor(){super(...arguments);this._contentScrolled=!1;this._contentScrollable=!1;this._onScroll=a=>{let s=a.currentTarget;this._contentScrolled=(s.scrollTop??0)>this.scrollFadeThreshold,this._updateScrollableState(s)};this._resize=new Qy(this,{target:null,callback:a=>{let s=a[0]?.target;s&&this._updateScrollableState(s)}});this.scrollFadeSafeAreaPadding=4;this.scrollFadeThreshold=4}static{this.DEFAULT_SCROLLABLE_ELEMENT=null}get scrollableElement(){return e.DEFAULT_SCROLLABLE_ELEMENT}firstUpdated(a){super.firstUpdated?.(a),this.scrollableElement&&this._updateScrollableState(this.scrollableElement),this._attachScrollableElement()}updated(a){super.updated?.(a),this._attachScrollableElement()}disconnectedCallback(){this._detachScrollableElement(),this._contentScrolled=!1,this._contentScrollable=!1,super.disconnectedCallback()}renderScrollableFades(a=!1){return e_`
        <div
          class=${Gd({"fade-top":!0,rounded:a,visible:this._contentScrolled})}
        ></div>
        <div
          class=${Gd({"fade-bottom":!0,rounded:a,visible:this._contentScrollable})}
        ></div>
      `}static get styles(){let a=Object.getPrototypeOf(this);return[...t_(a?.styles??[]),Jy`
          .fade-top,
          .fade-bottom {
            position: absolute;
            left: 0;
            right: 0;
            height: var(--ha-space-2);
            pointer-events: none;
            transition: opacity 180ms ease-in-out;
            border-radius: var(--ha-border-radius-square);
            opacity: 0;
            background: linear-gradient(
              to bottom,
              var(--ha-color-shadow-scrollable-fade),
              transparent
            );
          }
          .fade-top {
            top: 0;
          }
          .fade-bottom {
            bottom: 0;
            transform: rotate(180deg);
          }

          .fade-top.visible,
          .fade-bottom.visible {
            opacity: 1;
          }

          .fade-top.rounded,
          .fade-bottom.rounded {
            border-radius: var(
              --ha-card-border-radius,
              var(--ha-border-radius-lg)
            );
            border-bottom-left-radius: var(--ha-border-radius-square);
            border-bottom-right-radius: var(--ha-border-radius-square);
          }
          .fade-top.rounded {
            border-top-left-radius: var(--ha-border-radius-square);
            border-top-right-radius: var(--ha-border-radius-square);
          }
          .fade-bottom.rounded {
            border-bottom-left-radius: var(--ha-border-radius-square);
            border-bottom-right-radius: var(--ha-border-radius-square);
          }
        `]}_attachScrollableElement(){let a=this.scrollableElement;a!==this._scrollTarget&&(this._detachScrollableElement(),a&&(this._scrollTarget=a,a.addEventListener("scroll",this._onScroll,{passive:!0}),this._resize.observe(a),this._updateScrollableState(a)))}_detachScrollableElement(){this._scrollTarget&&(this._scrollTarget.removeEventListener("scroll",this._onScroll),this._resize.unobserve?.(this._scrollTarget),this._scrollTarget=void 0)}_updateScrollableState(a){let s=parseFloat(getComputedStyle(a).getPropertyValue("--safe-area-inset-bottom"))||0,{scrollHeight:l=0,clientHeight:c=0,scrollTop:u=0}=a;this._contentScrollable=l-c>u+s+this.scrollFadeSafeAreaPadding}};r([Yd()],e.prototype,"_contentScrolled",2),r([Yd()],e.prototype,"_contentScrollable",2);let n=e;return n}});import{css as Br}from"lit";var i_,Wr,jn,Zd,Qt,aM,Jt=d(()=>{i_=Br`
  button.link {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font: inherit;
    text-align: left;
    text-decoration: underline;
    cursor: pointer;
    outline: none;
  }
`,Wr=Br`
  :host {
    font-family: var(--ha-font-family-body);
    -webkit-font-smoothing: var(--ha-font-smoothing);
    -moz-osx-font-smoothing: var(--ha-moz-osx-font-smoothing);
    font-size: var(--ha-font-size-m);
    font-weight: var(--ha-font-weight-normal);
    line-height: var(--ha-line-height-normal);
  }

  app-header div[sticky] {
    height: 48px;
  }

  app-toolbar [main-title] {
    margin-left: 20px;
    margin-inline-start: 20px;
    margin-inline-end: initial;
  }

  .header {
    transition:
      box-shadow 200ms linear,
      width var(--ha-animation-duration-normal) ease,
      padding-left var(--ha-animation-duration-normal) ease,
      padding-right var(--ha-animation-duration-normal) ease;
  }

  @media (prefers-reduced-motion: reduce) {
    .header {
      transition: box-shadow 200ms linear;
    }
  }

  h1 {
    font-family: var(--ha-font-family-heading);
    -webkit-font-smoothing: var(--ha-font-smoothing);
    -moz-osx-font-smoothing: var(--ha-moz-osx-font-smoothing);
    font-size: var(--ha-font-size-2xl);
    font-weight: var(--ha-font-weight-normal);
    line-height: var(--ha-line-height-condensed);
  }

  h2 {
    font-family: var(--ha-font-family-body);
    -webkit-font-smoothing: var(--ha-font-smoothing);
    -moz-osx-font-smoothing: var(--ha-moz-osx-font-smoothing);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: var(--ha-font-size-xl);
    font-weight: var(--ha-font-weight-medium);
    line-height: var(--ha-line-height-normal);
  }

  h3 {
    font-family: var(--ha-font-family-body);
    -webkit-font-smoothing: var(--ha-font-smoothing);
    -moz-osx-font-smoothing: var(--ha-moz-osx-font-smoothing);
    font-size: var(--ha-font-size-l);
    font-weight: var(--ha-font-weight-normal);
    line-height: var(--ha-line-height-normal);
  }

  a {
    color: var(--primary-color);
  }

  .secondary {
    color: var(--secondary-text-color);
  }

  .error {
    color: var(--error-color);
  }

  .warning {
    color: var(--error-color);
  }

  ${i_}

  .card-actions a {
    text-decoration: none;
  }

  .card-actions .warning {
    --mdc-theme-primary: var(--error-color);
  }

  .layout.horizontal,
  .layout.vertical {
    display: flex;
  }
  .layout.inline {
    display: inline-flex;
  }
  .layout.horizontal {
    flex-direction: row;
  }
  .layout.vertical {
    flex-direction: column;
  }
  .layout.wrap {
    flex-wrap: wrap;
  }
  .layout.no-wrap {
    flex-wrap: nowrap;
  }
  .layout.center,
  .layout.center-center {
    align-items: center;
  }
  .layout.bottom {
    align-items: flex-end;
  }
  .layout.center-justified,
  .layout.center-center {
    justify-content: center;
  }
  .flex {
    flex: 1;
    flex-basis: 0.000000001px;
  }
  .flex-auto {
    flex: 1 1 auto;
  }
  .flex-none {
    flex: none;
  }
  .layout.justified {
    justify-content: space-between;
  }
`,jn=Br`
  ha-dialog,
  ha-adaptive-dialog {
    --mdc-dialog-min-width: 400px;
    --mdc-dialog-max-width: 600px;
    --mdc-dialog-max-width: min(600px, 95vw);
    --justify-action-buttons: space-between;
    --dialog-container-padding: var(--safe-area-inset-top, 0)
      var(--safe-area-inset-right, 0) var(--safe-area-inset-bottom, 0)
      var(--safe-area-inset-left, 0);
    --dialog-surface-padding: 0px;
  }

  ha-dialog .form,
  ha-adaptive-dialog .form {
    color: var(--primary-text-color);
  }

  a {
    color: var(--primary-color);
  }

  /* make dialog fullscreen on small screens */
  @media all and (max-width: 450px), all and (max-height: 500px) {
    ha-dialog,
    ha-adaptive-dialog {
      --mdc-dialog-min-width: 100vw;
      --mdc-dialog-max-width: 100vw;
      --mdc-dialog-min-height: 100vh;
      --mdc-dialog-min-height: 100svh;
      --mdc-dialog-max-height: 100vh;
      --mdc-dialog-max-height: 100svh;
      --dialog-container-padding: 0px;
      --dialog-surface-padding: var(--safe-area-inset-top, 0)
        var(--safe-area-inset-right, 0) var(--safe-area-inset-bottom, 0)
        var(--safe-area-inset-left, 0);
      --vertical-align-dialog: flex-end;
    }
    ha-dialog {
      --ha-dialog-border-radius: var(--ha-border-radius-square);
    }
  }
  .error {
    color: var(--error-color);
  }
`,Zd=Br`
  ha-dialog,
  ha-adaptive-dialog {
    /* Pin dialog to top so it doesn't jump when content changes size */
    --vertical-align-dialog: flex-start;
    --dialog-surface-margin-top: var(--ha-space-10);
    --mdc-dialog-max-height: calc(
      100vh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
    --mdc-dialog-max-height: calc(
      100svh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
    --ha-dialog-max-height: calc(
      100vh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
    --ha-dialog-max-height: calc(
      100svh - var(--dialog-surface-margin-top) - var(--ha-space-2) - var(
          --safe-area-inset-y,
          0px
        )
    );
  }

  @media all and (max-width: 450px), all and (max-height: 500px) {
    ha-dialog,
    ha-adaptive-dialog {
      /* When in fullscreen, dialog should be attached to top */
      --dialog-surface-margin-top: 0px;
      --mdc-dialog-min-height: 100vh;
      --mdc-dialog-min-height: 100svh;
      --mdc-dialog-max-height: 100vh;
      --mdc-dialog-max-height: 100svh;
      --ha-dialog-max-height: 100vh;
      --ha-dialog-max-height: 100svh;
    }
  }
`,Qt=Br`
  .ha-scrollbar::-webkit-scrollbar {
    width: 0.4rem;
    height: 0.4rem;
  }

  .ha-scrollbar::-webkit-scrollbar-thumb {
    border-radius: var(--ha-border-radius-sm);
    background: var(--scrollbar-thumb-color);
  }

  .ha-scrollbar {
    overflow-y: auto;
    scrollbar-color: var(--scrollbar-thumb-color) transparent;
    scrollbar-width: thin;
  }
`,aM=Br`
  body {
    background-color: var(--primary-background-color);
    color: var(--primary-text-color);
    height: calc(100vh - 32px);
    width: 100vw;
  }
`});import"@home-assistant/webawesome/dist/components/drawer/drawer.js";import{css as r_,html as o_,LitElement as n_}from"lit";import{customElement as a_,property as qr,query as Ks,state as Gs}from"lit/decorators.js";var Kn,Ae,Ys=d(()=>{L();v();jd();js();Kd();F();zo();Jt();Wn();Kn=300,Ae=class extends Li(n_){constructor(){super(...arguments);this.open=!1;this.flexContent=!1;this.preventScrimClose=!1;this._drawerOpen=!1;this._sliderInteractionActive=!1;this._gestureRecognizer=new qn;this._isDragging=!1;this._escapePressed=!1;this._handleShow=async e=>{this._drawerOpen=!0,this.open=!0,e.eventPhase===Event.AT_TARGET&&Ri(this._drawer,!0),p(this,"opened"),await this.updateComplete,requestAnimationFrame(()=>{let t=this._autofocusElement;if(this._hassConfig?.auth.external&&Hr(this._hassConfig.auth.external)){t&&(t.id||(t.id="ha-bottom-sheet-autofocus"),this._hassConfig.auth.external.fireMessage({type:"focus_element",payload:{element_id:t.id}}));return}t?.focus()})};this._handleAfterShow=()=>{p(this,"after-show")};this._handleSliderInteractionStart=()=>{this._sliderInteractionActive=!0};this._handleSliderInteractionStop=()=>{this._sliderInteractionActive=!1};this._handleAfterHide=e=>{if(this._sliderInteractionActive){this._drawerOpen=!0,this.open=!0;return}e.eventPhase===Event.AT_TARGET&&(this.open=!1,this._drawerOpen=!1,Ri(this._drawer,!1),p(this,"closed"))};this._handleHide=e=>{if(e.eventPhase!==Event.AT_TARGET)return;let t=e.detail.source===e.target.drawer;if(this._sliderInteractionActive){e.preventDefault(),this._drawerOpen=!0,this.open=!0,this._escapePressed=!1;return}this.preventScrimClose&&this._escapePressed&&t&&e.preventDefault(),this._escapePressed=!1};this._handleKeyDown=e=>{e.key==="Escape"&&(this._escapePressed=!0,this.preventScrimClose&&e.preventDefault(),e.stopPropagation(),e.currentTarget.open=!1)};this._handleCloseAction=e=>{e.composedPath().some(o=>o instanceof HTMLElement&&(o.getAttribute("data-dialog")==="close"||o.getAttribute("data-drawer")==="close"))&&(this._drawerOpen=!1)};this._handleTouchStart=e=>{if(e.touches.length>1){this._cancelResizing();return}this.preventScrimClose||qd(e.composedPath(),this._drawer)||(e.stopPropagation(),this._startResizing(e.touches[0].clientY))};this._handleTouchMove=e=>{if(e.touches.length>1){this._cancelResizing();return}let t=e.touches[0].clientY,o=this._gestureRecognizer.move(t);o<0&&(e.preventDefault(),this._isDragging=!0,requestAnimationFrame(()=>{this._isDragging&&this.style.setProperty("--dialog-transform",`translateY(${o*-1}px)`)}))};this._handleTouchEnd=()=>{this._unregisterResizeHandlers(),this._isDragging=!1;let e=this._gestureRecognizer.end();if(e.isSwipe){e.isDownwardSwipe?this._drawerOpen=!1:this._animateSnapBack();return}let o=this._drawer.shadowRoot?.querySelector('[part="body"]')?.offsetHeight||0;o>0&&e.delta<0&&Math.abs(e.delta)>o*.5?this._drawerOpen=!1:this._animateSnapBack()};this._unregisterResizeHandlers=()=>{document.removeEventListener("touchmove",this._handleTouchMove),document.removeEventListener("touchend",this._handleTouchEnd),document.removeEventListener("touchcancel",this._handleTouchEnd)}}get scrollableElement(){return this._bodyElement}connectedCallback(){super.connectedCallback(),this.addEventListener("slider-interaction-start",this._handleSliderInteractionStart,{capture:!0}),this.addEventListener("slider-interaction-stop",this._handleSliderInteractionStop,{capture:!0})}updated(e){super.updated(e),e.has("open")&&(this._drawerOpen=this.open)}render(){return o_`
      <wa-drawer
        id="drawer"
        placement="bottom"
        .open=${this._drawerOpen}
        .lightDismiss=${!this.preventScrimClose}
        .label=${this.accessibleLabel??""}
        .ariaLabelledby=${this.ariaLabelledBy}
        .ariaDescribedby=${this.ariaDescribedBy}
        @keydown=${this._handleKeyDown}
        @wa-show=${this._handleShow}
        @wa-after-show=${this._handleAfterShow}
        @wa-hide=${this._handleHide}
        @wa-after-hide=${this._handleAfterHide}
        @click=${this._handleCloseAction}
        without-header
        @touchstart=${this._handleTouchStart}
      >
        <div class="handle-wrapper" aria-hidden="true">
          <div class="handle"></div>
        </div>
        <slot name="header"></slot>
        <div class="content-wrapper">
          <div id="body" class="body ha-scrollbar">
            <slot></slot>
          </div>
          ${this.renderScrollableFades()}
        </div>
        <slot name="footer"></slot>
      </wa-drawer>
    `}_startResizing(e){document.addEventListener("touchmove",this._handleTouchMove,{passive:!1}),document.addEventListener("touchend",this._handleTouchEnd),document.addEventListener("touchcancel",this._handleTouchEnd),this._gestureRecognizer.start(e)}_animateSnapBack(){this.style.setProperty("--dialog-transition",`transform ${Kn}ms ease-out`),this.style.removeProperty("--dialog-transform"),setTimeout(()=>{this.style.removeProperty("--dialog-transition")},Kn)}_cancelResizing(){this._unregisterResizeHandlers(),this._isDragging&&(this._isDragging=!1,this._animateSnapBack())}disconnectedCallback(){super.disconnectedCallback(),this._drawer&&Ri(this._drawer,!1),this.removeEventListener("slider-interaction-start",this._handleSliderInteractionStart,{capture:!0}),this.removeEventListener("slider-interaction-stop",this._handleSliderInteractionStop,{capture:!0}),this._unregisterResizeHandlers(),this._isDragging=!1}static get styles(){return[...super.styles,Qt,r_`
        wa-drawer {
          --wa-color-surface-raised: transparent;
          --spacing: 0;
          --size: var(--ha-bottom-sheet-height, auto);
          --show-duration: ${Kn}ms;
          --hide-duration: ${Kn}ms;
        }
        wa-drawer::part(dialog) {
          max-height: min(
            var(--ha-bottom-sheet-max-height, 90vh),
            calc(100vh - max(var(--safe-area-inset-top), 48px))
          );
          max-height: min(
            var(--ha-bottom-sheet-max-height, 90dvh),
            calc(100dvh - max(var(--safe-area-inset-top), 48px))
          );
          align-items: center;
          transform: var(--dialog-transform);
          transition: var(--dialog-transition);
        }
        @media (prefers-reduced-motion: reduce) {
          wa-drawer {
            --wa-color-surface-raised: transparent;
            --spacing: 0;
            --size: var(--ha-bottom-sheet-height, auto);
            --show-duration: 1ms;
            --hide-duration: 1ms;
          }
          wa-drawer::part(dialog) {
            transition: 1ms;
          }
        }
        wa-drawer::part(dialog)::backdrop {
          backdrop-filter: var(
            --ha-bottom-sheet-scrim-backdrop-filter,
            var(
              --ha-dialog-scrim-backdrop-filter,
              var(--dialog-backdrop-filter, none)
            )
          );
          background-color: var(
            --ha-bottom-sheet-scrim-color,
            var(--mdc-dialog-scrim-color, none)
          );
        }
        wa-drawer::part(body) {
          max-width: var(--ha-bottom-sheet-max-width);
          width: 100%;
          position: relative;
          display: flex;
          flex-direction: column;
          border-top-left-radius: var(
            --ha-bottom-sheet-border-radius,
            var(--ha-dialog-border-radius, var(--ha-border-radius-2xl))
          );
          border-top-right-radius: var(
            --ha-bottom-sheet-border-radius,
            var(--ha-dialog-border-radius, var(--ha-border-radius-2xl))
          );
          background-color: var(
            --ha-bottom-sheet-surface-background,
            var(
              --ha-dialog-surface-background,
              var(--card-background-color, var(--ha-color-surface-default))
            )
          );
          backdrop-filter: var(
            --ha-bottom-sheet-surface-backdrop-filter,
            var(--ha-dialog-surface-backdrop-filter, none)
          );
          padding: var(
            --ha-bottom-sheet-padding,
            0 var(--safe-area-inset-right) var(--safe-area-inset-bottom)
              var(--safe-area-inset-left)
          );
        }
        :host([prevent-scrim-close]) .handle-wrapper {
          display: none;
        }
        .handle-wrapper {
          position: absolute;
          top: 0;
          inset-inline-start: 0;
          width: 100%;
          padding-bottom: 2px;
          display: flex;
          justify-content: center;
          align-items: center;
          pointer-events: none;
          z-index: 1;
        }
        .handle-wrapper .handle {
          height: 16px;
          width: 200px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .handle-wrapper .handle::after {
          content: "";
          border-radius: var(--ha-border-radius-md);
          height: 4px;
          background: var(--ha-bottom-sheet-handle-color, var(--divider-color));
          width: 40px;
        }
        .content-wrapper {
          position: relative;
          flex: 1;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }
        .body {
          padding: var(--ha-bottom-sheet-content-padding, 0);
          box-sizing: border-box;
        }
        :host([flexcontent]) .body {
          flex: 1;
          max-width: 100%;
          display: flex;
          flex-direction: column;
          padding: var(
            --ha-bottom-sheet-content-padding,
            var(
              --ha-bottom-sheet-padding,
              0 var(--safe-area-inset-right) var(--safe-area-inset-bottom)
                var(--safe-area-inset-left)
            )
          );
          box-sizing: border-box;
        }
        slot[name="footer"] {
          display: block;
          padding: 0;
        }
        ::slotted([slot="footer"]) {
          display: flex;
          padding: var(--ha-space-3) var(--ha-space-4) var(--ha-space-4)
            var(--ha-space-4);
          gap: var(--ha-space-3);
          justify-content: flex-end;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
        }
        :host([flexcontent]) slot[name="footer"] {
          flex-shrink: 0;
        }
      `]}};r([qr({attribute:"aria-labelledby"})],Ae.prototype,"ariaLabelledBy",2),r([qr({attribute:"aria-describedby"})],Ae.prototype,"ariaDescribedBy",2),r([qr({attribute:!1})],Ae.prototype,"accessibleLabel",2),r([qr({type:Boolean})],Ae.prototype,"open",2),r([qr({type:Boolean,reflect:!0,attribute:"flexcontent"})],Ae.prototype,"flexContent",2),r([qr({type:Boolean,reflect:!0,attribute:"prevent-scrim-close"})],Ae.prototype,"preventScrimClose",2),r([Gs()],Ae.prototype,"_drawerOpen",2),r([Gs()],Ae.prototype,"_sliderInteractionActive",2),r([Gs(),g({context:re,subscribe:!0})],Ae.prototype,"_hassConfig",2),r([Ks("#drawer")],Ae.prototype,"_drawer",2),r([Ks("#body")],Ae.prototype,"_bodyElement",2),r([Ks("[autofocus]")],Ae.prototype,"_autofocusElement",2),Ae=r([a_("ha-bottom-sheet")],Ae)});import{HasSlotController as s_}from"@home-assistant/webawesome/dist/internal/slot.js";import{css as l_,html as hi,LitElement as c_,nothing as Gn}from"lit";import{customElement as d_,property as Po,state as Xd}from"lit/decorators.js";var be,Zs=d(()=>{be=class extends c_{constructor(){super(...arguments);this.wrapHeadline=!1;this.wrapSupportingText=!1;this.disabled=!1;this._slotController=new s_(this,"headline","supporting-text","content");this._hasStart=!1;this._hasEnd=!1}_onSlotChange(e){return t=>{let a=t.target.assignedNodes({flatten:!0}).some(s=>s.nodeType===Node.ELEMENT_NODE||s.nodeType===Node.TEXT_NODE&&s.textContent?.trim()!=="");e==="start"?this._hasStart=a:this._hasEnd=a}}render(){return this._renderBase(this._renderInner())}_renderBase(e){return hi`<div part="base" class="base" id="item">${e}</div>`}_renderInner(){return hi`
      ${this._renderStart()}${this._renderContent()}${this._renderEnd()}
    `}_renderContent(){let e=this._slotController.test("content");return hi`<div part="content" class="content">
      ${e?hi`<slot name="content"></slot>`:this._renderDefaultContent()}
    </div>`}_renderStart(){return hi`<div part="start" class="start" ?hidden=${!this._hasStart}>
      <slot name="start" @slotchange=${this._onSlotChange("start")}></slot>
    </div>`}_renderEnd(){return hi`<div part="end" class="end" ?hidden=${!this._hasEnd}>
      <slot name="end" @slotchange=${this._onSlotChange("end")}></slot>
    </div>`}_renderDefaultContent(){let e=this._slotController.test("headline"),t=this._slotController.test("supporting-text"),o=e||this.headline!==void 0,a=t||this.supportingText!==void 0;return hi`
      ${o?hi`<div part="headline" class="headline" id="headline">
              <slot name="headline">${this.headline??Gn}</slot>
            </div>`:Gn}
      ${a?hi`<div
              part="supporting-text"
              class="supporting"
              id="supporting-text"
            >
              <slot name="supporting-text"
                >${this.supportingText??Gn}</slot
              >
            </div>`:Gn}
    `}};be.styles=l_`
    :host {
      display: block;
      color: var(--primary-text-color);
      font-size: var(--ha-font-size-m);
      line-height: var(--ha-line-height-normal);
    }
    :host([disabled]) {
      color: var(--disabled-text-color);
      pointer-events: none;
    }
    .base {
      position: relative;
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: var(--ha-row-item-gap, var(--ha-space-4));
      padding-block: var(--ha-row-item-padding-block, var(--ha-space-3));
      padding-inline: var(--ha-row-item-padding-inline, var(--ha-space-4));
      min-height: var(--ha-row-item-min-height, 48px);
      box-sizing: border-box;
    }
    .content {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .start,
    .end {
      display: flex;
      align-items: center;
      flex: 0 0 auto;
    }
    .start[hidden],
    .end[hidden] {
      display: none;
    }
    .headline {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .supporting {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    :host([wrap-headline]) .headline,
    :host([wrap-supporting-text]) .supporting {
      white-space: normal;
    }
  `,r([Po({type:String})],be.prototype,"headline",2),r([Po({type:String,attribute:"supporting-text"})],be.prototype,"supportingText",2),r([Po({type:Boolean,reflect:!0,attribute:"wrap-headline"})],be.prototype,"wrapHeadline",2),r([Po({type:Boolean,reflect:!0,attribute:"wrap-supporting-text"})],be.prototype,"wrapSupportingText",2),r([Po({type:Boolean,reflect:!0})],be.prototype,"disabled",2),r([Xd()],be.prototype,"_hasStart",2),r([Xd()],be.prototype,"_hasEnd",2),be=r([d_("ha-row-item")],be)});import{HasSlotController as p_}from"@home-assistant/webawesome/dist/internal/slot.js";import{css as u_,html as Qd,nothing as Jd}from"lit";import{customElement as m_,property as ep}from"lit/decorators.js";import{classMap as h_}from"lit/directives/class-map.js";var ar,sr=d(()=>{Zs();ar=class extends be{constructor(){super(...arguments);this.borderTop=!1;this.multiline=!1;this._textSlots=new p_(this,"[default]","overline","headline","supporting-text")}_isTwoLine(){return[this._textSlots.test("overline"),this._textSlots.test("[default]"),this._textSlots.test("headline")||this.headline!==void 0,this._textSlots.test("supporting-text")||this.supportingText!==void 0].filter(Boolean).length>1}_renderBase(e){return Qd`<div
      part="base"
      class=${h_({base:!0,"two-line":this._isTwoLine()})}
    >
      ${e}
    </div>`}_renderInner(){return Qd`
      ${this._renderStart()}
      <div part="content" class="content">
        <slot name="overline"></slot>
        <slot class="default"></slot>
        <slot name="headline">${this.headline??Jd}</slot>
        <slot name="supporting-text">${this.supportingText??Jd}</slot>
      </div>
      <div class="trailing">
        <slot name="trailing-supporting-text"></slot>
      </div>
      ${this._renderEnd()}
    `}};ar.styles=[be.styles,u_`
      :host {
        --ha-icon-display: block;
      }
      /* Disabled rows fade out instead of switching to the disabled color. */
      :host([disabled]) {
        color: var(--primary-text-color);
      }
      .base {
        gap: var(--ha-combo-box-item-gap, var(--ha-space-4));
        padding-block: var(
          --ha-combo-box-item-padding-block,
          var(--ha-space-3)
        );
        padding-inline-start: var(
          --ha-combo-box-item-padding-inline-start,
          var(--ha-space-4)
        );
        padding-inline-end: var(
          --ha-combo-box-item-padding-inline-end,
          var(--ha-space-4)
        );
        min-height: var(--ha-combo-box-item-min-height, 48px);
        border-radius: inherit;
        overflow: hidden;
      }
      .base.two-line {
        min-height: var(--ha-combo-box-item-two-line-min-height, 64px);
      }
      :host([border-top]) .base {
        border-top: 1px solid var(--divider-color);
      }
      :host([disabled]) .base {
        opacity: var(--ha-combo-box-item-disabled-opacity, 0.3);
      }
      .start,
      .end {
        gap: inherit;
      }
      .start {
        color: var(
          --ha-combo-box-item-start-color,
          var(--secondary-text-color)
        );
        --state-icon-color: var(--secondary-text-color);
      }
      .end {
        color: var(--ha-combo-box-item-end-color, var(--secondary-text-color));
      }
      .start ::slotted(*),
      .end ::slotted(*) {
        fill: currentColor;
      }
      /* Slotted trailing content lays out as items of the row itself. */
      .trailing {
        display: contents;
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-xs);
        font-weight: var(--ha-font-weight-medium);
        line-height: var(--ha-line-height-normal);
      }
      .content {
        overflow: hidden;
      }
      .content ::slotted(*) {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      slot[name="overline"] {
        /* mimicing a floating label of mdc-select */
        line-height: 1.15rem;
        font-size: 0.75rem;
        font-weight: 400;
        color: var(--mdc-select-label-ink-color, rgba(0, 0, 0, 0.6));
      }
      slot.default,
      slot[name="headline"] {
        color: var(
          --ha-combo-box-item-headline-color,
          var(--primary-text-color)
        );
        font-weight: var(
          --ha-combo-box-item-headline-font-weight,
          var(--ha-font-weight-normal)
        );
        line-height: var(--ha-line-height-normal);
        font-size: var(--ha-font-size-m);
        white-space: nowrap;
      }
      slot.default {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      slot[name="supporting-text"] {
        color: var(--secondary-text-color);
        line-height: var(--ha-line-height-normal);
        font-size: var(--ha-font-size-s);
        white-space: nowrap;
      }
      :host([multiline]) slot.default,
      :host([multiline]) slot[name="headline"],
      :host([multiline]) slot[name="supporting-text"] {
        white-space: normal;
      }
      ::slotted(state-badge),
      ::slotted(img),
      ::slotted(ha-app-icon) {
        width: 32px;
        height: 32px;
      }
      ::slotted(ha-app-icon.colored) {
        width: 24px;
        height: 24px;
        padding: var(--ha-space-1);
        border-radius: var(--ha-border-radius-circle);
        background-color: var(--app-icon-background-color);
        color: var(--white-color);
      }
      ::slotted(.code) {
        font-family: var(--ha-font-family-code);
        font-size: var(--ha-font-size-xs);
      }
      ::slotted(.domain) {
        font-size: var(--ha-font-size-s);
        font-weight: var(--ha-font-weight-normal);
        line-height: var(--ha-line-height-normal);
        align-self: flex-end;
        max-width: 30%;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
    `],r([ep({type:Boolean,reflect:!0,attribute:"border-top"})],ar.prototype,"borderTop",2),r([ep({type:Boolean,reflect:!0})],ar.prototype,"multiline",2),ar=r([m_("ha-combo-box-item")],ar)});import{css as f_,html as g_,LitElement as b_}from"lit";import{customElement as y_}from"lit/decorators.js";var No,Fi=d(()=>{No=class extends b_{render(){return g_`<slot></slot>`}};No.styles=f_`
    :host {
      display: block;
      color: var(--mdc-text-field-label-ink-color, rgba(0, 0, 0, 0.6));
      font-size: var(--ha-font-size-s);
      padding-left: 16px;
      padding-right: 16px;
      padding-inline-start: 16px;
      padding-inline-end: 16px;
      letter-spacing: 0.0333333333em;
      line-height: normal;
    }
  `,No=r([y_("ha-input-helper-text")],No)});var tp,ip=d(()=>{tp=(i,n)=>{if(!(i[n]===void 0||typeof i[n]=="string"||typeof i[n+1]=="string"))for(let e=n-1;e>=0;e--){let t=i[e];if(typeof t=="string")return t}}});var rp,op=d(()=>{rp=(i,n,e,t,o)=>{if(!i)return;let a=n.filter(l=>typeof l!="string"&&e(l)).length,s=`\u2018${i}\u2019`;return a?t?.("ui.components.combo-box.result_count",{count:a,term:s}):typeof o=="function"?o(i):t?.("ui.components.combo-box.no_results",{term:s})}});var np,ap=d(()=>{np=i=>i.isComposing||i.repeat&&(i.key==="Enter"||i.key===" ")});import __ from"fuse.js";function lp(i,n,e,t,o){return new __(i,{...v_,minMatchCharLength:o??(typeof n=="string"&&n.length<sp?n.length:sp),...t||{}},e).search(n)}function cp(i,n,e,t,o={}){let a=n.toLowerCase().split(" ").filter(u=>u.trim());if(!a.length)return i;if(a.length===1)return lp(i,a[0],t,o).map(u=>u.item);let s={},l=0;if(a.forEach(u=>{if(!u.trim())return;let m=lp(i,u,t,{...o,shouldSort:!1,includeScore:!0});m.length&&(l++,m.forEach(f=>{let h=e(f.item);s[h]||(s[h]={item:f.item,hits:0,score:0}),s[h].hits+=1,s[h].score+=-Math.log(f.score||Number.MIN_VALUE)}))}),l!==a.length)return[];let c=Object.values(s).filter(({hits:u})=>u===a.length);return c.sort((u,m)=>m.score-u.score),c.map(({item:u})=>u)}var v_,sp,dp=d(()=>{v_={ignoreDiacritics:!0,isCaseSensitive:!1,threshold:.3,minMatchCharLength:2,ignoreLocation:!0},sp=2});var Yn,Xs=d(()=>{Yn=async()=>{await Promise.all([import("@lit-labs/virtualizer"),import("@lit-labs/virtualizer/layouts/flow.js")])}});var pp,up=d(()=>{pp="ontouchstart"in window||navigator.maxTouchPoints>0});import{LocalizeController as x_}from"@home-assistant/webawesome/dist/utilities/localize.js";import{mdiClose as E_}from"@mdi/js";import{css as w_,html as Oi,nothing as ye}from"lit";import{property as ei,query as mp,state as hp}from"lit/decorators.js";import{classMap as Zn}from"lit/directives/class-map.js";var we,zi,Xn=d(()=>{v();ct();ee();we=class we extends ir{constructor(){super();this.label="";this.disabled=!1;this.removable=!1;this.removeOnly=!1;this.softDisabled=!1;this.alwaysFocusable=!1;this.hasIcon=!1;this.tabIndex=0;this.referrerPolicy="";this.ariaLabelRemove=null;this._trailingFocused=!1;this._hasTrailingIcon=!1;this._chipLocalize=new x_(this);this.variant="neutral";this.appearance="outlined";this.size="s";this.addEventListener("click",this._blockDisabledClick),this.addEventListener("keydown",this._handleKeyDown)}get pressed(){}get focusable(){return!this.disabled||this.alwaysFocusable}focus(e){this.focusable&&((e?.trailing||this.removeOnly&&!this.href)&&this._remove?this._remove.focus(e):this._primary?.focus(e))}click(){this.removeOnly&&!this.href?this._remove?.click():this._primary?.click()}blur(){this._primary?.blur(),this._remove?.blur()}updated(e){super.updated(e),(e.has("disabled")||e.has("alwaysFocusable"))&&p(this,"update-focus",void 0,{composed:!1})}render(){return Oi`
      <div class=${Zn({container:!0,"has-remove":this.removable})}>
        ${this._renderPrimaryAction()}
        ${this.removable?Oi`
                <span id="remove-label" hidden>
                  ${this._chipLocalize.term("remove")}
                </span>
                <span id="accessible-label" hidden>${this.ariaLabel}</span>
                <button
                  class=${Zn({button:!0,remove:!0,trailing:!0,action:!0,disabled:this.disabled||this.softDisabled})}
                  part="remove-button"
                  type="button"
                  ?disabled=${this.disabled&&!this.alwaysFocusable}
                  aria-disabled=${this._ariaDisabled?"true":ye}
                  aria-label=${this.ariaLabelRemove||ye}
                  aria-labelledby=${this.ariaLabelRemove?ye:this.ariaLabel?"remove-label accessible-label":"remove-label label"}
                  tabindex=${this.removeOnly&&!this.href?this.tabIndex:-1}
                  @click=${this._handleRemove}
                  @focus=${this._handleRemoveFocus}
                  @blur=${this._handleRemoveBlur}
                >
                  <span class="icon" aria-hidden="true">
                    <slot name="remove-trailing-icon">
                      <ha-svg-icon .path=${E_}></ha-svg-icon>
                    </slot>
                  </span>
                </button>
              `:ye}
      </div>
    `}_renderPrimaryAction(){if(this.href){let e=this.disabled||this.softDisabled;return Oi`<a
        class=${Zn({button:!0,primary:!0,action:!0,disabled:e})}
        part="base"
        title=${this.title||ye}
        href=${e?ye:this.href}
        role=${e?"link":ye}
        target=${this.target||ye}
        download=${this.download||ye}
        rel=${this.rel||ye}
        referrerpolicy=${this.referrerPolicy||ye}
        aria-label=${this.ariaLabel||ye}
        aria-disabled=${e?"true":ye}
        tabindex=${this._trailingFocused||this.disabled&&!this.alwaysFocusable?-1:this.tabIndex}
        @click=${this.handlePrimaryClick}
        >${this.renderPrimaryContent()}</a
      >`}return this.removeOnly?Oi`<span class="content" title=${this.title||ye}>
        ${this.renderPrimaryContent()}
      </span>`:Oi`<button
      class=${Zn({button:!0,primary:!0,action:!0,disabled:this.disabled||this.softDisabled})}
      part="base"
      type="button"
      title=${this.title||ye}
      ?disabled=${this.disabled&&!this.alwaysFocusable}
      aria-disabled=${this._ariaDisabled?"true":ye}
      aria-label=${this.ariaLabel||ye}
      aria-pressed=${this.pressed??ye}
      tabindex=${this._trailingFocused?-1:this.tabIndex}
      @click=${this.handlePrimaryClick}
    >
      ${this.renderPrimaryContent()}
    </button>`}renderPrimaryContent(){return Oi`
      ${this.renderLeadingIcon()}
      <span class="label" id="label" part="label">
        ${this.label||Oi`<slot></slot>`}
      </span>
      <span class="icon" aria-hidden="true" ?hidden=${!this._hasTrailingIcon}>
        <slot name="trailing-icon" @slotchange=${this._iconChanged}></slot>
      </span>
    `}renderLeadingIcon(){return Oi`<span class="icon leading" aria-hidden="true">
      <slot name="icon" @slotchange=${this._iconChanged}></slot>
    </span>`}get _ariaDisabled(){return this.softDisabled||this.disabled&&this.alwaysFocusable}handlePrimaryClick(e){this._blockDisabledClick(e)}_iconChanged(e){if(!(e.target instanceof HTMLSlotElement))return;let t=e.target.assignedElements({flatten:!0}).length>0;e.target.name==="icon"?this.hasIcon=t:this._hasTrailingIcon=t}_blockDisabledClick(e){(this.disabled||this.softDisabled)&&(e.preventDefault(),e.stopImmediatePropagation())}_handleRemove(e){if(e.stopPropagation(),!(this.disabled||this.softDisabled)&&!p(this,"remove",void 0,{bubbles:!1,composed:!1,cancelable:!0}).defaultPrevented){let t=this.matches(":focus-within")?this._adjacentChip():void 0;this.remove(),t?.focus()}}_adjacentChip(){let e=[...this.parentElement?.children??[]].filter(o=>o instanceof we&&(o===this||o.focusable)),t=e.indexOf(this);return e[t+1]??e[t-1]}_handleRemoveFocus(){this._trailingFocused=!0}_handleRemoveBlur(){this._trailingFocused=!1}_handleKeyDown(e){if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight"||!this._primary||!this._remove)return;let t=e.key==="ArrowRight"!=(getComputedStyle(this).direction==="rtl");(t&&this.shadowRoot?.activeElement===this._primary||!t&&this.shadowRoot?.activeElement===this._remove)&&(e.preventDefault(),e.stopPropagation(),(t?this._remove:this._primary).focus())}static get styles(){return[super.styles,w_`
        :host {
          display: inline-flex;
          max-width: 100%;
          vertical-align: middle;
          border-radius: var(--ha-button-border-radius);
          --ha-button-height: 32px;
          --ha-button-border-radius: var(--ha-border-radius-pill);
          --wa-font-weight-action: var(--ha-font-weight-normal);
          --wa-button-transform-hover: none;
          --wa-button-transform-active: none;
        }
        :host([variant]) {
          --wa-color-on-quiet: var(
            --ha-chip-label-color,
            var(--primary-text-color)
          );
          --wa-color-fill-quiet: color-mix(
            in srgb,
            var(--ha-chip-label-color, var(--primary-text-color)) 8%,
            transparent
          );
        }
        .container {
          display: flex;
          flex: 1;
          align-items: center;
          min-width: 0;
          max-width: 100%;
          height: var(--ha-button-height);
          position: relative;
          border-radius: var(--ha-button-border-radius);
        }
        .container::before,
        .container::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: inherit;
        }
        .container::before {
          background: var(--ha-chip-container-color, transparent);
          opacity: var(--ha-chip-container-opacity, 1);
        }
        .container::after {
          border: var(--ha-chip-outline-width, 1px) solid
            var(--ha-chip-outline-color, var(--outline-color));
        }
        .button,
        .content {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--ha-chip-icon-label-space, var(--ha-space-2));
          min-width: 0;
          border: 0;
          border-radius: inherit;
          color: var(--ha-chip-label-color, var(--primary-text-color));
          background: transparent;
          font-family: var(--ha-font-family-body);
          font-size: var(--ha-font-size-m);
          font-weight: var(--ha-font-weight-normal);
          padding-inline: var(--ha-space-4);
          position: relative;
          box-shadow: none;
        }
        .button.primary,
        .content {
          flex: 1;
          height: var(--ha-button-height);
          min-height: var(--ha-button-height);
        }
        .label {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          min-width: 0;
          font-size: var(--ha-chip-label-size, 0.875rem);
          font-weight: var(
            --ha-chip-label-weight,
            var(--ha-font-weight-normal)
          );
          line-height: var(--ha-chip-label-line-height, 1.25rem);
          color: var(--ha-chip-label-color, var(--primary-text-color));
        }
        .button.remove {
          flex: none;
          padding: 0;
          width: calc(var(--ha-chip-icon-size, 18px) + 2 * var(--ha-space-2));
          height: var(--ha-button-height);
          min-height: var(--ha-button-height);
          border-start-start-radius: 0;
          border-end-start-radius: 0;
        }
        .has-remove .primary,
        .has-remove .content {
          border-start-end-radius: 0;
          border-end-end-radius: 0;
          padding-inline-end: 0;
        }
        :host([has-icon]) .primary,
        :host([has-icon]) .content {
          padding-inline-start: var(--ha-space-2);
        }
        .button::after {
          content: "";
          position: absolute;
          inset: -8px 0;
        }
        slot:not([name]),
        slot[name="icon"],
        slot[name="trailing-icon"],
        slot[name="selected-icon"],
        slot[name="remove-trailing-icon"] {
          display: contents;
        }
        .icon {
          display: flex;
          flex: none;
          color: var(--ha-chip-label-color, var(--primary-text-color));
        }
        :host(:not([has-icon])) .leading {
          display: none;
        }
        .icon[hidden] {
          display: none;
        }
        ha-svg-icon,
        ::slotted([slot]) {
          flex: none;
          display: flex;
          --mdc-icon-size: var(--ha-chip-icon-size, 18px);
        }
        ::slotted([slot]) {
          width: var(--ha-chip-icon-size, 18px);
          height: var(--ha-chip-icon-size, 18px);
          font-size: var(--ha-chip-icon-size, 18px);
        }
        .button.disabled {
          cursor: not-allowed;
        }
        :host([disabled]),
        :host([soft-disabled]) {
          opacity: 1;
        }
        :host([disabled]) .label,
        :host([disabled]) .icon,
        :host([soft-disabled]) .label,
        :host([soft-disabled]) .icon {
          opacity: 0.38;
        }
        :host([disabled][selected]) .container::before,
        :host([soft-disabled][selected]) .container::before {
          background-color: var(--primary-text-color);
          opacity: 0.12;
        }
        :host([elevated]) .container {
          box-shadow: var(--ha-box-shadow-s);
        }
      `]}};r([ei()],we.prototype,"label",2),r([ei({type:Boolean,reflect:!0})],we.prototype,"disabled",2),r([ei({type:Boolean})],we.prototype,"removable",2),r([ei({type:Boolean,attribute:"remove-only"})],we.prototype,"removeOnly",2),r([ei({type:Boolean,reflect:!0,attribute:"soft-disabled"})],we.prototype,"softDisabled",2),r([ei({type:Boolean,attribute:"always-focusable"})],we.prototype,"alwaysFocusable",2),r([ei({type:Boolean,reflect:!0,attribute:"has-icon"})],we.prototype,"hasIcon",2),r([ei({type:Number,reflect:!0,attribute:"tabindex"})],we.prototype,"tabIndex",2),r([ei({attribute:"referrerpolicy"})],we.prototype,"referrerPolicy",2),r([ei({attribute:"aria-label-remove"})],we.prototype,"ariaLabelRemove",2),r([mp(".primary")],we.prototype,"_primary",2),r([mp(".remove")],we.prototype,"_remove",2),r([hp()],we.prototype,"_trailingFocused",2),r([hp()],we.prototype,"_hasTrailingIcon",2);zi=we});import{css as S_,html as C_,LitElement as T_}from"lit";import{customElement as k_,queryAssignedElements as I_}from"lit/decorators.js";var jr,Qs=d(()=>{Xn();jr=class extends T_{get chips(){return this._children.filter(n=>n instanceof zi)}connectedCallback(){super.connectedCallback(),this.setAttribute("role","toolbar"),this.addEventListener("keydown",this._handleKeyDown),this.addEventListener("focusin",this._updateTabIndices),this.addEventListener("update-focus",this._updateTabIndices)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._handleKeyDown),this.removeEventListener("focusin",this._updateTabIndices),this.removeEventListener("update-focus",this._updateTabIndices)}render(){return C_`<slot @slotchange=${this._updateTabIndices}></slot>`}_updateTabIndices(){let n=this.chips,e=n.find(t=>t.focusable&&t.shadowRoot?.activeElement)||n.find(t=>t.focusable);for(let t of n)t.tabIndex=t===e?0:-1}_handleKeyDown(n){if(!["ArrowLeft","ArrowRight","Home","End"].includes(n.key))return;let e=this.chips.filter(s=>s.focusable);if(e.length<2)return;n.preventDefault();let t=n.key==="ArrowRight"!=(getComputedStyle(this).direction==="rtl"),o=e.findIndex(s=>s.shadowRoot?.activeElement),a=n.key==="Home"?0:n.key==="End"?e.length-1:o===-1?t?0:e.length-1:(o+(t?1:-1)+e.length)%e.length;e[a].focus({trailing:n.key==="End"||n.key!=="Home"&&!t}),this._updateTabIndices()}};jr.styles=S_`
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ha-space-2);
    }
  `,r([I_({flatten:!0})],jr.prototype,"_children",2),jr=r([k_("ha-chip-set")],jr)});import{mdiCheck as D_}from"@mdi/js";import{css as $_,html as A_,nothing as M_}from"lit";import{customElement as R_,property as Js}from"lit/decorators.js";var lr,fp=d(()=>{ee();Xn();lr=class extends zi{constructor(){super(...arguments);this.selected=!1;this.elevated=!1;this.noLeadingIcon=!1}get pressed(){return this.selected}renderLeadingIcon(){return this.noLeadingIcon?M_:this.selected?A_`<span class="icon" aria-hidden="true">
          <slot name="selected-icon">
            <ha-svg-icon .path=${D_}></ha-svg-icon>
          </slot>
        </span>`:super.renderLeadingIcon()}handlePrimaryClick(e){if(this.disabled||this.softDisabled)return;let t=this.selected;this.selected=!this.selected,e.stopPropagation();let o=e instanceof PointerEvent?new PointerEvent("click",e):new MouseEvent("click",e);this.dispatchEvent(o)||(this.selected=t,e.preventDefault())}static get styles(){return[super.styles,$_`
        :host {
          --ha-button-border-radius: var(--ha-border-radius-md);
          --ha-chip-label-weight: var(--ha-font-weight-medium);
        }
        :host([selected]) {
          --ha-chip-outline-width: var(
            --ha-filter-chip-selected-outline-width,
            0px
          );
          --ha-chip-container-color: var(
            --ha-filter-chip-selected-container-color,
            rgba(var(--rgb-primary-text-color), 0.15)
          );
        }
        :host([selected]:not([no-leading-icon])) .primary {
          padding-inline-start: var(--ha-space-2);
        }
      `]}};r([Js({type:Boolean,reflect:!0})],lr.prototype,"selected",2),r([Js({type:Boolean,reflect:!0})],lr.prototype,"elevated",2),r([Js({type:Boolean,reflect:!0,attribute:"no-leading-icon"})],lr.prototype,"noLeadingIcon",2),lr=r([R_("ha-filter-chip")],lr)});import{css as L_,html as F_,LitElement as O_}from"lit";import{customElement as z_}from"lit/decorators.js";var Vo,gp=d(()=>{Vo=class extends O_{render(){return F_`<slot></slot>`}};Vo.styles=L_`
    :host {
      background-color: var(--ha-color-fill-neutral-quiet-resting);
      padding: var(
        --ha-section-title-padding,
        var(--ha-space-2) var(--ha-space-3)
      );
      font-weight: var(--ha-font-weight-bold);
      color: var(--secondary-text-color);
      min-height: var(--ha-space-6);
      display: flex;
      align-items: center;
      box-sizing: border-box;
    }
  `,Vo=r([z_("ha-section-title")],Vo)});var Pi,Qn=d(()=>{Pi=i=>i.stopPropagation()});import bp from"@home-assistant/webawesome/dist/components/tooltip/tooltip.js";import{css as P_}from"lit";import{customElement as N_,property as yp}from"lit/decorators.js";var Kr,el=d(()=>{Kr=class extends bp{constructor(){super(...arguments);this.showDelay=350;this.hideDelay=150}static get styles(){return[bp.styles,P_`
        :host {
          --wa-tooltip-background-color: var(
            --ha-tooltip-background-color,
            var(--ha-color-surface-default)
          );
          --wa-tooltip-content-color: var(
            --ha-tooltip-text-color,
            var(--primary-text-color)
          );
          --wa-tooltip-font-family: var(
            --ha-tooltip-font-family,
            var(--ha-font-family-body)
          );
          --wa-tooltip-font-size: var(
            --ha-tooltip-font-size,
            var(--ha-font-size-m)
          );
          --wa-tooltip-font-weight: var(
            --ha-tooltip-font-weight,
            var(--ha-font-weight-medium)
          );
          --wa-tooltip-line-height: var(
            --ha-tooltip-line-height,
            var(--ha-line-height-condensed)
          );
          --wa-tooltip-padding: var(--ha-tooltip-padding, var(--ha-space-2));
          --wa-tooltip-border-radius: var(
            --ha-tooltip-border-radius,
            var(--ha-border-radius-md)
          );
          --wa-tooltip-arrow-size: var(--ha-tooltip-arrow-size, 0px);
          --wa-tooltip-border-width: 0px;
          --wa-z-index-tooltip: 1000;
        }

        .tooltip::part(popup) {
          animation-duration: var(--ha-tooltip-animation-duration, 0);
        }

        .body {
          box-shadow: var(--ha-tooltip-box-shadow, var(--ha-box-shadow-m));
        }
      `]}};r([yp({attribute:"show-delay",type:Number})],Kr.prototype,"showDelay",2),r([yp({attribute:"hide-delay",type:Number})],Kr.prototype,"hideDelay",2),Kr=r([N_("ha-tooltip")],Kr)});var _p,V_,tl,vp=d(()=>{V_=()=>!globalThis.ElementInternals||!globalThis.HTMLElement?.prototype.attachInternals?!1:Object.prototype.toString.call(globalThis.ElementInternals.prototype)==="[object ElementInternals]",tl=()=>(_p??=V_(),_p)});import{css as U_}from"lit";import{property as pe,state as H_}from"lit/decorators.js";import B_ from"memoize-one";var Jn,ea,il=d(()=>{vp();Jn=i=>{class n extends i{constructor(){super(...arguments);this.label="";this.hint="";this.placeholder="";this.readonly=!1;this.required=!1;this.autocapitalize="";this.autofocus=!1;this.spellcheck=!0;this.inputmode="";this.enterkeyhint="";this.disabled=!1;this.validationMessage="";this.autoValidate=!1;this.invalid=!1;this._invalid=!1;this._requiredMarkerCSSVar="--ha-input-required-marker";this._renderLabel=B_((o,a)=>{if(!a)return o;let s=getComputedStyle(this).getPropertyValue(this._requiredMarkerCSSVar);return s||(s="*"),s.startsWith('"')&&s.endsWith('"')&&(s=s.slice(1,-1)),s?`${o}${s}`:o})}static{this.shadowRootOptions={mode:"open",delegatesFocus:!0}}get _formControl(){throw new Error("_formControl getter must be implemented by subclass")}select(){this._formControl?.select()}setSelectionRange(o,a,s){this._formControl?.setSelectionRange(o,a,s)}setRangeText(o,a,s,l){this._formControl?.setRangeText(o,a,s,l)}checkValidity(){return tl()?this._formControl?.checkValidity()??!0:!0}reportValidity(){let o=this.checkValidity();return this._invalid=!o,o}_handleInput(){this.value=this._formControl?.value??void 0,this._invalid&&this.checkValidity()&&(this._invalid=!1)}_handleChange(){this.value=this._formControl?.value??void 0}_handleBlur(){this.autoValidate&&(this._invalid=!this.checkValidity())}updated(o){super.updated(o),this._invalid&&o.has("value")&&this._revalidate()}async _revalidate(){await this._formControl?.updateComplete,this._invalid=!this.checkValidity()}_handleInvalid(){tl()&&(this._invalid=!0)}}return r([pe()],n.prototype,"value",2),r([pe()],n.prototype,"label",2),r([pe()],n.prototype,"hint",2),r([pe()],n.prototype,"placeholder",2),r([pe({type:Boolean})],n.prototype,"readonly",2),r([pe({type:Boolean,reflect:!0})],n.prototype,"required",2),r([pe({type:Number})],n.prototype,"minlength",2),r([pe({type:Number})],n.prototype,"maxlength",2),r([pe()],n.prototype,"autocapitalize",2),r([pe()],n.prototype,"autocomplete",2),r([pe({type:Boolean})],n.prototype,"autofocus",2),r([pe({type:Boolean})],n.prototype,"spellcheck",2),r([pe()],n.prototype,"inputmode",2),r([pe()],n.prototype,"enterkeyhint",2),r([pe()],n.prototype,"name",2),r([pe({type:Boolean})],n.prototype,"disabled",2),r([pe({attribute:"validation-message"})],n.prototype,"validationMessage",2),r([pe({type:Boolean,attribute:"auto-validate"})],n.prototype,"autoValidate",2),r([pe({type:Boolean})],n.prototype,"invalid",2),r([H_()],n.prototype,"_invalid",2),n},ea=U_`
  /* Inner element reset */
  .input {
    flex: 1;
    min-width: 0;
    --wa-transition-fast: var(--wa-transition-normal);
    position: relative;
  }

  /* Label base */
  .input::part(label) {
    position: absolute;
    top: 0;
    font-weight: var(--ha-font-weight-normal);
    font-family: var(--ha-font-family-body);
    transition: all var(--wa-transition-normal) ease-in-out;
    color: var(--secondary-text-color);
    line-height: var(--ha-line-height-condensed);
    z-index: 1;
    pointer-events: none;
    font-size: var(--ha-font-size-m);
  }

  /* Invalid label */
  :host(:focus-within) .input.invalid::part(label),
  .input.invalid:not([disabled])::part(label) {
    color: var(--ha-color-fill-danger-loud-resting);
  }

  /* Base common */
  .input::part(base) {
    background-color: var(--ha-color-form-background);
    border-top-left-radius: var(--ha-border-radius-sm);
    border-top-right-radius: var(--ha-border-radius-sm);
    border-bottom-left-radius: var(--ha-border-radius-square);
    border-bottom-right-radius: var(--ha-border-radius-square);
    border: none;
    position: relative;
    transition: background-color var(--wa-transition-normal) ease-in-out;
  }

  /* Focus outline removal */
  :host(:focus-within) .input::part(base) {
    outline: none;
  }

  /* Hint */
  .input::part(hint) {
    min-height: var(--ha-space-5);
    margin-block-start: 0;
    margin-inline-start: var(--ha-space-3);
    font-size: var(--ha-font-size-s);
    display: flex;
    align-items: center;
    color: var(--ha-color-text-secondary);
  }

  .input.hint-hidden::part(hint) {
    height: 0;
    min-height: 0;
  }

  /* Error hint text */
  .error {
    color: var(--ha-color-on-danger-quiet);
  }
`});import"@home-assistant/webawesome/dist/components/animation/animation.js";import"@home-assistant/webawesome/dist/components/input/input.js";import{HasSlotController as W_}from"@home-assistant/webawesome/dist/internal/slot.js";import{mdiClose as q_,mdiEye as j_,mdiEyeOff as K_}from"@mdi/js";import{css as G_,html as Uo,LitElement as Y_,nothing as cr}from"lit";import{customElement as Z_,property as Me,query as X_,state as Q_}from"lit/decorators.js";import{classMap as rl}from"lit/directives/class-map.js";import{ifDefined as J_}from"lit/directives/if-defined.js";var U,Ho=d(()=>{L();Qn();F();Xe();ee();el();il();U=class extends Jn(Y_){constructor(){super(...arguments);this.appearance="material";this.type="text";this.withClear=!1;this.passwordToggle=!1;this.passwordVisible=!1;this.withoutSpinButtons=!1;this.autocorrect=!1;this.insetLabel=!1;this._hasSlotController=new W_(this,"label","hint","input","start");this._syncStartSlotWidth=()=>{let t=this._input?.shadowRoot?.querySelector('[part~="start"]')?.offsetWidth??0;t>0&&!this._insetLabel?(this.style.setProperty("--start-slot-width",`calc(${t}px + var(--ha-space-1))`),this.style.setProperty("--input-padding-inline-start","var(--ha-space-1)")):(this.style.removeProperty("--start-slot-width"),this.style.removeProperty("--input-padding-inline-start"))};this._syncFromNativeInput=()=>{this.syncFromNativeInput()}}get _formControl(){return this._input}showPicker(){this._input?.showPicker()}stepUp(){this._input?.stepUp()}stepDown(){this._input?.stepDown()}syncFromNativeInput(){let e=this._getNativeInput();if(!e)return!1;let t=e.value;return((this._input?this._input.value:this.value)??"")===t?!1:(this._input&&(this._input.value=t),this._handleInput(),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),!0)}reportValidity(){return this.syncFromNativeInput(),super.reportValidity()}connectedCallback(){super.connectedCallback(),this.addEventListener("focusin",this._syncFromNativeInput)}updated(e){super.updated(e),this._syncAriaInvalid(),(e.has("insetLabel")||e.has("inputPrefix")||e.has("label"))&&this._syncStartSlot()}get _insetLabel(){return this.insetLabel||!!this.inputPrefix&&!!this.label}async _syncStartSlot(){await this._input?.updateComplete,this._syncStartSlotWidth(),this._insetLabel?this._startSlotResizeObserver?.disconnect():this._observeStartSlot()}async _syncAriaInvalid(){await this._input?.updateComplete,this._getNativeInput()?.setAttribute("aria-invalid",this.invalid||this._invalid?"true":"false")}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("focusin",this._syncFromNativeInput),this._startSlotResizeObserver?.disconnect()}render(){let e=this.label?!1:this._hasSlotController.test("label"),t=this.hint?!1:this._hasSlotController.test("hint"),o=!!this.inputPrefix||this._hasSlotController.test("start"),a=this._insetLabel;return Uo`
      <wa-input
        .type=${this.type}
        .value=${this.value??null}
        .withClear=${this.withClear}
        .placeholder=${this.placeholder}
        .readonly=${this.readonly}
        .passwordToggle=${this.passwordToggle}
        .passwordVisible=${this.passwordVisible}
        .withoutSpinButtons=${this.withoutSpinButtons}
        .required=${this.required}
        .pattern=${this.pattern}
        .minlength=${this.minlength}
        .maxlength=${this.maxlength}
        .min=${this.min}
        .max=${this.max}
        .step=${this.step}
        .autocapitalize=${this.autocapitalize||void 0}
        .autocorrect=${this.autocorrect?"on":"off"}
        .autocomplete=${this.autocomplete}
        .autofocus=${this.autofocus}
        .enterkeyhint=${this.enterkeyhint||void 0}
        .spellcheck=${this.spellcheck}
        .inputmode=${this.inputmode||void 0}
        .name=${this.name}
        .disabled=${this.disabled}
        .inputId=${this.inputId||"input"}
        .accessibleLabel=${this.accessibleLabel??""}
        class=${rl({input:!0,invalid:this.invalid||this._invalid,"label-raised":this.value!==void 0&&this.value!==""||this.label&&this.placeholder||o&&a,"no-label":!this.label,"hint-hidden":!this.hint&&!t&&!this.required&&!this._invalid&&!this.invalid})}
        @input=${this._handleInput}
        @change=${this._handleChange}
        @blur=${this._handleBlur}
        @wa-invalid=${this._handleInvalid}
        exportparts="base:wa-base, hint:wa-hint, input:wa-input"
      >
        ${this.label||e?Uo`<slot name="label" slot="label"
                >${this.label?this._renderLabel(this.label,this.required):cr}</slot
              >`:cr}
        <slot name="start" slot="start" @slotchange=${this._syncStartSlotWidth}>
          ${this.renderStartDefault()}
        </slot>
        ${this.inputPrefix?Uo`<span
                class=${rl({prefix:!0,inset:a&&!!this.label})}
                slot="start"
                >${this.inputPrefix}</span
              >`:cr}
        ${this.inputSuffix?Uo`<span slot="end">${this.inputSuffix}</span>`:cr}
        <slot name="end" slot="end"> ${this.renderEndDefault()} </slot>
        <slot name="clear-button" slot="clear-button">
          <ha-icon-button
            @click=${this._handleClearClick}
            .label=${this.i18n?.localize?.("ui.components.input.clear")||"Clear"}
            .path=${q_}
          ></ha-icon-button>
        </slot>
        <slot name="password-toggle-button" slot="password-toggle-button">
          <ha-icon-button
            @keydown=${Pi}
            @click=${this._handlePasswordToggle}
            .label=${this.i18n?.localize?.(`ui.components.input.${this.passwordVisible?"hide_password":"show_password"}`)||(this.passwordVisible?"Hide password":"Show password")}
            .path=${this.passwordVisible?K_:j_}
          ></ha-icon-button>
        </slot>
        <div
          slot="hint"
          class=${rl({error:this.invalid||this._invalid})}
          role=${J_(this.invalid||this._invalid?"alert":void 0)}
          aria-live="polite"
        >
          ${this._invalid||this.invalid?this.validationMessage||this._input?.validationMessage:this.hint||(t?Uo`<slot name="hint"></slot>`:cr)}
        </div>
      </wa-input>
    `}renderStartDefault(){return cr}renderEndDefault(){return cr}_observeStartSlot(){if(typeof ResizeObserver>"u")return;let e=this._input?.shadowRoot?.querySelector('[part~="start"]');e&&(this._startSlotResizeObserver?.disconnect(),this._startSlotResizeObserver=new ResizeObserver(()=>this._syncStartSlotWidth()),this._startSlotResizeObserver.observe(e))}_handleClearClick(){this._input?.clear()}_handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}_getNativeInput(){return this._input?.input??void 0}};U.styles=[ea,G_`
      :host {
        display: flex;
        align-items: flex-start;
        padding-top: var(--ha-input-padding-top);
        padding-bottom: var(--ha-input-padding-bottom, var(--ha-space-2));
        text-align: var(--ha-input-text-align, start);
      }
      :host([appearance="outlined"]) {
        padding-bottom: var(--ha-input-padding-bottom);
      }

      wa-input::part(label) {
        padding-inline-start: calc(
          var(--start-slot-width, 0px) + var(--ha-space-4)
        );
        padding-inline-end: var(--ha-space-4);
        padding-top: var(--ha-space-5);
      }

      :host([appearance="material"]:focus-within) wa-input::part(label) {
        color: var(--primary-color);
      }

      wa-input.label-raised::part(label),
      :host(:focus-within) wa-input::part(label),
      :host([type="date"]) wa-input::part(label),
      :host([type="color"]) wa-input::part(label) {
        padding-top: var(--ha-space-3);
        font-size: var(--ha-font-size-xs);
      }

      wa-input::part(base) {
        height: 56px;
        padding: 0 var(--ha-space-4);
      }

      :host([appearance="outlined"]) wa-input.no-label::part(base) {
        height: 32px;
        padding: 0 var(--ha-space-2);
      }

      :host([appearance="outlined"]) wa-input::part(base) {
        border: 1px solid var(--ha-color-border-neutral-quiet);
        background-color: var(--card-background-color);
        border-radius: var(--ha-border-radius-md);
        transition: border-color var(--wa-transition-normal) ease-in-out;
      }

      :host([appearance="material"]) ::part(base)::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 1px;
        background-color: var(--ha-color-border-neutral-loud);
        transition:
          height var(--wa-transition-normal) ease-in-out,
          background-color var(--wa-transition-normal) ease-in-out;
      }

      :host([appearance="material"]:focus-within) wa-input::part(base)::after {
        height: 2px;
        background-color: var(--primary-color);
      }

      :host([appearance="material"]:focus-within)
        wa-input.invalid::part(base)::after,
      :host([appearance="material"])
        wa-input.invalid:not([disabled])::part(base)::after {
        background-color: var(--ha-color-border-danger-normal);
      }

      wa-input::part(input) {
        padding-top: var(--ha-space-3);
        padding-inline-start: var(--input-padding-inline-start, 0);
      }

      wa-input.no-label::part(input) {
        padding-top: 0;
      }
      :host([type="color"]) wa-input::part(input) {
        padding-top: var(--ha-space-6);
        padding-bottom: 2px;
        cursor: pointer;
      }
      :host([type="color"]) wa-input.no-label::part(input) {
        padding: var(--ha-space-2);
      }
      :host([type="color"]) wa-input.no-label::part(base) {
        padding: 0;
      }
      wa-input::part(input)::placeholder {
        color: var(--ha-color-neutral-60);
      }

      wa-input::part(base):hover {
        background-color: var(--ha-color-form-background-hover);
      }

      :host([appearance="outlined"]) wa-input::part(base):hover {
        border-color: var(--ha-color-border-neutral-normal);
      }
      :host([appearance="outlined"]:focus-within) wa-input::part(base) {
        border-color: var(--primary-color);
      }

      wa-input:disabled::part(base) {
        background-color: var(--ha-color-form-background-disabled);
      }

      wa-input:disabled::part(label) {
        opacity: 0.5;
      }

      wa-input::part(end) {
        color: var(--ha-color-text-secondary);
      }

      .prefix {
        color: var(--ha-color-text-secondary);
      }

      .prefix.inset {
        margin: var(--ha-space-3) 0 0;
      }

      ha-icon-button {
        display: flex;
        align-items: center;
        color: var(--ha-color-text-secondary);
      }

      :host([appearance="outlined"]) wa-input.no-label {
        --ha-icon-button-size: 24px;
        --mdc-icon-size: 18px;
      }
    `],r([Me({reflect:!0})],U.prototype,"appearance",2),r([Me({reflect:!0})],U.prototype,"type",2),r([Me({type:Boolean,attribute:"with-clear"})],U.prototype,"withClear",2),r([Me({type:Boolean,attribute:"password-toggle"})],U.prototype,"passwordToggle",2),r([Me({type:Boolean,attribute:"password-visible"})],U.prototype,"passwordVisible",2),r([Me({type:Boolean,attribute:"without-spin-buttons"})],U.prototype,"withoutSpinButtons",2),r([Me()],U.prototype,"pattern",2),r([Me()],U.prototype,"min",2),r([Me()],U.prototype,"max",2),r([Me()],U.prototype,"step",2),r([Me({type:Boolean})],U.prototype,"autocorrect",2),r([Me({type:Boolean,attribute:"inset-label"})],U.prototype,"insetLabel",2),r([Me({attribute:"input-prefix"})],U.prototype,"inputPrefix",2),r([Me({attribute:"input-suffix"})],U.prototype,"inputSuffix",2),r([Me({attribute:"accessible-label"})],U.prototype,"accessibleLabel",2),r([Me({attribute:"input-id"})],U.prototype,"inputId",2),r([X_("wa-input")],U.prototype,"_input",2),r([Q_(),g({context:I,subscribe:!0})],U.prototype,"i18n",2),U=r([Z_("ha-input")],U)});import{mdiMagnify as ev}from"@mdi/js";import{css as tv,html as iv}from"lit";import{customElement as rv}from"lit/decorators.js";var Bo,xp=d(()=>{Ho();Bo=class extends U{constructor(){super(),this.withClear=!0,this.autocomplete=this.autocomplete||"off"}willUpdate(n){super.willUpdate(n),!this.label&&!this.placeholder&&(!this.hasUpdated||n.has("_i18n"))&&(this.placeholder=this.i18n?.localize?.("ui.common.search")||"Search")}renderStartDefault(){return iv`<ha-svg-icon slot="start" .path=${ev}></ha-svg-icon>`}};Bo.styles=[...U.styles,tv`
      :host([appearance="outlined"]) wa-input.no-label::part(base) {
        height: var(--ha-input-search-height, 40px);
        border-radius: var(
          --ha-input-search-border-radius,
          var(--ha-border-radius-md)
        );
      }
    `],Bo=r([rv("ha-input-search")],Bo)});import{css as ov}from"lit";import{customElement as nv,property as Ep}from"lit/decorators.js";var St,Wo=d(()=>{v();Zs();St=class extends be{constructor(){super(...arguments);this.interactive=!1;this.active=!1;this.defaultRole="listitem"}connectedCallback(){super.connectedCallback(),this.hasAttribute("ha-list-item")||this.setAttribute("ha-list-item",""),this.hasAttribute("role")||this.setAttribute("role",this.defaultRole);let e={item:this};p(this,"ha-list-item-register",e),this._list=e.list}disconnectedCallback(){super.disconnectedCallback(),this._list&&(p(this._list,"ha-list-item-unregister",{item:this}),this._list=void 0)}updated(e){super.updated(e),this._list&&(e.has("disabled")&&e.get("disabled")!==void 0||e.has("interactive")&&e.get("interactive")!==void 0)&&this._list.requestListItemsUpdate()}activate(){this.click()}};St.styles=[be.styles,ov`
      :host {
        --ha-list-item-focus-radius: var(--ha-border-radius-sm);
        --ha-list-item-focus-width: 2px;
        --ha-list-item-focus-width-start: var(--ha-space-2);
        --ha-list-item-focus-offset: -2px;
        --ha-list-item-focus-background: var(
          --ha-color-fill-neutral-quiet-hover
        );
      }
      :host(:focus) {
        outline: none;
      }
      .base {
        border-radius: var(--ha-list-item-focus-radius);
        outline: var(--ha-list-item-focus-width) solid transparent;
        outline-offset: var(--ha-list-item-focus-offset);
        transition:
          outline-color var(--ha-animation-duration-fast) ease-out,
          background-color var(--ha-animation-duration-fast) ease-out;
      }
      @keyframes ha-list-item-focus-in {
        from {
          outline-width: var(--ha-list-item-focus-width-start);
          outline-offset: calc(-1 * var(--ha-list-item-focus-width-start));
        }
        to {
          outline-width: var(--ha-list-item-focus-width);
          outline-offset: var(--ha-list-item-focus-offset);
        }
      }
      :host(:focus-visible) .base {
        outline-color: var(--ha-color-focus);
        background-color: var(--ha-list-item-focus-background);
        animation: ha-list-item-focus-in var(--ha-animation-duration-normal)
          ease-in;
      }
      :host([active]:not([disabled])) .base {
        background-color: var(
          --ha-list-item-active-background,
          var(--ha-list-item-focus-background)
        );
      }
    `],r([Ep({type:Boolean,reflect:!0})],St.prototype,"interactive",2),r([Ep({type:Boolean,reflect:!0})],St.prototype,"active",2),St=r([nv("ha-list-item-base")],St)});import wp from"@home-assistant/webawesome/dist/components/checkbox/checkbox.js";import{css as av}from"lit";import{customElement as sv,property as lv}from"lit/decorators.js";var qo,ol=d(()=>{qo=class extends wp{constructor(){super(...arguments);this.variant="brand"}get value(){return this._value??null}set value(e){this._value=e}static get styles(){return[wp.styles,av`
        :host {
          --wa-form-control-toggle-size: var(--ha-checkbox-size, 20px);
          --wa-form-control-border-color: var(
            --ha-checkbox-border-color,
            var(--ha-color-border-neutral-normal)
          );
          --wa-form-control-background-color: var(
            --ha-checkbox-background-color,
            var(--wa-form-control-background-color)
          );
          --checked-icon-color: var(
            --ha-checkbox-checked-icon-color,
            var(--checkbox-on-fill-color)
          );

          --wa-form-control-activated-color: var(
            --ha-checkbox-checked-background-color,
            var(--checkbox-fill-color)
          );
          -webkit-tap-highlight-color: transparent;

          --checkbox-fill-color: var(--ha-color-fill-primary-loud-resting);
          --checkbox-fill-color-hover: var(--ha-color-fill-primary-loud-hover);
          --checkbox-on-fill-color: var(--wa-color-brand-on-loud);

          --checked-icon-scale: var(--ha-checkbox-checked-icon-scale, 0.9);
          --wa-form-control-required-content: var(
            --ha-checkbox-required-marker,
            var(--ha-input-required-marker, "*")
          );
          --wa-form-control-required-content-offset: var(
            --ha-checkbox-required-marker-offset,
            0.1rem
          );
        }

        :host([variant="neutral"]) {
          --checkbox-fill-color: var(--ha-color-fill-neutral-loud-resting);
          --checkbox-fill-color-hover: var(--ha-color-fill-neutral-loud-hover);
          --checkbox-on-fill-color: var(--ha-color-on-neutral-loud);
        }

        :host([variant="success"]) {
          --checkbox-fill-color: var(--ha-color-fill-success-loud-resting);
          --checkbox-fill-color-hover: var(--ha-color-fill-success-loud-hover);
          --checkbox-on-fill-color: var(--ha-color-on-success-loud);
        }

        :host([variant="warning"]) {
          --checkbox-fill-color: var(--ha-color-fill-warning-loud-resting);
          --checkbox-fill-color-hover: var(--ha-color-fill-warning-loud-hover);
          --checkbox-on-fill-color: var(--ha-color-on-warning-loud);
        }

        :host([variant="danger"]) {
          --checkbox-fill-color: var(--ha-color-fill-danger-loud-resting);
          --checkbox-fill-color-hover: var(--ha-color-fill-danger-loud-hover);
          --checkbox-on-fill-color: var(--ha-color-on-danger-loud);
        }

        [part~="base"] {
          align-items: center;
          gap: var(--ha-space-2);
        }

        [part~="control"] {
          border-radius: var(
            --ha-checkbox-border-radius,
            var(--ha-border-radius-sm)
          );
          border-width: var(
            --ha-checkbox-border-width,
            var(--ha-border-width-md)
          );
          margin-inline-end: 0;
        }

        [part~="control"]::before {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100%;
          height: 100%;
          min-width: var(--ha-checkbox-min-touch-size, 40px);
          min-height: var(--ha-checkbox-min-touch-size, 40px);
        }

        label:has(input:disabled) [part~="control"]::before {
          pointer-events: none;
        }

        [part~="label"] {
          line-height: 1;
        }

        #hint {
          font-size: var(--ha-font-size-xs);
          color: var(--ha-color-text-secondary);
        }

        label:has(input:not(:disabled)):hover {
          --wa-form-control-border-color: var(
            --ha-checkbox-border-color-hover,
            var(--ha-checkbox-border-color, var(--ha-color-border-neutral-loud))
          );
        }

        label:has(input:not(:disabled)):hover [part~="control"] {
          background-color: var(
            --ha-checkbox-background-color-hover,
            var(--ha-color-form-background-hover)
          );
        }

        label:has(input:checked:not(:disabled)):hover [part~="control"],
        label:has(input:indeterminate:not(:disabled)):hover [part~="control"] {
          background-color: var(
            --ha-checkbox-checked-background-color-hover,
            var(--checkbox-fill-color-hover)
          );
          border-color: var(
            --ha-checkbox-checked-background-color-hover,
            var(--checkbox-fill-color-hover)
          );
        }
      `]}};r([lv({reflect:!0})],qo.prototype,"variant",2),qo=r([sv("ha-checkbox")],qo)});import{css as cv,html as dv,LitElement as pv}from"lit";import{customElement as uv,property as Sp,query as mv,state as Cp}from"lit/decorators.js";import{classMap as hv}from"lit/directives/class-map.js";var fv,gv,bv,yv,_v,vv,xv,ta,Tp,ti,nl=d(()=>{fv=150,gv=225,bv=.2,yv=10,_v=75,vv=.35,xv=["click","contextmenu","pointercancel","pointerdown","pointerenter","pointerleave","pointerup","touchend"],ta=i=>i.pointerType==="touch",Tp=i=>new Promise(n=>{setTimeout(n,i)}),ti=class extends pv{constructor(){super(...arguments);this.disabled=!1;this.htmlFor=null;this._hovered=!1;this._pressed=!1;this._control=null;this._attachedControl=null;this._state="inactive"}get control(){if(this.htmlFor===null)return this._control??this.parentElement;let e=this.getRootNode();if(!this.htmlFor||!(e instanceof Document||e instanceof ShadowRoot))return null;let t=e.querySelector(`#${this.htmlFor}`);return t instanceof HTMLElement?t:null}set control(e){e?this.attach(e):this.detach()}attach(e){this._control=e,this.htmlFor=null,this._listenTo(e)}detach(){this._control=null,this.htmlFor="",this._listenTo(null)}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true"),this._listenTo(this.control)}disconnectedCallback(){super.disconnectedCallback(),this._listenTo(null),this._state="inactive",this._startEvent=void 0,this._hovered=!1,this._pressed=!1}willUpdate(e){e.has("disabled")&&this.disabled&&(this._hovered=!1,this._pressed=!1)}updated(e){e.has("htmlFor")&&this.isConnected&&this._listenTo(this.control)}render(){return dv`<div
      class="surface ${hv({hovered:this._hovered,pressed:this._pressed})}"
    >
      <div class="hover"></div>
      <div class="press"></div>
    </div>`}handleEvent(e){if(!(this.disabled||window.matchMedia?.("(forced-colors: active)").matches)){if(e.type==="click"){this._handleClick();return}if(!(e.type==="contextmenu"&&this._startEvent&&ta(this._startEvent))){if(e.type==="contextmenu"||e.type==="touchend"){this._endPress();return}if(!(!(e instanceof PointerEvent)||!this._shouldReact(e)))switch(e.type){case"pointerdown":this._handlePointerdown(e);break;case"pointerup":this._handlePointerup();break;case"pointercancel":this._endPress();break;case"pointerenter":this._hovered=!0,this._state==="waiting-for-click"&&(e.buttons===1?this._pressed=!0:this._endPress());break;case"pointerleave":this._hovered=!1,this._state==="waiting-for-click"&&(this._pressed=!1);break}}}}_listenTo(e){if(e!==this._attachedControl){for(let t of xv)this._attachedControl?.removeEventListener(t,this),e?.addEventListener(t,this);this._attachedControl=e}}_shouldReact(e){return!e.isPrimary||this._startEvent&&this._startEvent.pointerId!==e.pointerId?!1:e.type==="pointerenter"||e.type==="pointerleave"?!ta(e):ta(e)||e.buttons===1}async _handlePointerdown(e){if(this._startEvent=e,!ta(e)){this._state="waiting-for-click",this._startPress(e);return}this._state="touch-delay",await Tp(fv),this._state==="touch-delay"&&(this._state="holding",this._startPress(e))}_handlePointerup(){if(this._state==="holding"){this._state="waiting-for-click";return}this._state==="touch-delay"&&(this._state="waiting-for-click",this._startPress(this._startEvent))}_handleClick(){if(this._state==="waiting-for-click"){this._endPress();return}this._state==="inactive"&&(this._startPress(),this._endPress())}_startPress(e){let t=this._pressEl;if(!t)return;this._pressed=!0;let o="currentCSSZoom"in this?this.currentCSSZoom:1,a=this.getBoundingClientRect(),s=a.width/o,l=a.height/o,c=Math.max(s,l),u=Math.max(vv*c,_v),m=Math.max(1,Math.floor(c*bv)),h=(Math.sqrt(s**2+l**2)+yv+u)/m,b=(e?(e.clientX-a.left)/o:s/2)-m/2,R=(e?(e.clientY-a.top)/o:l/2)-m/2,P=(s-m)/2,S=(l-m)/2;t.style.transitionProperty="opacity",t.style.width=`${m}px`,t.style.height=`${m}px`,t.style.transform=`translate(${b}px, ${R}px) scale(1)`,t.getBoundingClientRect(),t.style.transitionProperty="",t.style.transform=`translate(${P}px, ${S}px) scale(${h})`,this._pressStart=performance.now()}async _endPress(){this._startEvent=void 0,this._state="inactive";let e=this._pressStart,t=e===void 0?0:gv-(performance.now()-e);t>0&&(await Tp(t),this._pressStart!==e)||(this._pressed=!1)}};ti.styles=cv`
    :host {
      display: flex;
      margin: auto;
      pointer-events: none;
    }
    :host([disabled]) {
      display: none;
    }
    @media (forced-colors: active) {
      :host {
        display: none;
      }
    }
    :host,
    .surface {
      border-radius: inherit;
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      overflow: hidden;
    }
    .surface {
      -webkit-tap-highlight-color: transparent;
    }
    .hover,
    .press {
      position: absolute;
      opacity: 0;
    }
    .hover {
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background-color: var(
        --ha-ripple-hover-color,
        var(--ha-ripple-color, var(--secondary-text-color))
      );
      transition:
        opacity var(--ha-ripple-hover-duration, 15ms) linear,
        background-color var(--ha-ripple-hover-duration, 15ms) linear;
    }
    .hovered .hover {
      opacity: var(--ha-ripple-hover-opacity, 0.08);
    }
    .press {
      top: 0;
      left: 0;
      transform-origin: center center;
      background: radial-gradient(
        closest-side,
        var(
            --ha-ripple-pressed-color,
            var(--ha-ripple-color, var(--secondary-text-color))
          )
          65%,
        transparent 100%
      );
      background: radial-gradient(
        closest-side,
        var(
            --ha-ripple-pressed-color,
            var(--ha-ripple-color, var(--secondary-text-color))
          )
          max(100% - 70px, 65%),
        transparent 100%
      );
      transition-property: opacity, transform;
      transition-duration: 375ms, 450ms;
      transition-timing-function: linear, cubic-bezier(0.2, 0, 0, 1);
    }
    .pressed .press {
      opacity: var(--ha-ripple-pressed-opacity, 0.12);
      transition-duration: 105ms, 450ms;
    }
    @media (prefers-reduced-motion: reduce) {
      .press {
        transition-property: opacity;
      }
    }
  `,r([Sp({type:Boolean,reflect:!0})],ti.prototype,"disabled",2),r([Sp({attribute:"for",reflect:!0})],ti.prototype,"htmlFor",2),r([Cp()],ti.prototype,"_hovered",2),r([Cp()],ti.prototype,"_pressed",2),r([mv(".press")],ti.prototype,"_pressEl",2),ti=r([uv("ha-ripple")],ti)});import{css as Ev,html as al,nothing as sl}from"lit";import{customElement as wv,property as jo,state as Sv}from"lit/decorators.js";var Be,ia=d(()=>{He();ol();nl();Wo();Be=class extends St{constructor(){super(...arguments);this.selected=!1;this.indeterminate=!1;this.appearance="line";this.selectionPosition="start";this.defaultRole="option";this.interactive=!0}update(e){if(super.update(e),e.has("selected")&&this.setAttribute("aria-selected",this.selected?"true":"false"),e.has("disabled")&&this.setAttribute("aria-disabled",this.disabled?"true":"false"),e.has("indeterminate")||e.has("_localize")){let t=this.indeterminate?this._localize?.("ui.components.list-item-option.partly_selected"):void 0;t?this.setAttribute("aria-description",t):this.removeAttribute("aria-description")}}_renderBase(e){return al`<div part="base" class="base" id="item">
      ${this._renderRipple()}${this.selectionPosition==="start"?this._renderCheckbox():sl}${e}${this.selectionPosition==="end"?this._renderCheckbox():sl}
    </div>`}_renderRipple(){return al`<ha-ripple
      part="ripple"
      for="item"
      ?disabled=${this.disabled}
    ></ha-ripple>`}_renderCheckbox(){return this.appearance!=="checkbox"?sl:al`<div part="checkbox" class="checkbox" inert>
      <ha-checkbox
        .checked=${this.selected}
        .indeterminate=${this.indeterminate}
        .disabled=${this.disabled}
      ></ha-checkbox>
    </div>`}};Be.styles=[St.styles,Ev`
      :host {
        cursor: pointer;
        --ha-ripple-color: var(--primary-text-color);
        --ha-list-item-selected-background: var(
          --ha-color-fill-primary-quiet-resting,
          rgba(var(--rgb-primary-color), 0.08)
        );
      }
      :host([disabled]) {
        cursor: default;
      }
      .base {
        cursor: inherit;
      }
      :host([appearance="line"][selected]:not([disabled])) .base {
        background-color: var(--ha-list-item-selected-background);
      }
      /* The keyboard highlight stays visible on the selected option. */
      :host([appearance="line"][active]:not([disabled])) .base {
        background-color: var(
          --ha-list-item-active-background,
          var(--ha-list-item-focus-background)
        );
      }
      :host([appearance="line"][selected]:not([disabled])) {
        color: var(--primary-color);
      }
      .checkbox {
        display: flex;
        align-items: center;
        flex: 0 0 auto;
        pointer-events: none;
      }
      .checkbox ha-checkbox {
        pointer-events: none;
      }
      ha-checkbox::part(base) {
        gap: 0;
      }
    `],r([jo({type:Boolean,reflect:!0})],Be.prototype,"selected",2),r([jo({type:Boolean,reflect:!0})],Be.prototype,"indeterminate",2),r([jo({type:String})],Be.prototype,"value",2),r([jo({type:String,reflect:!0})],Be.prototype,"appearance",2),r([jo({type:String,reflect:!0,attribute:"selection-position"})],Be.prototype,"selectionPosition",2),r([Sv(),B()],Be.prototype,"_localize",2),Be=r([wv("ha-list-item-option")],Be)});var kp,Ip,Dp=d(()=>{kp=i=>{let n=[],e=i;for(;e;){n.push(e);let t=e.parentNode;if(t instanceof ShadowRoot)e=t.host;else if(t)e=t;else{let o=e.getRootNode();e=o instanceof ShadowRoot?o.host:null}}return n.reverse()},Ip=(i,n)=>{if(i===n)return 0;let e=kp(i),t=kp(n),o=0;for(;o<e.length&&o<t.length&&e[o]===t[o];)o++;return o===0?0:o===e.length?-1:o===t.length?1:e[o].compareDocumentPosition(t[o])&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}});import{css as Cv,html as Tv,LitElement as kv}from"lit";import{customElement as Iv,property as ll}from"lit/decorators.js";import{tinykeys as Dv}from"tinykeys";var mt,ra=d(()=>{Dp();v();Jt();mt=class extends kv{constructor(){super(...arguments);this.wrapFocus=!1;this.virtualFocus=!1;this.ariaLabel=null;this.items=[];this.hostRole="list";this.activeItemIndex=-1;this.firstFocusableIndex=-1;this.lastFocusableIndex=-1;this.hasFocusableItem=!1;this._listItemsUpdatePending=!1;this.onItemRegister=e=>{e.stopPropagation();let t=e.detail.item;if(e.detail.list=this,this.items.includes(t))return;let o=[...this.items,t];o.sort(Ip),this.items=o,this.updateListItems()};this.onItemUnregister=e=>{e.stopPropagation();let t=e.detail.item;this.items.includes(t)&&(this.items=this.items.filter(o=>o!==t),this.updateListItems(),t===this._activeItem&&queueMicrotask(()=>{this._activeItem===t&&!this.items.includes(t)&&(this._activeItem=void 0,this.updateListItems())}))};this.onFocusIn=e=>{let t=e.composedPath();for(let o=0;o<this.items.length;o++)if(t.includes(this.items[o])){this._activeItem=this.items[o],o!==this.activeItemIndex&&(this.activeItemIndex=o,this.applyActive(!1));return}};this._ignoreKeyEvent=e=>{if(this.virtualFocus||e.repeat&&(e.key==="Enter"||e.key===" ")||e.isComposing||(e.key==="Enter"||e.key===" ")&&!e.composedPath()[0].hasAttribute?.("ha-list-item"))return!0;let t=e.target;return!!t&&t!==e.currentTarget&&t.matches("[contenteditable],input,select,textarea")};this._onForward=e=>{this.moveFocus(e,this._targetIndex("next"))};this._onBack=e=>{this.moveFocus(e,this._targetIndex("previous"))};this._onHome=e=>{this.moveFocus(e,this._targetIndex("first"))};this._onEnd=e=>{this.moveFocus(e,this._targetIndex("last"))};this._onPageDown=e=>{this.moveFocus(e,this._targetIndex("next-page"))};this._onPageUp=e=>{this.moveFocus(e,this._targetIndex("previous-page"))};this.onActivate=e=>{if(!this.isFocusable(this.activeItemIndex))return;e.preventDefault();let t=this.items[this.activeItemIndex];t.activate(),p(this,"ha-list-activated",{index:this.activeItemIndex,item:t})}}connectedCallback(){super.connectedCallback(),this.hasAttribute("ha-list")||this.setAttribute("ha-list",""),!this.hasAttribute("role")&&this.hostRole&&this.setAttribute("role",this.hostRole),this._unbindKeys=Dv(this,{ArrowDown:this._onForward,ArrowUp:this._onBack,Home:this._onHome,End:this._onEnd,PageDown:this._onPageDown,PageUp:this._onPageUp,Enter:this.onActivate,Space:this.onActivate},{ignore:this._ignoreKeyEvent}),this.addEventListener("focusin",this.onFocusIn),this.addEventListener("ha-list-item-register",this.onItemRegister),this.addEventListener("ha-list-item-unregister",this.onItemUnregister)}disconnectedCallback(){super.disconnectedCallback(),this._unbindKeys?.(),this._unbindKeys=void 0,this.removeEventListener("focusin",this.onFocusIn),this.removeEventListener("ha-list-item-register",this.onItemRegister),this.removeEventListener("ha-list-item-unregister",this.onItemUnregister)}focus(e){if(!this.itemCount){super.focus(e);return}this.focusItemAtIndex(this.activeItemIndex>=0?this.activeItemIndex:0)}focusItemAtIndex(e){e<0||this.setActiveItemIndex(e,!0)}getActiveItemIndex(){return this.activeItemIndex}moveActiveItem(e){this.hasFocusableItem&&this.moveActiveTo(this._targetIndex(e))}clearActiveItem(){this.activeItemIndex=-1,this._activeItem=void 0,this.applyActive(!1)}setActiveItemIndex(e,t=!1){if(!this.hasFocusableItem){this.activeItemIndex=-1;return}this.activeItemIndex=Math.max(0,Math.min(this.itemCount-1,e)),this.isFocusable(this.activeItemIndex)||(this.activeItemIndex=this.firstFocusableIndex),this._activeItem=this.items[this.activeItemIndex],this.applyActive(t)}requestListItemsUpdate(){this._listItemsUpdatePending||(this._listItemsUpdatePending=!0,queueMicrotask(()=>{this._listItemsUpdatePending=!1,this.updateListItems()}))}updateListItems(){this.recomputeFocusableIndexes();let e=this._activeItem?this.items.indexOf(this._activeItem):-1;e!==-1&&(this.activeItemIndex=e),this.virtualFocus?(this.activeItemIndex>=this.itemCount||!this.isFocusable(this.activeItemIndex))&&(this.activeItemIndex=-1):this.isFocusable(this.activeItemIndex)||(this.activeItemIndex=this.firstFocusableIndex,e!==-1&&(this._activeItem=this.items[this.activeItemIndex])),this._activeItem||(this._activeItem=this.items[this.activeItemIndex]),this.applyActive(!1)}recomputeFocusableIndexes(){let e=-1,t=-1;for(let o=0;o<this.itemCount;o++)this.isFocusable(o)&&(e===-1&&(e=o),t=o);this.firstFocusableIndex=e,this.lastFocusableIndex=t,this.hasFocusableItem=e!==-1}render(){return Tv`<div part="base" class="base ha-scrollbar">
      <slot></slot>
    </div>`}isFocusable(e){let t=this.items[e];return!!t&&t.interactive&&!t.disabled}applyActive(e){if(this.virtualFocus){this.items.forEach((t,o)=>{t.removeAttribute("tabindex"),t.active=o===this.activeItemIndex}),e&&this.activeItemIndex>=0&&this.items[this.activeItemIndex]?.scrollIntoView({block:"nearest"});return}this.items.forEach((t,o)=>{if(!t.interactive||t.disabled){t.removeAttribute("tabindex");return}t.tabIndex=o===this.activeItemIndex?0:-1}),e&&this.activeItemIndex>=0&&this.items[this.activeItemIndex]?.focus()}_targetIndex(e){switch(e){case"next":return this._stepIndex(this.activeItemIndex,1);case"previous":return this._stepIndex(this.activeItemIndex,-1);case"first":return this.firstFocusableIndex;case"last":return this.lastFocusableIndex;case"next-page":return this._stepIndex(this.activeItemIndex,1,this.getPageSize());case"previous-page":return this._stepIndex(this.activeItemIndex,-1,this.getPageSize())}return-1}getPageSize(){return 10}moveFocus(e,t){this.hasFocusableItem&&(e.preventDefault(),this.moveActiveTo(t))}moveActiveTo(e){e<0||e===this.activeItemIndex||(this.activeItemIndex=e,this._activeItem=this.items[e],this.applyActive(!0))}get itemCount(){return this.items.length}_stepIndex(e,t,o=1){let a=this.itemCount;if(!a||!this.hasFocusableItem)return e;let s=e,l=e,c=0;for(let u=0;u<a&&c<o;u++){if(l+=t,l<0||l>=a){if(!this.wrapFocus)return s;l=(l+a)%a}this.isFocusable(l)&&(s=l,c++)}return s}};mt.styles=[Qt,Cv`
      :host {
        display: block;
      }
      .base {
        display: flex;
        flex-direction: column;
        gap: var(--ha-list-gap, 0);
        padding: var(--ha-list-padding, 0);
        margin: 0;
        list-style: none;
        overflow-x: hidden;
      }
    `],r([ll({type:Boolean,attribute:"wrap-focus"})],mt.prototype,"wrapFocus",2),r([ll({type:Boolean,attribute:"virtual-focus"})],mt.prototype,"virtualFocus",2),r([ll({type:String,attribute:"aria-label",reflect:!0})],mt.prototype,"ariaLabel",2),mt=r([Iv("ha-list-base")],mt)});import{property as $p}from"lit/decorators.js";var oa,cl=d(()=>{v();ia();oa=i=>{class n extends i{constructor(){super(...arguments);this.multi=!1;this.controlled=!1;this.hostRole="listbox";this._onOptionClick=o=>{let a=o.composedPath();for(let s of a){if(s===this)return;if(s instanceof Be){if(s.disabled)return;let l=this.optionIndexOf(s);if(l<0)return;if(this.multi){p(this,`ha-list-item-${s.selected?"deselected":"selected"}`,l),this.controlled||s.toggleAttribute("selected");return}s.selected||(p(this,"ha-list-item-selected",l),this.controlled||(this.clearSelection(),s.toggleAttribute("selected",!0)))}}}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this._onOptionClick),this.setAttribute("aria-multiselectable",this.multi?"true":"false")}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this._onOptionClick)}updated(o){super.updated(o),o.has("multi")&&this.setAttribute("aria-multiselectable",this.multi?"true":"false")}optionIndexOf(o){return this.items.indexOf(o)}clearSelection(){this.items.forEach(o=>{o.selected&&o.toggleAttribute("selected",!1)})}}return r([$p({type:Boolean,reflect:!0})],n.prototype,"multi",2),r([$p({type:Boolean,reflect:!0})],n.prototype,"controlled",2),n}});import{customElement as $v}from"lit/decorators.js";var na,Ap=d(()=>{ra();cl();na=class extends oa(mt){};na=r([$v("ha-list-selectable")],na)});import{css as Av,html as Mv,nothing as Mp}from"lit";import{customElement as Rv,eventOptions as dl,property as aa,query as Lv,state as Rp}from"lit/decorators.js";import Fv from"memoize-one";var Se,Lp=d(()=>{v();Xs();Wo();ra();Se=class extends mt{constructor(){super(...arguments);this._virtualizerReady=!1;this.pinBlock="center";this._unpinned=!1;this.rangeStart=-1;this.rangeEnd=-1;this._visibleStart=-1;this._visibleEnd=-1;this._activeItemFocus=!1;this._scrollToActiveItem=!1;this.onFocusIn=e=>{if(this.virtualFocus||!this.virtualizerElement||this.rangeStart===-1||this.rangeEnd===-1)return;let t=e.composedPath(),o=Array.from(this.virtualizerElement.children);for(let a=this.rangeStart;a<=this.rangeEnd;a++)if(t.includes(o[a-this.rangeStart])){a!==this.activeItemIndex&&(this.activeItemIndex=a,a<this.rangeStart||a>this.rangeEnd?(this._activeItemFocus=!0,this._scrollToActiveItem=!0,this.virtualizerElement?.element(this.activeItemIndex)?.scrollIntoView({block:"nearest"})):this.applyActive(!1));return}};this.onActivate=e=>{if(this.isFocusable(this.activeItemIndex)&&this.virtualizerElement&&this.activeItemIndex>=this.rangeStart&&this.activeItemIndex<=this.rangeEnd){let t=this.virtualizerElement?.children[this.activeItemIndex-this.rangeStart];t&&t instanceof St&&(e.preventDefault(),t.activate(),p(this,"ha-list-activated",{index:this.activeItemIndex,item:t}))}};this._keyFunction=(e,t)=>e?.id??t;this._getRenderItem=Fv(e=>e&&((t,o)=>t?e(t,o):Mp));this.onItemRegister=e=>{e.stopPropagation()};this.onItemUnregister=e=>{e.stopPropagation()}}willUpdate(e){this.hasUpdated||this._loadVirtualizer(),e.has("rows")&&(this.recomputeFocusableIndexes(),this.activeItemIndex=this.virtualFocus?-1:this._followActiveRow(e.get("rows")))}get scrollElement(){return this.virtualizerElement??void 0}requestRowsUpdate(){this.virtualizerElement?.requestUpdate()}_followActiveRow(e){let t=this.matches(":focus-within")?e?.[this.activeItemIndex]?.id:void 0,o=t===void 0?-1:this.rows.findIndex(a=>a.id===t);return o!==-1&&this.isFocusable(o)?o:this.firstFocusableIndex}scrollToIndex(e,t="nearest"){this.virtualizerElement?.element(e)?.scrollIntoView({block:t})}async _loadVirtualizer(){await Yn(),this._virtualizerReady=!0}render(){return this._virtualizerReady?Mv`<div part="base" class="base">
      <lit-virtualizer
        class="ha-scrollbar"
        .keyFunction=${this._keyFunction}
        tabindex="-1"
        scroller
        .items=${this.rows}
        .renderItem=${this._getRenderItem(this.rowRenderer)}
        style="min-height: 36px; height: 100%;"
        .layout=${!this._unpinned&&this.pinIndex!==void 0?{pin:{index:this.pinIndex,block:this.pinBlock}}:void 0}
        @unpinned=${this._handleUnpinned}
        @rangeChanged=${this._handleRangeChanged}
        @visibilityChanged=${this._handleVisibilityChanged}
      >
      </lit-virtualizer>
    </div>`:Mp}setActiveItemIndex(e,t=!1){if(!this.hasFocusableItem){this.activeItemIndex=-1;return}this.activeItemIndex=Math.max(0,Math.min(this.rows.length-1,e)),this.isFocusable(this.activeItemIndex)||(this.activeItemIndex=this.firstFocusableIndex),this.activeItemIndex>=this.rangeStart&&this.activeItemIndex<=this.rangeEnd?this.applyActive(t):(this._activeItemFocus=t,this._scrollToActiveItem=!0,this.virtualizerElement?.element(this.activeItemIndex)?.scrollIntoView({block:"nearest"}))}focusItemAtIndex(e){!this._virtualizerReady||e<0||this.setActiveItemIndex(e,!0)}applyActive(e){if(this.virtualFocus){this._applyVirtualActive(e);return}if(this.virtualizerElement&&this.rangeStart>-1){let t=this._tabStopIndex();Array.from(this.virtualizerElement.children).forEach((o,a)=>{let s=o,l=a+this.rangeStart;if(!this.isFocusable(l)){s.removeAttribute("tabindex");return}s.tabIndex=l===t?0:-1,e&&l===this.activeItemIndex&&s.focus()})}}_tabStopIndex(){let[e,t]=this._visibleStart>-1?[this._visibleStart,this._visibleEnd]:[this.rangeStart,this.rangeEnd];if(this.activeItemIndex>=e&&this.activeItemIndex<=t)return this.activeItemIndex;for(let o=e;o<=t;o++)if(this.isFocusable(o))return o;return-1}_applyVirtualActive(e){!this.virtualizerElement||this.rangeStart<0||Array.from(this.virtualizerElement.children).forEach((t,o)=>{let a=t,s=o+this.rangeStart===this.activeItemIndex;a.removeAttribute("tabindex"),a.toggleAttribute("active",s),s&&e&&a.scrollIntoView({block:"nearest"})})}_handleVisibilityChanged(e){this._visibleStart=e.first,this._visibleEnd=e.last,this.virtualFocus||this.applyActive(!1),p(this,"ha-list-visibility-changed",{first:e.first,last:e.last})}async _handleRangeChanged(e){this.rangeStart=e.first,this.rangeEnd=e.last;try{await this.virtualizerElement?.layoutComplete}catch{return}if(this._applySetSize(),!this.virtualizerElement)return;let t=this.activeItemIndex>=this.rangeStart&&this.activeItemIndex<=this.rangeEnd,o=this._scrollToActiveItem&&t&&this._activeItemFocus;this.applyActive(o),this._scrollToActiveItem&&t&&(this._activeItemFocus=!1,this._scrollToActiveItem=!1)}_applySetSize(){if(!this.virtualizerElement||this.rangeStart<0)return;let e=this.rows?.length??0;Array.from(this.virtualizerElement.children).forEach((t,o)=>{let a=t;a.setAttribute("aria-setsize",String(e)),a.setAttribute("aria-posinset",String(this.rangeStart+o+1))})}isFocusable(e){if(!this.rows[e])return!1;let{disabled:o=!1,interactive:a=!1}=this.rows[e];return a&&!o}get itemCount(){return this.rows?.length??0}moveActiveTo(e){e<0||e===this.activeItemIndex||(this.activeItemIndex=e,e<this.rangeStart||e>this.rangeEnd?(this._activeItemFocus=!0,this._scrollToActiveItem=!0,this.virtualizerElement?.element(this.activeItemIndex)?.scrollIntoView({block:"nearest"})):this.applyActive(!0))}getPageSize(){return this.rangeStart<0||this.rangeEnd<0?super.getPageSize():Math.max(1,this.rangeEnd-this.rangeStart+1)}_handleUnpinned(){this._unpinned=!0}};Se.styles=[...mt.styles,Av`
      /* Fill the host through flex layout too, so the list also gets a
         height when the host is sized by a flex container. */
      :host {
        display: flex;
        flex-direction: column;
      }
      .base {
        height: 100%;
        flex: 1;
        min-height: 0;
      }
      lit-virtualizer {
        flex: 1;
        scroll-padding-block-start: var(
          --ha-list-scroll-padding-block-start,
          0px
        );
      }
      /* The virtualizer positions rows absolutely, so they would otherwise
         shrink to their content. */
      lit-virtualizer > :not([virtualizer-sizer]) {
        width: 100%;
      }
    `],r([Rp()],Se.prototype,"_virtualizerReady",2),r([aa({attribute:!1})],Se.prototype,"rows",2),r([aa({attribute:!1})],Se.prototype,"rowRenderer",2),r([aa({attribute:"pin-index",type:Number})],Se.prototype,"pinIndex",2),r([aa({attribute:"pin-block"})],Se.prototype,"pinBlock",2),r([Rp()],Se.prototype,"_unpinned",2),r([Lv("lit-virtualizer")],Se.prototype,"virtualizerElement",2),r([dl({passive:!0})],Se.prototype,"_handleVisibilityChanged",1),r([dl({passive:!0})],Se.prototype,"_handleRangeChanged",1),r([dl({passive:!0})],Se.prototype,"_handleUnpinned",1),Se=r([Rv("ha-list-virtualized")],Se)});import{customElement as Ov}from"lit/decorators.js";var sa,Fp=d(()=>{ia();cl();Lp();sa=class extends oa(Se){optionIndexOf(n){if(!this.virtualizerElement||this.rangeStart===-1)return-1;let e=Array.from(this.virtualizerElement.children).indexOf(n);return e===-1?-1:this.rangeStart+e}clearSelection(){!this.virtualizerElement||this.rangeStart===-1||Array.from(this.virtualizerElement.children).forEach(n=>{n instanceof Be&&n.selected&&n.toggleAttribute("selected",!1)})}};sa=r([Ov("ha-list-selectable-virtualized")],sa)});import{mdiMagnify as zv,mdiMinusBoxOutline as Pv,mdiPlus as Nv}from"@mdi/js";import Vv from"fuse.js";import{css as Uv,html as Ce,LitElement as Op,nothing as Yr}from"lit";import{customElement as Hv,eventOptions as Bv,property as Q,query as zp,state as Gr}from"lit/decorators.js";import{classMap as la}from"lit/directives/class-map.js";import{repeat as Wv}from"lit/directives/repeat.js";import ca from"memoize-one";import{tinykeys as qv}from"tinykeys";var jv,Kv,da,pl,Gv,Yv,T,Pp=d(()=>{ip();op();L();v();ap();mi();Lo();F();zo();dp();Jt();Xs();up();Qs();fp();sr();Xe();gp();ee();xp();Wo();ia();Ap();Fp();jv=[{name:"primary",weight:10},{name:"secondary",weight:7},{name:"id",weight:3}],Kv=12,da="___no_items_available___",pl="___padding___",Gv=i=>Ce` ${i.icon?Ce`<ha-icon slot="start" .icon=${i.icon}></ha-icon>`:i.icon_path?Ce`<ha-svg-icon
              slot="start"
              .path=${i.icon_path}
            ></ha-svg-icon>`:Yr}
    <span slot="headline">${i.primary}</span>
    ${i.secondary?Ce`<span slot="supporting-text">${i.secondary}</span>`:Yr}`,Yv=i=>Ce`<ha-combo-box-item
    >${Gv(i)}</ha-combo-box-item
  >`,T=class extends Li(Op){constructor(){super(...arguments);this.autofocus=!1;this.disabled=!1;this.required=!1;this.mode="popover";this.shown=!0;this.clearable=!1;this.noSort=!1;this._items=[];this._plainList=!1;this._allItems=[];this._sectionedItemsCount=0;this._actionItems=new WeakSet;this._search="";this._updateStatus=Ro(()=>{this._status=rp(this._search,this._items,e=>this._isOption(e)&&!this._actionItems.has(e)&&(this.isSearchResult?.(e)??!0),this.i18n?.localize,this.notFoundLabel)},500);this._getAdditionalItems=e=>{let t=this.getAdditionalItems?.(e)||[];return t.forEach(o=>this._actionItems.add(o)),t};this._getItems=()=>{let e=[...this.getItems(this._search,this._selectedSection)||[]];!this.sections?.length&&!this.noSort&&(e=e.sort((o,a)=>{let s=typeof o=="string"?o:o.sorting_label,l=typeof a=="string"?a:a.sorting_label;return!s||!l?0:l?s?ut(s,l,this.i18n?.locale?.language??navigator.language):1:-1})),this._sectionedItemsCount=e.length,!e.length&&(!this.allowCustomValue||this.emptyLabel)&&e.push({id:da,primary:""});let t=this._getAdditionalItems();return e.push(...t),this.allowCustomValue&&this._search&&e.push(this._getCustomValueItem(this._search)),this.mode==="dialog"&&e.push({id:pl,primary:""}),e};this._isOption=e=>!!e&&typeof e!="string"&&e.id!==da&&e.id!==pl;this._getRows=ca(e=>e.map(t=>typeof t=="string"?{id:`___title___${t}`,value:t}:{id:t.id,interactive:this._isOption(t),disabled:t.disabled,value:t}));this._getVirtualRowRenderer=ca((e,t)=>(o,a)=>this._renderRow(o.value,a));this._renderPlainRow=(e,t)=>this._isOption(e)?this._renderRow(e,t):Ce`<ha-list-item-base role="presentation" class="static-row">
          <div slot="content">${this._renderRow(e,t)}</div>
        </ha-list-item-base>`;this._valueSelected=e=>{e.stopPropagation();let{disabled:t,value:o}=e.currentTarget;if(t)return;let a=this._items.findIndex(s=>this._isOption(s)&&s.id===o);a!==-1&&this._fireSelectedEvents(a,e.ctrlKey||e.metaKey)};this._searchableItems=ca(e=>e.filter(t=>typeof t!="string"));this._fuseIndex=ca((e,t)=>Vv.createIndex(t||jv,e));this._filterChanged=e=>{let t=e.target;this._applySearch(t.value??"")};this._selectNextItem=e=>{e.stopPropagation(),e.preventDefault(),this._list&&(this._searchFieldElement?.focus(),!(this._list.getActiveItemIndex()===-1&&this._initializeSelectedIndex())&&this._list.moveActiveItem("next"))};this._selectPreviousItem=e=>{e.stopPropagation(),e.preventDefault(),this._list?.moveActiveItem("previous")};this._selectFirstItem=e=>{e.stopPropagation(),this._list?.moveActiveItem("first")};this._selectLastItem=e=>{e.stopPropagation(),this._list?.moveActiveItem("last")};this._selectNextPage=e=>{e.stopPropagation(),e.preventDefault(),this._list?.moveActiveItem("next-page")};this._selectPreviousPage=e=>{e.stopPropagation(),e.preventDefault(),this._list?.moveActiveItem("previous-page")};this._pickSelectedItem=e=>{this._pickItem(e,!1)};this._pickSelectedItemNewTab=e=>{this._pickItem(e,!0)};this._pickItem=(e,t)=>{e.stopPropagation();let o=this._items.filter(this._isOption);if(o.length===1){o[0].disabled||this._fireSelectedEvents(this._items.indexOf(o[0]),t);return}if(!this._list||this._list.getActiveItemIndex()===-1&&!this._initializeSelectedIndex())return;e.preventDefault();let a=this._list.getActiveItemIndex(),s=this._items[a];this._isOption(s)&&!s.disabled&&this._fireSelectedEvents(a,t)};this._keyFunction=e=>typeof e=="string"?e:e?.id}setFieldValue(e){this._searchFieldElement&&(this._searchFieldElement.value=e),this._applySearch(e)}get scrollableElement(){return this._plainList?this._list??null:this._list?.scrollElement??null}firstUpdated(){this._registerKeyboardShortcuts(),this._plainList&&this._scrollToSelectedRow()}willUpdate(e){this.hasUpdated||(this._selectedSection=this.selectedSection,this._allItems=this._getItems(),this._items=this._allItems,this._updateListMode()),e.has("_items")&&(this._status=void 0)}updated(e){super.updated(e),e.has("_items")&&this._search&&this._highlightTopMatch(),e.has("_items")&&(this._search?this._updateStatus():this._updateStatus.cancel())}async _scrollToSelectedRow(){if(await this._list?.updateComplete,await new Promise(requestAnimationFrame),!this._list||!this.value||this._search)return;let e=this._list.items[this._getInitialSelectedIndex()],t=this._list.getBoundingClientRect();if(!e||!t.height)return;let o=this._list.offsetHeight/t.height,a=e.getBoundingClientRect();this._list.scrollTop+=(a.top-t.top)*o-(this._list.clientHeight-e.offsetHeight)/2}async _highlightTopMatch(){await this._list?.updateComplete,this._search&&this._list?.getActiveItemIndex()===-1&&this._initializeSelectedIndex()}disconnectedCallback(){super.disconnectedCallback(),this._removeKeyboardShortcuts?.(),this._updateStatus.cancel(),this._status=void 0}refreshItems(){this._allItems=this._getItems(),(!this._search||this.sections?.length)&&(this._items=this._allItems),this._updateListMode()}_updateListMode(){this._plainList=!this.sections?.length&&this._allItems.length<=Kv,this._plainList||Yn()}render(){let e=this.label??(this.allowCustomValue?this.i18n?.localize?.("ui.components.combo-box.search_or_custom")??"Search | Add custom value":this.i18n?.localize?.("ui.common.search")??"Search");return Ce`<ha-input-search
        appearance="outlined"
        .placeholder=${e}
        @blur=${this._resetSelectedItem}
        @input=${this._filterChanged}
      >
      </ha-input-search>
      ${this._renderSectionButtons()}
      ${this.sections?.length?Ce`
              <div class="section-title-wrapper">
                <ha-section-title
                  class=${la({"section-title":!0,show:!this._selectedSection&&!!this._sectionTitle})}
                >
                  ${this._sectionTitle}
                </ha-section-title>
              </div>
            `:Yr}
      <div
        class=${la({"list-wrapper":!0,virtualized:!this._plainList})}
      >
        ${this._plainList?this._renderPlainList():this._renderVirtualList()}
        ${this.renderScrollableFades()}
      </div>
      <div class="visually-hidden" role="status">
        ${this._status??Yr}
      </div>`}_renderPlainList(){return Ce`
      <ha-list-selectable
        class=${la({list:!0,"plain-list":!0,scrolled:this._contentScrolled})}
        virtual-focus
        controlled
        tabindex="0"
        @mousedown=${this._preventBlur}
        @focus=${this._focusList}
        @blur=${this._resetSelectedItem}
      >
        ${Wv(this._items,this._keyFunction,this._renderPlainRow)}
      </ha-list-selectable>
    `}_renderVirtualList(){return this.shown?Ce`
      <ha-list-selectable-virtualized
        class=${la({list:!0,scrolled:this._contentScrolled,"with-sections":!!this.sections?.length})}
        virtual-focus
        controlled
        tabindex="0"
        .rows=${this._getRows(this._items)}
        .rowRenderer=${this._getVirtualRowRenderer(this.rowRenderer,this.value)}
        .pinIndex=${this.value?this._getInitialSelectedIndex():void 0}
        .pinBlock=${this.pinBlock??"center"}
        @mousedown=${this._preventBlur}
        @focus=${this._focusList}
        @blur=${this._resetSelectedItem}
        @ha-list-visibility-changed=${this._visibilityChanged}
      >
      </ha-list-selectable-virtualized>
    `:Yr}_renderSectionButtons(){return!this.sections||this.sections.length===0?Yr:Ce`
      <ha-chip-set class="sections">
        ${this.sections.map(e=>e==="separator"?Ce`<div class="separator"></div>`:Ce`<ha-filter-chip
                @mousedown=${pp?void 0:this._preventBlur}
                @click=${this._toggleSection}
                .section-id=${e.id}
                .selected=${this._selectedSection===e.id}
                .label=${e.label}
                aria-label=${this.i18n?.localize?.("ui.components.combo-box.filter_by_section",{section:e.label})||e.label}
              >
              </ha-filter-chip>`)}
      </ha-chip-set>
    `}_visibilityChanged(e){let t=this._list?.scrollElement;if(t!==this._virtualScrollElement&&(this._virtualScrollElement=t,this.requestUpdate()),this.sections?.length){let{first:o}=e.detail;this._sectionTitle=!this._selectedSection&&o<this._sectionedItemsCount?tp(this._items,o):void 0}}_getCustomValueItem(e){let t={id:e,primary:this.customValueLabel??this.i18n?.localize?.("ui.components.combo-box.add_custom_item")??"Add custom item",secondary:`"${e}"`,icon_path:Nv};return this._actionItems.add(t),t}_renderRow(e,t){if(typeof e=="string")return Ce`<ha-section-title>${e}</ha-section-title>`;if(e.id===pl)return Ce`<div
        style="height: max(var(--safe-area-inset-bottom, 0px), var(--ha-space-8));"
      ></div>`;if(e.id===da)return Ce`
        <ha-combo-box-item>
          <ha-svg-icon
            slot="start"
            .path=${this._search?zv:Pv}
          ></ha-svg-icon>
          <span slot="headline"
            >${this._search?typeof this.notFoundLabel=="function"?this.notFoundLabel(this._search):this.notFoundLabel||this.i18n?.localize?.("ui.components.combo-box.no_match")||"No matching items found":this.emptyLabel||this.i18n?.localize?.("ui.components.combo-box.no_items")||"No items available"}</span
          >
        </ha-combo-box-item>
      `;let o=this.rowRenderer||Yv;return Ce`<ha-list-item-option
      .value=${e.id}
      .selected=${this.value===e.id}
      .disabled=${!!e.disabled}
      @click=${this._valueSelected}
    >
      <div slot="content">${o(e,t)}</div>
    </ha-list-item-option>`}_fireSelectedEvents(e,t=!1){let o=this._items[e];p(this,"value-changed",{value:o.id}),p(this,"index-selected",{index:e,item:o,newTab:t})}_applySearch(e){let t=e.trim();if(this._search=t,this.sections?.length)this._items=this._getItems();else{if(!t){this._items=this._allItems,this._resetSelectedItem();return}let o=this._searchableItems(this._allItems),a=this._fuseIndex(o,this.searchKeys),s=cp(o,t,c=>c.id,a);!s.length&&!this.allowCustomValue&&s.push({id:da,primary:""});let l=this._getAdditionalItems(t);s.push(...l),this.searchFn&&(s=this.searchFn(t,s,this._allItems)),this.allowCustomValue&&t&&s.push(this._getCustomValueItem(t)),this._items=s}this._resetSelectedItem(),this._resetListScroll()}_preventBlur(e){e.preventDefault()}_toggleSection(e){e.stopPropagation(),this._resetSelectedItem(),this._sectionTitle=void 0;let t=e.target["section-id"];t&&(this._selectedSection===t?this._selectedSection=void 0:this._selectedSection=t,this._items=this._getItems(),this._resetListScroll())}_registerKeyboardShortcuts(){this._removeKeyboardShortcuts=qv(this,{ArrowUp:this._selectPreviousItem,ArrowDown:this._selectNextItem,Home:this._selectFirstItem,End:this._selectLastItem,PageUp:this._selectPreviousPage,PageDown:this._selectNextPage,Enter:this._pickSelectedItem,"$mod+Enter":this._pickSelectedItemNewTab},{ignore:np})}_resetListScroll(){if(this._plainList){this._list?.scrollTo({top:0});return}this._list?.scrollToIndex(0)}_focusList(){this._list?.getActiveItemIndex()===-1&&this._initializeSelectedIndex()}_initializeSelectedIndex(){if(!this._list||!this._items.length)return!1;let e=this._getInitialSelectedIndex();if(e===0&&!this._search)return!1;let t=this._items[e];return!this._search&&(!this._isOption(t)||t.disabled)?!1:(this._list.setActiveItemIndex(e,!0),this._list.getActiveItemIndex()!==-1)}_resetSelectedItem(){this._list?.clearActiveItem()}_getInitialSelectedIndex(){if(this._search||!this.value)return 0;let e=this._items.findIndex(t=>typeof t!="string"&&t.id===this.value);return e===-1?0:e}static get styles(){return[...super.styles,Qt,Uv`
        :host {
          display: flex;
          flex-direction: column;
          padding-top: var(--ha-space-4);
          flex: 1;
          min-height: 0;
          --ha-section-title-padding: var(--ha-space-1) var(--ha-space-4);
        }

        :host([clearable]) {
          --text-field-padding-top: 0;
          --text-field-padding-bottom: 0;
          --text-field-padding-start: var(--ha-space-4);
          --text-field-padding-end: 0;
        }

        ha-input-search {
          padding: 0 var(--ha-space-3) var(--ha-space-3);
        }

        :host([mode="dialog"]) ha-input-search {
          padding: 0 var(--ha-space-4) var(--ha-space-3);
        }

        .list-wrapper {
          position: relative;
          flex: 0 1 auto;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }

        /* The virtualizer is size contained, so it fills a height rather than
           providing one. Asking for the whole viewport leaves the popover to cap it. */
        .list-wrapper.virtualized {
          flex: 1 1 100vh;
        }

        /* A sheet has its own height, so the list fills it instead of sizing it. */
        :host([mode="dialog"]) .list-wrapper {
          flex: 1;
        }

        .list {
          flex: 1;
          min-height: 0;
          --ha-row-item-padding-block: 0;
          --ha-row-item-padding-inline: 0;
          --ha-row-item-gap: 0;
          --ha-row-item-min-height: 36px;
          --ha-list-item-focus-radius: 0;
          --ha-list-item-selected-background: var(
            --ha-color-fill-primary-quiet-resting
          );
          --ha-list-item-active-background: var(
            --ha-color-fill-neutral-quiet-hover
          );
        }

        @media (prefers-color-scheme: dark) {
          .list {
            --ha-list-item-active-background: var(
              --ha-color-fill-neutral-normal-hover
            );
          }
        }

        .plain-list {
          overflow: auto;
        }

        .list.with-sections {
          --ha-list-scroll-padding-block-start: calc(var(--ha-space-8) + 1px);
        }

        .list:focus-visible {
          outline: none;
        }

        .static-row {
          --ha-row-item-min-height: 0;
        }

        .scrolled {
          border-top: 1px solid var(--ha-color-border-neutral-quiet);
        }

        .sections {
          display: flex;
          flex-shrink: 0;
          flex-wrap: nowrap;
          gap: var(--ha-space-2);
          padding: 0 var(--ha-space-3) var(--ha-space-3);
          overflow: auto;
        }

        :host([mode="dialog"]) .sections {
          padding: 0 var(--ha-space-4) var(--ha-space-3);
        }

        .sections ha-filter-chip {
          flex-shrink: 0;
          --ha-filter-chip-selected-container-color: var(
            --ha-color-fill-primary-normal-hover
          );
          color: var(--primary-color);
        }

        .sections .separator {
          height: var(--ha-space-8);
          width: 0;
          border: 1px solid var(--ha-color-border-neutral-quiet);
        }

        .section-title-wrapper {
          height: 0;
          position: relative;
        }

        .section-title {
          opacity: 0;
          position: absolute;
          top: 1px;
          width: calc(100% - var(--ha-space-4));
        }

        .section-title.show {
          opacity: 1;
          z-index: 1;
        }

        .empty-search {
          display: flex;
          width: 100%;
          flex-direction: column;
          align-items: center;
          padding: var(--ha-space-3);
        }

        .visually-hidden {
          position: absolute;
          overflow: hidden;
          clip: rect(0 0 0 0);
          height: 1px;
          width: 1px;
          margin: -1px;
          padding: 0;
          border: 0;
        }
      `]}};T.shadowRootOptions={...Op.shadowRootOptions,delegatesFocus:!0},r([Q({type:Boolean})],T.prototype,"autofocus",2),r([Q({type:Boolean})],T.prototype,"disabled",2),r([Q({type:Boolean})],T.prototype,"required",2),r([Q({type:Boolean,attribute:"allow-custom-value"})],T.prototype,"allowCustomValue",2),r([Q({attribute:"custom-value-label"})],T.prototype,"customValueLabel",2),r([Q()],T.prototype,"label",2),r([Q()],T.prototype,"value",2),r([Q({attribute:!1})],T.prototype,"searchKeys",2),r([Q({attribute:!1})],T.prototype,"getItems",2),r([Q({attribute:!1})],T.prototype,"getAdditionalItems",2),r([Q({attribute:!1})],T.prototype,"rowRenderer",2),r([Q({attribute:!1})],T.prototype,"notFoundLabel",2),r([Q({attribute:!1})],T.prototype,"isSearchResult",2),r([Q({attribute:"empty-label"})],T.prototype,"emptyLabel",2),r([Q({attribute:!1})],T.prototype,"searchFn",2),r([Q({reflect:!0})],T.prototype,"mode",2),r([Q({type:Boolean})],T.prototype,"shown",2),r([Q({attribute:!1})],T.prototype,"sections",2),r([Q({attribute:"selected-section"})],T.prototype,"selectedSection",2),r([Q({type:Boolean,reflect:!0})],T.prototype,"clearable",2),r([Q({type:Boolean,attribute:"no-sort"})],T.prototype,"noSort",2),r([Q({attribute:"pin-block"})],T.prototype,"pinBlock",2),r([zp(".list")],T.prototype,"_list",2),r([zp("ha-input-search")],T.prototype,"_searchFieldElement",2),r([Gr(),g({context:I,subscribe:!0})],T.prototype,"i18n",2),r([Gr()],T.prototype,"_items",2),r([Gr()],T.prototype,"_plainList",2),r([Gr()],T.prototype,"_selectedSection",2),r([Gr()],T.prototype,"_sectionTitle",2),r([Gr()],T.prototype,"_status",2),r([Bv({passive:!0})],T.prototype,"_visibilityChanged",1),T=r([Hv("ha-picker-combo-box")],T)});import{mdiClose as Zv,mdiMenuDown as Xv}from"@mdi/js";import{css as Qv,html as ii,LitElement as Jv,nothing as Ko}from"lit";import{customElement as ex,property as Np,query as tx,state as ix}from"lit/decorators.js";import{classMap as rx}from"lit/directives/class-map.js";import{ifDefined as ox}from"lit/directives/if-defined.js";var Ni,ul=d(()=>{L();v();F();Bs();sr();Xe();nl();ee();Ni=class extends Hn(Jv){constructor(){super(...arguments);this.invalid=!1;this.ariaLabel=null}async focus(){await this.updateComplete,this._trigger?.focus()}render(){let e=!!this.value,t=!!this.value&&!this.required&&!this.disabled&&!this.hideClearIcon,o=this.placeholder??this.label,a=this.label&&e?ii`<span slot="overline"
            >${this.label}${this.required?" *":""}</span
          >`:Ko,l=!!this.label&&(e||!this.placeholder)?void 0:this.ariaLabel||this.label,c=e?this.valueRenderer?this.valueRenderer(this.value??""):ii`<span slot="headline">${this.value}</span>`:o?ii`<span slot="headline" class="placeholder">
            ${o}${this.required?" *":""}
          </span>`:Ko;return ii`
      <div class=${rx({field:!0,disabled:this.disabled})}>
        <ha-ripple .disabled=${this.disabled}></ha-ripple>
        ${l?ii`<span id="hidden-label" hidden>${l}</span>`:Ko}
        <button
          id="trigger"
          class="trigger"
          type="button"
          aria-labelledby=${ox(l?"hidden-label trigger":void 0)}
          ?disabled=${this.disabled}
        >
          <ha-combo-box-item .disabled=${this.disabled}>
            ${this.image?ii`<img
                    alt=${this.label??""}
                    slot="start"
                    .src=${this.image}
                    crossorigin="anonymous"
                    referrerpolicy="no-referrer"
                  />`:this.icon?ii`<ha-icon slot="start" .icon=${this.icon}></ha-icon>`:ii`<slot name="start" slot="start"></slot>`}
            ${a}${c}
            ${this.unknown?ii`<div slot="supporting-text" class="unknown">
                    ${this.unknownItemText||this._i18n?.localize("ui.components.combo-box.unknown_item")}
                  </div>`:Ko}
          </ha-combo-box-item>
        </button>
        ${t?ii`
                <ha-icon-button
                  class="clear"
                  .label=${this._i18n?.localize("ui.common.clear")}
                  @click=${this._clear}
                  .path=${Zv}
                ></ha-icon-button>
              `:Ko}
        <ha-svg-icon class="arrow" .path=${Xv}></ha-svg-icon>
      </div>
    `}_clear(e){e.stopPropagation(),p(this,"clear")}static get styles(){return[Qv`
        .field {
          position: relative;
          display: flex;
          align-items: center;
          gap: var(--ha-space-2);
          padding-inline-end: var(--ha-space-2);
          box-sizing: border-box;
          background-color: var(--ha-color-form-background);
          border-radius: var(--ha-border-radius-sm);
          border-end-end-radius: 0;
          border-end-start-radius: 0;
          cursor: pointer;
          --ha-ripple-color: var(--primary-text-color);
        }

        .field.disabled {
          background-color: var(--ha-color-form-background-disabled);
          opacity: 0.5;
          cursor: not-allowed;
        }

        .trigger {
          display: flex;
          flex: 1;
          min-width: 0;
          align-self: stretch;
          margin: 0;
          padding: 0;
          border: none;
          background: none;
          color: inherit;
          font: inherit;
          text-align: start;
          cursor: inherit;
          -webkit-tap-highlight-color: transparent;
        }

        /* The bottom line shows focus instead */
        .trigger:focus-visible {
          outline: none;
        }

        ha-combo-box-item {
          flex: 1;
          min-width: 0;
          --ha-combo-box-item-min-height: 56px;
          --ha-combo-box-item-two-line-min-height: 56px;
          --ha-combo-box-item-padding-block: 0px;
          --ha-combo-box-item-padding-inline-start: var(--ha-space-4);
          --ha-combo-box-item-padding-inline-end: 0px;
          --ha-combo-box-item-gap: var(--ha-space-2);
          --ha-combo-box-item-disabled-opacity: 0.5;
        }

        .field:after {
          display: block;
          content: "";
          position: absolute;
          pointer-events: none;
          bottom: 0;
          left: 0;
          right: 0;
          height: 1px;
          width: 100%;
          background-color: var(--ha-color-border-neutral-loud);
          transform:
            height 180ms ease-in-out,
            background-color 180ms ease-in-out;
        }

        .field:focus-within:after {
          height: 2px;
          background-color: var(--mdc-theme-primary);
        }

        :host([unknown]) .field {
          background-color: var(--ha-color-fill-warning-quiet-resting);
        }

        :host([invalid]) .field:after {
          height: 2px;
          background-color: var(--mdc-theme-error, var(--error-color, #b00020));
        }

        .clear {
          margin: 0 -8px;
          color: var(--secondary-text-color);
          --ha-icon-button-size: 32px;
          --ha-icon-button-padding-inline: var(--ha-space-1);
        }
        .arrow {
          --mdc-icon-size: 20px;
          width: 32px;
          flex: none;
          color: var(--secondary-text-color);
        }

        .placeholder {
          color: var(--secondary-text-color);
        }

        :host([invalid]) .placeholder {
          color: var(--mdc-theme-error, var(--error-color, #b00020));
        }

        .unknown {
          color: var(--ha-color-on-warning-normal);
        }
      `]}};r([Np({type:Boolean,reflect:!0})],Ni.prototype,"invalid",2),r([Np({type:String,attribute:"aria-label"})],Ni.prototype,"ariaLabel",2),r([tx("#trigger",!0)],Ni.prototype,"_trigger",2),r([ix(),g({context:I,subscribe:!0})],Ni.prototype,"_i18n",2),Ni=r([ex("ha-picker-field")],Ni)});import Vp from"@home-assistant/webawesome/dist/components/skeleton/skeleton.js";import{css as nx,html as ax}from"lit";import{customElement as sx,query as Up}from"lit/decorators.js";var Bp,Hp,lx,K,pa=d(()=>{Bp=20,Hp=Math.tan(Bp*Math.PI/180),lx=(()=>{try{return document.documentElement.matches(":dir(rtl)"),!0}catch{return!1}})(),K=class extends Vp{constructor(){super(...arguments);this.effect="sheen"}static _scheduleTrack(){K._trackFrame===void 0&&(K._trackFrame=requestAnimationFrame(()=>{K._trackFrame=void 0;let e=[...K._waving].flatMap(c=>{let u=(c._indicator??c).getBoundingClientRect(),m=getComputedStyle(c).visibility==="visible",f=lx&&c.matches(":dir(rtl)");return u.width>0&&m?[{skeleton:c,rect:u,rtl:f}]:[]});if(e.length===0)return;let t=Math.min(...e.map(({rect:c})=>c.left)),o=Math.max(...e.map(({rect:c})=>c.right)),a=Math.min(...e.map(({rect:c})=>c.top)),s=Math.max(...e.map(({rect:c})=>c.bottom)),l=o-t+(s-a)*Hp;e.forEach(({skeleton:c,rect:u,rtl:m})=>{let f=m?u.right-o:t-u.left;c._placeWave(f-(u.top-a)*Hp,l)})}))}connectedCallback(){super.connectedCallback(),this._resizeObserver??=new ResizeObserver(()=>K._scheduleTrack()),this._resizeObserver.observe(this),this.effect==="sheen"&&(K._waving.add(this),K._scheduleTrack())}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),K._waving.delete(this),K._scheduleTrack()}render(){return ax`
      <div part="indicator" class="indicator">
        <div
          class="wave"
          @animationiteration=${K._scheduleTrack}
        ></div>
      </div>
    `}updated(e){super.updated(e),e.has("effect")&&(this.effect==="sheen"&&this.isConnected?K._waving.add(this):K._waving.delete(this),K._scheduleTrack())}_placeWave(e,t){let o=this._wave;o&&(o.style.left=`${e}px`,o.style.setProperty("--ha-skeleton-track-width",`${t}px`),o.style.setProperty("--ha-skeleton-slant",`${-Bp}deg`),o.getAnimations?.().forEach(a=>{a.startTime!==0&&(a.startTime=0)}))}static get styles(){return[Vp.styles,nx`
        :host {
          --color: var(
            --ha-skeleton-color,
            var(--ha-color-fill-neutral-normal-resting)
          );
          --sheen-color: var(
            --ha-skeleton-sheen-color,
            var(--ha-color-fill-neutral-normal-hover)
          );
          --wa-border-radius-pill: var(
            --ha-skeleton-border-radius,
            var(--ha-border-radius-sm)
          );
        }
        .wave {
          display: none;
        }
        :host([effect="sheen"]) .indicator {
          position: relative;
          overflow: hidden;
          background: var(--color);
          animation: none;
        }
        /* Right to left, the wave is drawn mirrored, so it starts from the
           top right corner */
        :host([effect="sheen"]:dir(rtl)) .indicator {
          transform: scaleX(-1);
        }
        /* The wave crosses the track over all the skeletons, placed from its
           start and leaning back from its top edge, and moves with transform
           so it stays cheap */
        :host([effect="sheen"]) .wave {
          display: block;
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 400px;
          background: linear-gradient(
            90deg,
            transparent,
            var(--sheen-color),
            transparent
          );
          transform-origin: top left;
          transform: translateX(-100%) skewX(var(--ha-skeleton-slant, 0deg));
          /* An even pace with no hold, so the next sweep enters as soon as
             the last one leaves */
          animation: ha-skeleton-sheen var(--ha-skeleton-duration, 3s) linear
            infinite;
        }
        @keyframes ha-skeleton-sheen {
          from {
            transform: translateX(-100%) skewX(var(--ha-skeleton-slant, 0deg));
          }
          to {
            transform: translateX(var(--ha-skeleton-track-width, 100vw))
              skewX(var(--ha-skeleton-slant, 0deg));
          }
        }
        @media (forced-colors: active) {
          :host {
            --color: GrayText;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          :host([effect="pulse"]) .indicator,
          :host([effect="sheen"]) .wave {
            animation: none;
          }
          :host([effect="sheen"]) .wave {
            display: none;
          }
        }
      `]}};K._waving=new Set,r([Up(".indicator")],K.prototype,"_indicator",2),r([Up(".wave")],K.prototype,"_wave",2),K=r([sx("ha-skeleton")],K)});import"@home-assistant/webawesome/dist/components/popover/popover.js";import{mdiPlaylistPlus as cx,mdiRefresh as dx}from"@mdi/js";import{css as px,html as Ct,LitElement as Wp,nothing as dr}from"lit";import{customElement as ux,property as W,query as ml,state as ri}from"lit/decorators.js";import{ifDefined as hl}from"lit/directives/if-defined.js";import{styleMap as mx}from"lit/directives/style-map.js";import{tinykeys as hx}from"tinykeys";var w,pr=d(()=>{L();v();F();Bs();Wn();$i();Ys();ct();sr();Xe();Fi();Pp();ul();ee();pa();w=class extends Hn(Wp){constructor(){super(...arguments);this.ariaLabel=null;this.popoverPlacement="bottom";this.useTopLabel=!1;this.noSort=!1;this.noUnknownState=!1;this.loading=!1;this._skeletonShown=!1;this._opened=!1;this._pickerWrapperOpen=!1;this._popoverWidth=0;this._popoverMinHeight=0;this._openedNarrow=!1;this._unknownValue=!1;this._narrow=!1;this.invalid=!1;this._setUnknownValue=()=>{let e=this.getItems();if(this.loading||this.loadError||this.noUnknownState||this.allowCustomValue||this.value===void 0||this.value===null||this.value===""||!e){this._unknownValue=!1;return}this._unknownValue=!e.some(t=>typeof t!="string"&&t.id===this.value)};this._dialogOpened=()=>{this._opened=!0,this._popoverMinHeight=this._popover?.body.offsetHeight??0,p(this,"picker-opened"),requestAnimationFrame(()=>{if(this._initialFieldValue&&(this._comboBox?.setFieldValue(this._initialFieldValue),this._initialFieldValue=void 0),this._hassConfig?.auth?.external&&Hr(this._hassConfig.auth.external)){this._hassConfig.auth.external.fireMessage({type:"focus_element",payload:{element_id:"combo-box"}});return}this._comboBox?.focus()})};this._handleResize=()=>{this._narrow=window.matchMedia("(max-width: 870px)").matches||window.matchMedia("(max-height: 500px)").matches,!this._openedNarrow&&this._pickerWrapperOpen&&(this._popoverWidth=this._containerElement?.offsetWidth||250)};this._handleEscClose=e=>{e.stopPropagation()}}willUpdate(e){e.has("loading")&&this.loading&&(this._skeletonShown=!0),(e.has("value")||e.has("noUnknownState")||e.has("loading")||e.has("loadError"))&&this._setUnknownValue()}setFieldValue(e){if(this._comboBox){this._comboBox.setFieldValue(e);return}this._initialFieldValue=e}render(){let e=this.useTopLabel&&this.value?void 0:this.label;return Ct`<div class="container">
        ${this.useTopLabel&&this.label?Ct`<label ?disabled=${this.disabled}>${this.label}</label>`:dr}
        <div id="picker">
          <div class="field" ?inert=${this.loading||!!this.loadError}>
            <slot name="field">
              ${this.addButtonLabel&&!this.value?Ct`<ha-button
                      size="s"
                      appearance="filled"
                      @click=${this.open}
                      .disabled=${this.disabled}
                    >
                      <ha-svg-icon
                        .path=${cx}
                        slot="start"
                      ></ha-svg-icon>
                      ${this.addButtonLabel}
                    </ha-button>`:Ct`<ha-picker-field
                      type="button"
                      class=${this._opened?"opened":""}
                      compact
                      .unknown=${this._unknownValue}
                      .unknownItemText=${this.unknownItemText}
                      aria-label=${hl(this.ariaLabel||this.label)}
                      @click=${this.open}
                      @clear=${this._clear}
                      .icon=${this.icon}
                      .image=${this.image}
                      .label=${e}
                      .placeholder=${this.placeholder}
                      .value=${this.value}
                      .valueRenderer=${this.valueRenderer}
                      .required=${this.required}
                      .disabled=${this.disabled}
                      .invalid=${this.invalid}
                      .hideClearIcon=${this.hideClearIcon}
                    >
                      <slot name="start"></slot>
                    </ha-picker-field>`}
            </slot>
          </div>
          ${this._skeletonShown?Ct`<ha-skeleton
                  class="loading-skeleton"
                  role=${hl(this.loading?"progressbar":void 0)}
                  aria-label=${hl(this.loading?this._loadingLabel():void 0)}
                ></ha-skeleton>`:dr}
          ${this.loadError?Ct`<div class="load-error">
                  <ha-alert alert-type="error">
                    ${this.loadError}
                    <ha-icon-button
                      slot="action"
                      .path=${dx}
                      .label=${this._i18n?.localize("ui.common.retry")}
                      @click=${this._retry}
                    ></ha-icon-button>
                  </ha-alert>
                </div>`:dr}
        </div>
        ${this._pickerWrapperOpen||this._opened?this._openedNarrow?Ct`
                  <ha-bottom-sheet
                    flexcontent
                    .open=${this._pickerWrapperOpen}
                    @wa-after-show=${this._dialogOpened}
                    @closed=${this._hidePicker}
                    role="dialog"
                    aria-modal="true"
                    aria-label=${this.ariaLabel||this.label||"Select option"}
                  >
                    ${this._renderComboBox(!0)}
                  </ha-bottom-sheet>
                `:Ct`
                  <wa-popover
                    .open=${this._pickerWrapperOpen}
                    style=${mx({"--body-width":`${this._popoverWidth}px`,"--body-min-height":`${this._popoverMinHeight}px`})}
                    without-arrow
                    distance="0"
                    .placement=${this.popoverPlacement}
                    .for=${this.popoverAnchor?null:"picker"}
                    .anchor=${this.popoverAnchor??null}
                    auto-size="vertical"
                    auto-size-padding="16"
                    @wa-after-show=${this._dialogOpened}
                    @wa-after-hide=${this._hidePicker}
                    trap-focus
                    role="dialog"
                    aria-modal="true"
                    aria-label=${this.ariaLabel||this.label||"Select option"}
                  >
                    ${this._renderComboBox()}
                  </wa-popover>
                `:dr}
      </div>
      ${this._renderHelper()}`}_renderComboBox(e=!1){return!this._pickerWrapperOpen&&!this._opened?dr:Ct`
      <ha-picker-combo-box
        id="combo-box"
        .shown=${this._opened}
        .allowCustomValue=${this.allowCustomValue}
        .label=${this.searchLabel}
        .value=${this._selectedValue??this.value}
        @value-changed=${this._valueChanged}
        .rowRenderer=${this.rowRenderer}
        .notFoundLabel=${this.notFoundLabel}
        .emptyLabel=${this.emptyLabel}
        .getItems=${this.getItems}
        .getAdditionalItems=${this.getAdditionalItems}
        .searchFn=${this.searchFn}
        .mode=${e?"dialog":"popover"}
        .sections=${this.sections}
        .selectedSection=${this.selectedSection}
        .searchKeys=${this.searchKeys}
        .customValueLabel=${this.customValueLabel}
        .noSort=${this.noSort}
        .pinBlock=${this.pinBlock}
      ></ha-picker-combo-box>
    `}_loadingLabel(){let e=this.ariaLabel||this.label||this.placeholder;return e?this._i18n?.localize("ui.components.generic-picker.loading",{label:e}):this._i18n?.localize("ui.common.loading")}_retry(e){e.stopPropagation(),p(this,"picker-retry")}_renderHelper(){let e=this.invalid&&this.errorMessage;return!e&&!this.helper?dr:Ct`<ha-input-helper-text>
      ${e?Ct`<span class="error">${this.errorMessage}</span> ${this.helper?Ct`<span class="helper">${this.helper}</span>`:dr}`:this.helper}
    </ha-input-helper-text>`}refreshItems(){this._comboBox?.refreshItems()}_hidePicker(e){e.stopPropagation(),this._newValue&&(p(this,"value-changed",{value:this._newValue}),this._newValue=void 0),this._opened=!1,this._pickerWrapperOpen=!1,this._popoverMinHeight=0,this._selectedValue=void 0,this._unsubscribeTinyKeys?.(),p(this,"picker-closed")}_valueChanged(e){e.stopPropagation();let t=e.detail.value;t&&(this._pickerWrapperOpen=!1,this._newValue=t)}_clear(e){e.stopPropagation(),this._setValue(void 0)}_setValue(e){this.value=e,p(this,"value-changed",{value:e})}async open(e,t){e?.stopPropagation(),!(this.disabled||this.loading||this.loadError)&&(this._selectedValue=t?.selectedValue,this._openedNarrow=this._narrow,this._popoverWidth=this._containerElement?.offsetWidth||250,this._pickerWrapperOpen=!0,this._unsubscribeTinyKeys=hx(this,{Escape:this._handleEscClose}))}connectedCallback(){super.connectedCallback(),this._handleResize(),window.addEventListener("resize",this._handleResize)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._handleResize),this._unsubscribeTinyKeys?.()}static get styles(){return[px`
        .container {
          position: relative;
          display: block;
          max-width: 100%;
        }
        /* The error shares the field's cell, so a wrapping error grows the
           picker instead of covering what follows */
        #picker {
          position: relative;
          display: grid;
        }
        #picker > .field,
        #picker > .load-error {
          grid-area: 1 / 1;
          min-width: 0;
        }
        /* The field keeps its place under the skeleton, so nothing moves and
           the two cross fade once loading ends */
        .field {
          transition: opacity var(--ha-animation-duration-fast, 150ms) ease-out;
        }
        :host([loading]) .field,
        .field[inert] {
          opacity: 0;
        }
        .loading-skeleton {
          position: absolute;
          inset: 0;
          --ha-skeleton-border-radius: var(--ha-border-radius-sm);
          transition: opacity var(--ha-animation-duration-fast, 150ms) ease-out;
        }
        @starting-style {
          .loading-skeleton {
            opacity: 0;
          }
        }
        /* Hidden once faded out, and at once when no fade runs */
        :host(:not([loading])) .loading-skeleton {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition:
            opacity var(--ha-animation-duration-fast, 150ms) ease-out,
            visibility 0s linear var(--ha-animation-duration-fast, 150ms);
        }
        .load-error {
          display: flex;
          align-items: center;
        }
        .load-error ha-alert {
          flex: 1;
        }
        label[disabled] {
          color: var(--mdc-text-field-disabled-ink-color, rgba(0, 0, 0, 0.6));
        }
        label {
          display: block;
          margin: 0 0 8px;
        }
        ha-input-helper-text {
          display: block;
          margin: var(--ha-space-2) 0 0;
        }
        :host([invalid]) ha-input-helper-text {
          color: var(--mdc-theme-error, var(--error-color, #b00020));
        }
        ha-input-helper-text .error,
        ha-input-helper-text .helper {
          display: block;
        }
        ha-input-helper-text .helper {
          color: var(--secondary-text-color);
        }

        wa-popover {
          --wa-space-l: 0;
          /* The surface of a dropdown menu, not of a dialog. */
          --wa-panel-border-radius: var(--ha-border-radius-md);
        }

        wa-popover::part(dialog)::backdrop {
          background: none;
        }

        wa-popover::part(body) {
          width: var(--ha-generic-picker-width, max(var(--body-width), 250px));
          max-width: var(
            --ha-generic-picker-max-width,
            var(--ha-generic-picker-width, max(var(--body-width), 250px))
          );
          display: flex;
          flex-direction: column;
          box-shadow: var(--ha-box-shadow-m);
          height: fit-content;
          min-height: var(--body-min-height, 0);
          max-height: min(70vh, 500px);
          overflow: hidden;
        }

        @media (max-height: 1000px) {
          wa-popover::part(body) {
            max-height: min(70vh, 400px);
          }
        }

        ha-bottom-sheet {
          --ha-bottom-sheet-height: 90vh;
          --ha-bottom-sheet-height: calc(100dvh - var(--ha-space-12));
          --ha-bottom-sheet-max-height: var(--ha-bottom-sheet-height);
          --ha-bottom-sheet-max-width: 600px;
          --ha-bottom-sheet-padding: 0;
          --ha-bottom-sheet-surface-background: var(--card-background-color);
          --ha-bottom-sheet-border-radius: var(--ha-border-radius-2xl);
          --ha-bottom-sheet-content-padding: 0 var(--safe-area-inset-right)
            var(--safe-area-inset-bottom) var(--safe-area-inset-left);
        }

        ha-picker-field.opened {
          --mdc-text-field-idle-line-color: var(--primary-color);
        }
      `]}};w.shadowRootOptions={...Wp.shadowRootOptions,delegatesFocus:!0},r([W({attribute:"aria-label"})],w.prototype,"ariaLabel",2),r([W({type:Boolean,attribute:"allow-custom-value"})],w.prototype,"allowCustomValue",2),r([W({type:String,attribute:"search-label"})],w.prototype,"searchLabel",2),r([W({attribute:!1})],w.prototype,"getItems",2),r([W({attribute:!1})],w.prototype,"getAdditionalItems",2),r([W({attribute:!1})],w.prototype,"rowRenderer",2),r([W({attribute:!1})],w.prototype,"searchFn",2),r([W({attribute:!1})],w.prototype,"searchKeys",2),r([W({attribute:!1})],w.prototype,"notFoundLabel",2),r([W({attribute:"empty-label"})],w.prototype,"emptyLabel",2),r([W({attribute:"popover-placement"})],w.prototype,"popoverPlacement",2),r([W({attribute:"add-button-label"})],w.prototype,"addButtonLabel",2),r([W({attribute:!1})],w.prototype,"sections",2),r([W({attribute:"selected-section"})],w.prototype,"selectedSection",2),r([W({attribute:!1})],w.prototype,"popoverAnchor",2),r([W({type:Boolean,attribute:"use-top-label"})],w.prototype,"useTopLabel",2),r([W({attribute:"custom-value-label"})],w.prototype,"customValueLabel",2),r([W({type:Boolean,attribute:"no-sort"})],w.prototype,"noSort",2),r([W({attribute:"pin-block"})],w.prototype,"pinBlock",2),r([W({type:Boolean,attribute:"no-unknown-state"})],w.prototype,"noUnknownState",2),r([W({type:Boolean,reflect:!0})],w.prototype,"loading",2),r([W({attribute:!1})],w.prototype,"loadError",2),r([ml(".container")],w.prototype,"_containerElement",2),r([ml("ha-picker-combo-box")],w.prototype,"_comboBox",2),r([ml("wa-popover")],w.prototype,"_popover",2),r([ri(),g({context:re,subscribe:!0})],w.prototype,"_hassConfig",2),r([ri(),g({context:I,subscribe:!0})],w.prototype,"_i18n",2),r([ri()],w.prototype,"_skeletonShown",2),r([ri()],w.prototype,"_opened",2),r([ri()],w.prototype,"_pickerWrapperOpen",2),r([ri()],w.prototype,"_popoverWidth",2),r([ri()],w.prototype,"_popoverMinHeight",2),r([ri()],w.prototype,"_openedNarrow",2),r([ri()],w.prototype,"_unknownValue",2),r([ri()],w.prototype,"_selectedValue",2),r([W({attribute:"error-message"})],w.prototype,"errorMessage",2),r([W({type:Boolean,reflect:!0})],w.prototype,"invalid",2),w=r([ux("ha-generic-picker")],w)});import{LitElement as fx,html as qp}from"lit";import{customElement as gx,property as fi,state as fl}from"lit/decorators.js";import jp from"memoize-one";var Re,Kp=d(()=>{ge();L();He();Di();v();F();pr();Re=class extends fx{constructor(){super(...arguments);this.autofocus=!1;this.disabled=!1;this.required=!1;this._getItemsMemoized=jp((e,t,o,a)=>{let s=e?x(e):[],l=[],c=new Set;for(let u of s){let m=t?.[u];if(!m)continue;let f=Object.keys(m.attributes).filter(h=>!o?.includes(h));for(let h of f)c.has(h)||(c.add(h),l.push({id:h,primary:a(m,h),sorting_label:h}))}return l});this._getItems=()=>this._getItemsMemoized(this.entityId,this._stateObjs,this.hideAttributes,this._formatEntityAttributeName);this._valueRenderer=jp(e=>t=>{let o=e.find(a=>a.id===t);return qp`<span slot="headline">${o?.primary??t}</span>`})}render(){return qp`
      <ha-generic-picker
        .value=${this.value}
        .label=${this.label??this._localize("ui.components.entity.entity-attribute-picker.attribute")}
        .disabled=${this.disabled||!this.entityId}
        .required=${this.required}
        .helper=${this.helper}
        .allowCustomValue=${this.allowCustomValue}
        .getItems=${this._getItems}
        .valueRenderer=${this._valueRenderer(this._getItems())}
        @value-changed=${this._valueChanged}
      >
      </ha-generic-picker>
    `}_valueChanged(e){e.stopPropagation();let t=e.detail.value;t!==this.value&&(this.value=t,p(this,"value-changed",{value:t}),p(this,"change"))}};r([fi({attribute:!1})],Re.prototype,"entityId",2),r([fi({type:Array,attribute:"hide-attributes"})],Re.prototype,"hideAttributes",2),r([fi({type:Boolean})],Re.prototype,"autofocus",2),r([fi({type:Boolean})],Re.prototype,"disabled",2),r([fi({type:Boolean})],Re.prototype,"required",2),r([fi({type:Boolean,attribute:"allow-custom-value"})],Re.prototype,"allowCustomValue",2),r([fi()],Re.prototype,"label",2),r([fi()],Re.prototype,"value",2),r([fi()],Re.prototype,"helper",2),r([fl(),An({entityIdPath:["entityId"]})],Re.prototype,"_stateObjs",2),r([fl(),g({context:Rr,subscribe:!0}),xe({transformer:e=>e?.formatEntityAttributeName})],Re.prototype,"_formatEntityAttributeName",2),r([fl(),B()],Re.prototype,"_localize",2),Re=r([gx("ha-entity-attribute-picker")],Re)});var Gp={};Ue(Gp,{HaSelectorAttribute:()=>ht});import{html as bx,LitElement as yx}from"lit";import{customElement as _x,property as ur,state as vx}from"lit/decorators.js";var ht,Yp=d(()=>{ge();He();v();Kp();ht=class extends yx{constructor(){super(...arguments);this.disabled=!1;this.required=!0}render(){return bx`
      <ha-entity-attribute-picker
        .entityId=${this.selector.attribute?.entity_id||this.context?.filter_entity}
        .hideAttributes=${this.selector.attribute?.hide_attributes}
        .value=${this.value}
        .label=${this.label}
        .helper=${this.helper}
        .disabled=${this.disabled}
        .required=${this.required}
        allow-custom-value
      ></ha-entity-attribute-picker>
    `}updated(e){if(super.updated(e),!this.value||this.selector.attribute?.entity_id||!e.has("context"))return;let t=e.get("context");if(!this.context||!t||t.filter_entity===this.context.filter_entity)return;let o;this.context.filter_entity?o=!x(this.context.filter_entity).some(s=>{let l=this._filterEntityStates?.[s];return l&&this.value in l.attributes&&l.attributes[this.value]!==void 0}):o=this.value!==void 0,o&&p(this,"value-changed",{value:void 0})}};r([ur({attribute:!1})],ht.prototype,"selector",2),r([ur()],ht.prototype,"value",2),r([ur()],ht.prototype,"label",2),r([ur()],ht.prototype,"helper",2),r([ur({type:Boolean})],ht.prototype,"disabled",2),r([ur({type:Boolean})],ht.prototype,"required",2),r([ur({attribute:!1})],ht.prototype,"context",2),r([vx(),An({entityIdPath:["context","filter_entity"]})],ht.prototype,"_filterEntityStates",2),ht=r([_x("ha-selector-attribute")],ht)});var Zp,Xp=d(()=>{v();Zp=(i,n)=>{p(i,"haptic",n)}});import Qp from"@home-assistant/webawesome/dist/components/switch/switch.js";import{css as xx}from"lit";import{customElement as Ex,property as wx}from"lit/decorators.js";var Go,Jp=d(()=>{Xp();Go=class extends Qp{constructor(){super(...arguments);this.haptic=!1;this._forwardHaptic=()=>{Zp(this,"light")}}updated(e){super.updated(e),e.has("haptic")&&(this.haptic?this.addEventListener("change",this._forwardHaptic):this.removeEventListener("change",this._forwardHaptic))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",this._forwardHaptic)}static get styles(){return[Qp.styles,xx`
        :host {
          --wa-form-control-toggle-size: var(--ha-switch-size, 24px);
          --wa-form-control-required-content: var(
            --ha-switch-required-marker,
            var(--ha-input-required-marker, "*")
          );
          --wa-form-control-required-content-offset: var(
            --ha-switch-required-marker-offset,
            0.1rem
          );
          --thumb-size: var(--ha-switch-thumb-size, 18px);
          --width: var(--ha-switch-width, 48px);
        }

        label {
          position: relative;
          /* min-height so a wrapping or multi-line label grows the host */
          min-height: max(
            var(--thumb-size),
            var(--wa-form-control-toggle-size)
          );
        }
        label::before {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100%;
          height: 100%;
          min-width: var(--ha-switch-min-touch-size, 40px);
          min-height: var(--ha-switch-min-touch-size, 40px);
        }
        label.disabled::before {
          pointer-events: none;
        }

        .switch {
          background-color: var(
            --ha-switch-background-color,
            var(--ha-color-fill-disabled-quiet-resting)
          );
          border-color: var(
            --ha-switch-border-color,
            var(--ha-color-border-neutral-normal)
          );
        }
        label:not(.disabled):hover .switch,
        label:not(.disabled) .input:focus-visible ~ .switch {
          background-color: var(
            --ha-switch-background-color-hover,
            var(
              --ha-switch-background-color,
              var(--ha-color-fill-disabled-quiet-hover)
            )
          );
        }
        .checked .switch {
          background-color: var(
            --ha-switch-checked-background-color,
            var(--ha-color-fill-primary-normal-resting)
          );
          border-color: var(
            --ha-switch-checked-border-color,
            var(--ha-color-border-primary-loud)
          );
        }
        label:not(.disabled).checked:hover .switch,
        label:not(.disabled).checked .input:focus-visible ~ .switch {
          background-color: var(
            --ha-switch-checked-background-color-hover,
            var(
              --ha-switch-checked-background-color,
              var(--ha-color-fill-primary-normal-hover)
            )
          );
          border-color: var(
            --ha-switch-checked-border-color-hover,
            var(
              --ha-switch-checked-border-color,
              var(--ha-color-border-primary-loud)
            )
          );
        }

        .switch .thumb {
          background-color: var(
            --ha-switch-thumb-background-color,
            var(--ha-color-on-neutral-normal)
          );
          border-color: var(
            --ha-switch-thumb-border-color,
            var(--ha-color-on-neutral-normal)
          );
          border-style: var(--wa-form-control-border-style);
          border-width: var(--wa-form-control-border-width);
          box-shadow: var(--ha-switch-thumb-box-shadow, var(--ha-box-shadow-s));
        }
        label:not(.disabled):hover .switch .thumb,
        label:not(.disabled) .input:focus-visible ~ .switch .thumb {
          background-color: var(
            --ha-switch-thumb-background-color-hover,
            var(
              --ha-switch-thumb-background-color,
              var(--ha-color-on-neutral-normal)
            )
          );
          border-color: var(
            --ha-switch-thumb-border-color-hover,
            var(
              --ha-switch-thumb-border-color,
              var(--ha-color-on-neutral-normal)
            )
          );
        }
        .checked .switch .thumb {
          background-color: var(
            --ha-switch-checked-thumb-background-color,
            var(--ha-color-on-primary-normal)
          );
          border-color: var(
            --ha-switch-checked-thumb-border-color,
            var(--ha-color-on-primary-normal)
          );
        }
        label:not(.disabled).checked:hover .switch .thumb,
        label:not(.disabled).checked .input:focus-visible ~ .switch .thumb {
          background-color: var(
            --ha-switch-checked-thumb-background-color-hover,
            var(
              --ha-switch-checked-thumb-background-color,
              var(--ha-color-on-primary-normal)
            )
          );
          border-color: var(
            --ha-switch-checked-thumb-border-color-hover,
            var(
              --ha-switch-checked-thumb-border-color,
              var(--ha-color-on-primary-normal)
            )
          );
        }

        label.disabled {
          opacity: 1;
          cursor: not-allowed;
        }
        /* Dim only the control, so a slotted label stays legible */
        label.disabled .switch {
          opacity: var(--ha-switch-disabled-opacity, 0.3);
        }
        label.disabled [part~="label"] {
          color: var(--disabled-text-color);
        }

        /* Focus */
        label:not(.disabled) .input:focus-visible ~ .switch .thumb {
          outline: none;
          outline-offset: none;
        }
        label:not(.disabled) .input:focus-visible ~ .switch {
          outline: var(--wa-focus-ring);
          outline-offset: var(--wa-focus-ring-offset);
        }

        :host(:empty) slot.label {
          display: none;
        }
      `]}};r([wx({type:Boolean})],Go.prototype,"haptic",2),Go=r([Ex("ha-switch")],Go)});var tu={};Ue(tu,{HaBooleanSelector:()=>Pt});import{css as Sx,html as eu,LitElement as Cx,nothing as Tx}from"lit";import{customElement as kx,property as Yo}from"lit/decorators.js";var Pt,iu=d(()=>{v();Jp();Fi();Pt=class extends Cx{constructor(){super(...arguments);this.value=!1;this.disabled=!1}render(){return eu`
      <ha-switch
        .checked=${this.value??this.placeholder===!0}
        @change=${this._handleChange}
        .disabled=${this.disabled}
      >
        <p class="primary">${this.label}</p>
        ${this.helper?eu`<p class="secondary">${this.helper}</p>`:Tx}
      </ha-switch>
    `}_handleChange(e){let t=e.target.checked;this.value!==t&&p(this,"value-changed",{value:t})}};Pt.styles=Sx`
    :host {
      display: block;
    }
    ha-switch {
      display: flex;
      width: 100%;
      min-height: 56px;
      align-items: center;
    }
    /* The switch renders its control before the label, so flip the row to keep
       the label on the start side with the control pushed to the end. */
    ha-switch::part(base) {
      width: 100%;
      flex-direction: row-reverse;
      justify-content: space-between;
      gap: var(--ha-space-2);
    }
    ha-switch::part(label) {
      margin-inline-start: 0;
      line-height: var(--ha-line-height-normal);
    }
    p {
      margin: 0;
    }
    .secondary {
      direction: var(--direction);
      padding-top: 4px;
      box-sizing: border-box;
      color: var(--secondary-text-color);
      font-size: 0.875rem;
      font-weight: var(--ha-font-weight-normal);
    }
  `,r([Yo({type:Boolean})],Pt.prototype,"value",2),r([Yo()],Pt.prototype,"placeholder",2),r([Yo()],Pt.prototype,"label",2),r([Yo()],Pt.prototype,"helper",2),r([Yo({type:Boolean})],Pt.prototype,"disabled",2),Pt=r([kx("ha-selector-boolean")],Pt)});var Zr,ua=d(()=>{Zr=(i,n)=>{let e={};return n&&(n.type&&(e.type_filter=n.type),n.domain&&(e.domain=n.domain)),i.callWS({type:"config_entries/get",...e})}});var gi,Zo=d(()=>{gi=i=>i.name?.trim()});function ru(i){let n=new Set,e=new Set;for(let t of i)e.has(t)?n.add(t):e.add(t);return n}var ou=d(()=>{});import Ix from"memoize-one";var Vi,ma,lz,ha=d(()=>{ou();Vi=i=>{let n=i.name_by_user||i.name;return n!=null?String(n).trim():void 0},ma=(i,n)=>Vi(i)||n("ui.panel.config.devices.unnamed_device",{type:n(`ui.panel.config.devices.type.${i.entry_type||"device"}`)}),lz=Ix(i=>{let n=Object.values(i).map(e=>Vi(e)).filter(e=>e!==void 0);return ru(n)})});var fa,Xo,ga=d(()=>{fa=(i,n)=>{if(i.area_id)return i.area_id;if(i.parent_device_id)return n[i.parent_device_id]?.area_id??void 0},Xo=(i,n,e)=>{let t=fa(i,e);return t?n[t]:void 0}});function Nt(i="en",n){return n[i]&&n[i].isRTL||!1}var mr=d(()=>{});var nu=d(()=>{});var au=d(()=>{ge()});var te,Ui=d(()=>{te=window});var su=d(()=>{Ui()});var lu=d(()=>{su()});import{createCollection as Cz}from"home-assistant-js-websocket";var Hi,Qo=d(()=>{nu();au();lu();Lo();Hi=(i,n,e)=>i(`component.${n}.title`)||e?.name||n});var Dx,cu,du,pu=d(()=>{Zo();ha();de();ga();mi();mr();Qo();Vr();Dx=(i,n,e,t,o,a)=>{let s=Xo(i,n,e),l=i.via_device_id?e[i.via_device_id]:void 0,c=l?ma(l,t):void 0,u=l?Xo(l,n,e):void 0,m=u?gi(u):void 0,f=i.parent_device_id?e[i.parent_device_id]:void 0,h=f?ma(f,t):void 0,b=Nt(o,a.translations);return{areaName:s?gi(s):m?`${m}${b?" \u25C2 ":" \u25B8 "}${c}`:c||void 0,viaDeviceName:c,viaDeviceAreaName:m,parentDeviceName:h}},cu=[{name:"search_labels.deviceName",weight:10},{name:"search_labels.areaName",weight:8},{name:"search_labels.domainName",weight:4},{name:"search_labels.domain",weight:4},{name:"search_labels.viaDeviceName",weight:3},{name:"search_labels.viaDeviceArea",weight:3},{name:"search_labels.parentDeviceName",weight:3},{name:"search_labels.childDeviceNames",weight:3}],du=i=>{let{states:n,areas:e,devices:t,entities:o,localize:a,language:s,translationMetadata:l,configEntryLookup:c,includeDomains:u,excludeDomains:m,includeDeviceClasses:f,deviceFilter:h,entityFilter:b,excludeDevices:R,value:P,idPrefix:S="",nested:$}=i,Ne=Object.values(t),lt=Object.values(o),jt={},ci=u||m||f||b;ci&&(jt=zd(lt));let er=new Map;if(ci){for(let E of Ne)if(E.parent_device_id){let A=er.get(E.parent_device_id);A?A.push(E):er.set(E.parent_device_id,[E])}}let tr=E=>{let A=jt[E]??[],j=er.get(E);if(!j)return A;let Ve=[...A];for(let wo of j){let Cn=jt[wo.id];Cn&&Ve.push(...Cn)}return Ve},le=Ne.filter(E=>E.id===P||!E.disabled_by);u&&(le=le.filter(E=>{let A=tr(E.id);return A.length?A.some(j=>u.includes(C(j.entity_id))):!1})),m&&(le=le.filter(E=>{let A=tr(E.id);return A.length?A.every(j=>!m.includes(C(j.entity_id))):!0})),R&&(le=le.filter(E=>!R.includes(E.id))),f&&(le=le.filter(E=>{let A=tr(E.id);return A.length?A.some(j=>{let Ve=n[j.entity_id];return Ve?Ve.attributes.device_class&&f.includes(Ve.attributes.device_class):!1}):!1})),b&&(le=le.filter(E=>{let A=tr(E.id);return A.length?A.some(j=>{let Ve=n[j.entity_id];return Ve?b(Ve):!1}):!1})),h&&(le=le.filter(E=>E.id===P||h(E)));let Ar=le.map(E=>{let A=ma(E,a),{areaName:j,viaDeviceName:Ve,viaDeviceAreaName:wo,parentDeviceName:Cn}=Dx(E,e,t,a,s,l),Rc=E.primary_config_entry?c?.[E.primary_config_entry]:void 0,vs=Rc?.domain,xs=vs?Hi(a,vs):void 0,Lc=A||a("ui.components.device-picker.unnamed_device");return{id:`${S}${E.id}`,label:"",primary:Lc,secondary:j,domain:Rc?.domain,domain_name:xs,search_labels:{deviceName:A,areaName:j||null,domain:vs||null,domainName:xs||null,viaDeviceName:Ve||null,viaDeviceArea:wo||null,parentDeviceName:Cn||null},sorting_label:[Lc,j,xs].filter(Boolean).join("_")}});if(!$)return Ar;let Kt=new Map;le.forEach((E,A)=>{Kt.set(E.id,Ar[A])});let ob=new Set(le.map(E=>E.id)),ys=new Map,_s=[];for(let E of le){let A=E.parent_device_id;if(A&&ob.has(A)){let j=ys.get(A);j?j.push(E):ys.set(A,[E])}else _s.push(E)}let Mc=(E,A)=>ut(Kt.get(E.id).primary,Kt.get(A.id).primary,s);_s.sort(Mc);let Sn=[];for(let E of _s){let A=Kt.get(E.id),j=ys.get(E.id);j?(j.sort(Mc),Sn.push({...A,search_labels:{...A.search_labels,childDeviceNames:j.map(Ve=>Kt.get(Ve.id).primary).join(" ")}}),j.forEach((Ve,wo)=>{Sn.push({...Kt.get(Ve.id),is_child:!0,last:wo===j.length-1})})):Sn.push(A)}return Sn}});var uu=d(()=>{});var mu,Bz,$x,Jo,hu,hr,fu,ba=d(()=>{uu();Bz=1800*1e3,$x=(i,n,e)=>{let t=`${n.domain}/${n.darkOptimized?"dark_":""}${n.type}.png`;if(!mu)return"";e=e??location.origin;let o=new URL(`/api/brands/${i}/${t}`,e);return o.searchParams.set("token",mu),o.toString()},Jo=(i,n)=>$x("integration",i,n),hu=i=>{let n=new URL(i,location.origin);if(n.pathname.startsWith("/api/brands/"))return n.pathname.split("/")[4];let e=n.pathname.split("/").filter(o=>o.length>0),t=e.indexOf("_");return t!==-1&&t+1<e.length?e[t+1]:e[1]??""},hr=i=>{try{return new URL(i,location.origin).pathname.startsWith("/api/brands/")||i.startsWith("https://brands.home-assistant.io/")}catch{return!1}},fu=i=>hr(i)?i.replace(/\/(icon|logo)(@2x)?\.png(?=$|[?#])/,"/dark_$1$2.png"):i});import{LitElement as Ax,css as Mx,html as Rx}from"lit";import{customElement as Lx,property as Fx}from"lit/decorators.js";var Xr,gu=d(()=>{Xr=class extends Ax{constructor(){super(...arguments);this.end=!1}render(){return Rx`
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 48 48"
        preserveAspectRatio="none"
      >
        <line
          x1="24"
          y1="0"
          x2="24"
          y2=${this.end?"24":"48"}
          vector-effect="non-scaling-stroke"
        ></line>
        <line
          x1="24"
          y1="24"
          x2="36"
          y2="24"
          vector-effect="non-scaling-stroke"
        ></line>
      </svg>
    `}};Xr.styles=Mx`
    :host {
      display: block;
      width: 48px;
      height: 48px;
    }
    svg {
      /* Inline, the SVG sits on the text baseline and the line box adds space
         below it, so it overflows the host and makes the list around it
         scrollable. */
      display: block;
    }
    line {
      stroke: var(--divider-color);
      stroke-width: 2;
      stroke-dasharray: 2;
    }
  `,r([Fx({type:Boolean,reflect:!0})],Xr.prototype,"end",2),Xr=r([Lx("ha-tree-indicator")],Xr)});var bu,yu=d(()=>{v();bu=(i,n)=>p(i,"show-dialog",{dialogTag:"dialog-device-replaced",dialogImport:()=>Promise.resolve().then(()=>_(y(),1)),dialogParams:n})});import{mdiSwapHorizontal as Ox}from"@mdi/js";import{css as zx,html as Tt,LitElement as Px,nothing as Qr}from"lit";import{customElement as Nx,property as ue,query as Vx,state as fr}from"lit/decorators.js";import{styleMap as Ux}from"lit/directives/style-map.js";import gl from"memoize-one";var k,bl=d(()=>{L();Di();v();Zo();ha();ga();mr();ua();F();pu();Vr();Qo();ba();$i();ct();pr();ee();gu();yu();k=class extends Px{constructor(){super(...arguments);this.autofocus=!1;this.disabled=!1;this.required=!1;this.invalid=!1;this.hideClearIcon=!1;this._configEntryLookup={};this._loadingCompositeSplits=!1;this._getDevicesMemoized=gl((e,t,o,a,s,l,c,u,m,f,h)=>du({states:e,areas:t.areas,devices:t.devices,entities:t.entities,localize:o.localize,language:o.locale.language,translationMetadata:o.translationMetadata,configEntryLookup:a,includeDomains:s,excludeDomains:l,includeDeviceClasses:c,deviceFilter:u,entityFilter:m,excludeDevices:f,value:h,nested:!0}));this._getReplacement=gl((e,t,o,a,s)=>{if(!e||!o||t[e])return;let l=o[e];if(!l)return;let c=new Set(a.filter(m=>typeof m!="string").map(m=>m.id));return{candidates:l.split_ids.filter(m=>c.has(m)&&(!s||s.includes(m))),primaryId:l.primary_id}});this._getItems=()=>this._getDevicesMemoized(this._states,this._registries,this._i18n,this._configEntryLookup,this.includeDomains,this.excludeDomains,this.includeDeviceClasses,this.deviceFilter,this.entityFilter,this.excludeDevices,this.value);this._searchFn=(e,t,o)=>{let a=new Set(t.map(u=>u.id)),s=o.filter(u=>a.has(u.id)),l=new Set(s.map(u=>u.id)),c=t.filter(u=>!l.has(u.id));return[...s.map((u,m)=>{if(!u.is_child)return u;let f=s[m+1];return{...u,last:!f||!f.is_child}}),...c]};this._valueRenderer=gl((e,t,o,a,s,l,c)=>u=>{let m=u,f=o.devices[m];if(!f)return t?Tt`
              <ha-svg-icon
                slot="start"
                .path=${Ox}
              ></ha-svg-icon>
              <span slot="headline"
                >${a("ui.components.device-picker.device_replaced")}</span
              >
            `:Tt`<span slot="headline">${m}</span>`;let h=Xo(f,o.areas,o.devices),b=f?Vi(f):void 0,R=h?gi(h):void 0,P=b,S=R,$=f.primary_config_entry?e[f.primary_config_entry]:void 0;return Tt`
          ${$?Tt`<img
                  slot="start"
                  alt=""
                  crossorigin="anonymous"
                  referrerpolicy="no-referrer"
                  src=${Jo({domain:$.domain,type:"icon",darkOptimized:s},l)}
                />`:Qr}
          <span slot="headline">${P}</span>
          <span slot="supporting-text">${S}</span>
        `});this._rowRenderer=e=>{let t=Nt(this._i18n.language,this._i18n.translationMetadata.translations);return Tt`
      <ha-combo-box-item
        style=${e.is_child?"--ha-combo-box-item-padding-inline-start: var(--ha-space-12);":""}
      >
        ${e.is_child?Tt`<ha-tree-indicator
                style=${Ux({width:"var(--ha-space-12)",position:"absolute",top:"0",height:"100%",left:t?void 0:"var(--ha-space-1)",right:t?"var(--ha-space-1)":void 0,transform:t?"scaleX(-1)":""})}
                .end=${e.last}
                slot="start"
              ></ha-tree-indicator>`:Qr}
        ${e.domain?Tt`
                <img
                  slot="start"
                  alt=""
                  crossorigin="anonymous"
                  referrerpolicy="no-referrer"
                  src=${Jo({domain:e.domain,type:"icon",darkOptimized:this._darkMode},this._hassUrl)}
                />
              `:Qr}

        <span slot="headline">${e.primary}</span>
        ${e.secondary?Tt`<span slot="supporting-text">${e.secondary}</span>`:Qr}
        ${e.domain_name?Tt`
                <div slot="trailing-supporting-text" class="domain">
                  ${e.domain_name}
                </div>
              `:Qr}
      </ha-combo-box-item>
    `};this._handleReplace=()=>{let e=this._getReplacement(this.value,this._registries.devices,this._compositeSplits,this._getItems(),this.replacementDeviceIds);if(!e?.candidates.length)return;let{candidates:t,primaryId:o}=e;if(t.length===1){this._setValue(t[0]);return}bu(this,{originalDeviceId:this.value,candidates:t,primaryId:o,onResolved:a=>this._setValue(a)})};this._notFoundLabel=e=>this._i18n.localize("ui.components.device-picker.no_match",{term:Tt`<b>‘${e}’</b>`})}firstUpdated(e){super.firstUpdated(e),this._loadConfigEntries()}willUpdate(e){let t=this._registries?.devices;if(!t||!this.value||this._compositeSplits!==void 0||this._loadingCompositeSplits)return;let o=e.get("_registries"),a=e.has("_registries")&&t!==o?.devices;(e.has("value")||a)&&!t[this.value]&&this._loadCompositeSplits()}async _loadConfigEntries(){if(!this._api)return;let e=await Zr(this._api);this._configEntryLookup=Object.fromEntries(e.map(t=>[t.entry_id,t]))}async _loadCompositeSplits(){if(!(!this._api||!this._connection)){this._loadingCompositeSplits=!0;try{this._compositeSplits=await Od(this._connection.connection,this._api.callWS)}catch{this._compositeSplits={}}finally{this._loadingCompositeSplits=!1}}}render(){let e=this.placeholder??this._i18n.localize("ui.components.device-picker.placeholder"),t=this.value&&!this._registries.devices[this.value]&&this._compositeSplits?.[this.value]?this._getReplacement(this.value,this._registries.devices,this._compositeSplits,this._getItems(),this.replacementDeviceIds):void 0,o=!!t?.candidates.length,a=this._valueRenderer(this._configEntryLookup,o,this._registries,this._i18n.localize,this._darkMode,this._hassUrl,this._brandsAccessToken);return Tt`
      <ha-generic-picker
        .noUnknownState=${o}
        .autofocus=${this.autofocus}
        .disabled=${this.disabled}
        .helper=${this.helper}
        .invalid=${this.invalid}
        .errorMessage=${this.errorMessage}
        .label=${this.label}
        .searchLabel=${this.searchLabel}
        .notFoundLabel=${this._notFoundLabel}
        .emptyLabel=${this._i18n.localize("ui.components.device-picker.no_devices")}
        .placeholder=${e}
        .value=${this.value}
        .rowRenderer=${this._rowRenderer}
        .getItems=${this._getItems}
        .searchFn=${this._searchFn}
        no-sort
        .hideClearIcon=${this.hideClearIcon}
        .valueRenderer=${a}
        .searchKeys=${cu}
        .unknownItemText=${this._i18n.localize("ui.components.device-picker.unknown")}
        @value-changed=${this._valueChanged}
      >
      </ha-generic-picker>
      ${o?this._renderReplacedAlert(t):Qr}
    `}_renderReplacedAlert(e){let{candidates:t}=e,o=t.length===1?this._registries.devices[t[0]]:void 0,a=o?Vi(o):void 0,s=o?.primary_config_entry?this._configEntryLookup[o.primary_config_entry]?.domain:void 0;return Tt`
      <ha-alert alert-type="warning">
        ${a&&s?this._i18n.localize("ui.components.device-picker.device_replaced_by_one_integration",{device:a,integration:Hi(this._i18n.localize,s)}):a?this._i18n.localize("ui.components.device-picker.device_replaced_by_one",{device:a}):this._i18n.localize("ui.components.device-picker.device_replaced_by_multiple",{count:t.length})}
        <ha-button
          slot="action"
          appearance="plain"
          variant="warning"
          @click=${this._handleReplace}
        >
          ${t.length===1?this._i18n.localize("ui.components.device-picker.replace_update"):this._i18n.localize("ui.components.device-picker.replace_choose")}
        </ha-button>
      </ha-alert>
    `}_setValue(e){this.value=e,p(this,"value-changed",{value:e})}async open(){await this.updateComplete,await this._picker?.open()}_valueChanged(e){e.stopPropagation();let t=e.detail.value;this.value=t,p(this,"value-changed",{value:t})}};k.styles=zx`
    ha-alert {
      display: block;
      margin-top: 8px;
    }
  `,r([g({context:Ft,subscribe:!0})],k.prototype,"_states",2),r([fr(),g({context:Ci,subscribe:!0})],k.prototype,"_registries",2),r([fr(),g({context:I,subscribe:!0})],k.prototype,"_i18n",2),r([fr(),g({context:Ti,subscribe:!0}),xe({transformer:e=>e?.themes?.darkMode})],k.prototype,"_darkMode",2),r([fr(),g({context:re,subscribe:!0}),xe({transformer:e=>e?.auth?.data.hassUrl})],k.prototype,"_hassUrl",2),r([fr(),g({context:In,subscribe:!0})],k.prototype,"_brandsAccessToken",2),r([g({context:fe,subscribe:!0})],k.prototype,"_api",2),r([g({context:Ie,subscribe:!0})],k.prototype,"_connection",2),r([ue({type:Boolean})],k.prototype,"autofocus",2),r([ue({type:Boolean})],k.prototype,"disabled",2),r([ue({type:Boolean})],k.prototype,"required",2),r([ue()],k.prototype,"label",2),r([ue()],k.prototype,"value",2),r([ue()],k.prototype,"helper",2),r([ue({type:Boolean})],k.prototype,"invalid",2),r([ue({attribute:"error-message"})],k.prototype,"errorMessage",2),r([ue()],k.prototype,"placeholder",2),r([ue({type:String,attribute:"search-label"})],k.prototype,"searchLabel",2),r([ue({attribute:!1})],k.prototype,"createDomains",2),r([ue({type:Array,attribute:"include-domains"})],k.prototype,"includeDomains",2),r([ue({type:Array,attribute:"exclude-domains"})],k.prototype,"excludeDomains",2),r([ue({type:Array,attribute:"include-device-classes"})],k.prototype,"includeDeviceClasses",2),r([ue({type:Array,attribute:"exclude-devices"})],k.prototype,"excludeDevices",2),r([ue({attribute:!1})],k.prototype,"deviceFilter",2),r([ue({attribute:!1})],k.prototype,"entityFilter",2),r([ue({attribute:"hide-clear-icon",type:Boolean})],k.prototype,"hideClearIcon",2),r([ue({attribute:!1})],k.prototype,"replacementDeviceIds",2),r([Vx("ha-generic-picker")],k.prototype,"_picker",2),r([fr()],k.prototype,"_configEntryLookup",2),r([fr()],k.prototype,"_compositeSplits",2),k=r([Nx("ha-device-picker")],k)});import{css as Hx,html as _u,LitElement as Bx}from"lit";import{customElement as Wx,property as Vt}from"lit/decorators.js";var Le,vu=d(()=>{v();bl();Le=class extends Bx{constructor(){super(...arguments);this.disabled=!1;this.required=!1}render(){let e=this._currentDevices;return _u`
      ${e.map(t=>_u`
          <div>
            <ha-device-picker
              .curValue=${t}
              .deviceFilter=${this.deviceFilter}
              .entityFilter=${this.entityFilter}
              .includeDomains=${this.includeDomains}
              .excludeDomains=${this.excludeDomains}
              .includeDeviceClasses=${this.includeDeviceClasses}
              .value=${t}
              .label=${this.pickedDeviceLabel}
              .disabled=${this.disabled}
              @value-changed=${this._deviceChanged}
            ></ha-device-picker>
          </div>
        `)}
      <div>
        <ha-device-picker
          .helper=${this.helper}
          .deviceFilter=${this.deviceFilter}
          .entityFilter=${this.entityFilter}
          .includeDomains=${this.includeDomains}
          .excludeDomains=${this.excludeDomains}
          .excludeDevices=${e}
          .includeDeviceClasses=${this.includeDeviceClasses}
          .label=${this.pickDeviceLabel}
          .disabled=${this.disabled}
          .required=${this.required&&!e.length}
          @value-changed=${this._addDevice}
        ></ha-device-picker>
      </div>
    `}get _currentDevices(){return this.value||[]}async _updateDevices(e){p(this,"value-changed",{value:e}),this.value=e}_deviceChanged(e){e.stopPropagation();let t=e.currentTarget.curValue,o=e.detail.value;o!==t&&(o===void 0?this._updateDevices(this._currentDevices.filter(a=>a!==t)):this._updateDevices(this._currentDevices.map(a=>a===t?o:a)))}async _addDevice(e){e.stopPropagation();let t=e.detail.value;if(e.currentTarget.value="",!t)return;let o=this._currentDevices;o.includes(t)||this._updateDevices([...o,t])}};Le.styles=Hx`
    div {
      margin-top: 8px;
    }
  `,r([Vt({type:Array})],Le.prototype,"value",2),r([Vt()],Le.prototype,"helper",2),r([Vt({type:Boolean})],Le.prototype,"disabled",2),r([Vt({type:Boolean})],Le.prototype,"required",2),r([Vt({type:Array,attribute:"include-domains"})],Le.prototype,"includeDomains",2),r([Vt({type:Array,attribute:"exclude-domains"})],Le.prototype,"excludeDomains",2),r([Vt({type:Array,attribute:"include-device-classes"})],Le.prototype,"includeDeviceClasses",2),r([Vt({attribute:"picked-device-label"})],Le.prototype,"pickedDeviceLabel",2),r([Vt({attribute:"pick-device-label"})],Le.prototype,"pickDeviceLabel",2),r([Vt({attribute:!1})],Le.prototype,"deviceFilter",2),r([Vt({attribute:!1})],Le.prototype,"entityFilter",2),Le=r([Wx("ha-devices-picker")],Le)});var xu={};Ue(xu,{HaDeviceSelector:()=>We});import{html as yl,LitElement as qx,nothing as jx}from"lit";import{customElement as Kx,property as gr,state as Gx}from"lit/decorators.js";import Yx from"memoize-one";var We,Eu=d(()=>{ge();L();v();ua();F();Vr();Ur();bl();vu();We=class extends qx{constructor(){super(...arguments);this._fetchedConfigEntries=!1;this.disabled=!1;this.required=!0;this._deviceIntegrationLookup=Yx((e,t,o)=>Fo(Object.values(e),Object.values(t),o));this._filterDevices=e=>{if(!this.selector.device?.filter)return!0;let t=this._hasIntegration(this.selector)?this._deviceIntegrationLookup(this._registries.entities,this._registries.devices,this._configEntries):void 0;return x(this.selector.device.filter).some(o=>Hs(o,e,t))};this._filterEntities=e=>x(this.selector.device.entity).some(t=>Un(t,e,void 0,this._registries.entities,this._registries.devices))}_hasIntegration(e){return e.device?.filter&&x(e.device.filter).some(t=>t.integration)||e.device?.entity&&x(e.device.entity).some(t=>t.integration)}willUpdate(e){e.get("selector")&&this.value!==void 0&&(this.selector.device?.multiple&&!Array.isArray(this.value)?(this.value=[this.value],p(this,"value-changed",{value:this.value})):!this.selector.device?.multiple&&Array.isArray(this.value)&&(this.value=this.value[0],p(this,"value-changed",{value:this.value})))}updated(e){super.updated(e),!this._fetchedConfigEntries&&this._hasIntegration(this.selector)&&(this._fetchedConfigEntries=!0,Zr(this._api).then(t=>{this._configEntries=t}).catch(()=>{this._configEntries=[]}))}render(){return this._hasIntegration(this.selector)&&!this._configEntries?jx:this.selector.device?.multiple?yl`
      ${this.label?yl`<label>${this.label}</label>`:""}
      <ha-devices-picker
        .value=${this.value}
        .helper=${this.helper}
        .deviceFilter=${this._filterDevices}
        .entityFilter=${this.selector.device?.entity?this._filterEntities:void 0}
        .disabled=${this.disabled}
        .required=${this.required}
      ></ha-devices-picker>
    `:yl`
        <ha-device-picker
          .value=${this.value}
          .label=${this.label}
          .helper=${this.helper}
          .deviceFilter=${this._filterDevices}
          .entityFilter=${this.selector.device?.entity?this._filterEntities:void 0}
          .placeholder=${this.placeholder}
          .disabled=${this.disabled}
          .required=${this.required}
        ></ha-device-picker>
      `}};r([gr({attribute:!1})],We.prototype,"selector",2),r([g({context:Ci,subscribe:!0})],We.prototype,"_registries",2),r([g({context:fe,subscribe:!0})],We.prototype,"_api",2),r([Gx()],We.prototype,"_configEntries",2),r([gr()],We.prototype,"value",2),r([gr()],We.prototype,"label",2),r([gr()],We.prototype,"helper",2),r([gr()],We.prototype,"placeholder",2),r([gr({type:Boolean})],We.prototype,"disabled",2),r([gr({type:Boolean})],We.prototype,"required",2),We=r([Kx("ha-selector-device")],We)});var _l,wu=d(()=>{_l=async(i,n,e,t,o,...a)=>{let s=o,l=s[i],c=f=>!t||t(o,f.result)===f.cacheKey?f.result:(s[i]===f&&(s[i]=void 0),_l(i,n,e,t,o,...a));if(l)return l instanceof Promise?l.then(c):c(l);let u=e(o,...a),m=u.then(f=>({result:f,cacheKey:t?.(o,f)}));return s[i]=m,m.then(f=>{s[i]=f,setTimeout(()=>{s[i]===f&&(s[i]=void 0)},n)},()=>{s[i]===m&&(s[i]=void 0)}),u}});var Su,Cu,Tu=d(()=>{wu();Su=new WeakMap,Cu=(i,n)=>{let e=Su.get(i);return e||(e={},Su.set(i,e)),_l("_entitySources",3e4,()=>i({type:"entity/source"}),()=>Object.keys(n).length,e)}});var xl={};Ue(xl,{default:()=>Qx});import vl,{AutoScroll as Zx,OnSpill as Xx}from"sortablejs/modular/sortable.core.esm.js";var Qx,El=d(()=>{vl.mount(Xx);vl.mount(new Zx);Qx=vl});import{html as Jx,LitElement as eE,nothing as tE}from"lit";import{customElement as iE,property as bi}from"lit/decorators.js";var ft,Jr=d(()=>{v();ft=class extends eE{constructor(){super(...arguments);this.disabled=!1;this.noStyle=!1;this.invertSwap=!1;this.rollback=!0;this._shouldBeDestroy=!1;this._handleUpdate=e=>{p(this,"item-moved",{newIndex:e.newIndex,oldIndex:e.oldIndex})};this._handleAdd=e=>{p(this,"item-added",{index:e.newIndex,data:e.item.sortableData,item:e.item})};this._handleRemove=e=>{p(this,"item-removed",{index:e.oldIndex})};this._handleEnd=async e=>{p(this,"drag-end"),this.rollback&&e.item.placeholder&&(e.item.placeholder.replaceWith(e.item),delete e.item.placeholder)};this._handleStart=()=>{p(this,"drag-start")};this._handleChoose=e=>{this.rollback&&(e.item.placeholder=document.createComment("sort-placeholder"),e.item.after(e.item.placeholder))}}updated(e){e.has("disabled")&&(this.disabled?this._destroySortable():this._createSortable())}disconnectedCallback(){super.disconnectedCallback(),this._shouldBeDestroy=!0,setTimeout(()=>{this._shouldBeDestroy&&(this._destroySortable(),this._shouldBeDestroy=!1)},1)}connectedCallback(){super.connectedCallback(),this._shouldBeDestroy=!1,this.hasUpdated&&!this.disabled&&this._createSortable()}createRenderRoot(){return this}render(){return this.noStyle?tE:Jx`
      <style>
        .sortable-fallback {
          display: none !important;
        }

        .sortable-ghost {
          box-shadow: 0 0 0 2px var(--primary-color);
          background: rgba(var(--rgb-primary-color), 0.25);
          border-radius: var(--ha-border-radius-sm);
          opacity: 0.4;
        }

        .sortable-drag {
          border-radius: var(--ha-border-radius-sm);
          opacity: 1;
          background: var(--card-background-color);
          box-shadow: 0px 4px 8px 3px #00000026;
          cursor: grabbing;
        }
      </style>
    `}async _createSortable(){if(this._sortable)return;let e=this.children[0];if(!e)return;let t=(await Promise.resolve().then(()=>(El(),xl))).default,o={scroll:!0,forceAutoScrollFallback:!0,scrollSpeed:20,animation:150,...this.options,onChoose:this._handleChoose,onStart:this._handleStart,onEnd:this._handleEnd,onUpdate:this._handleUpdate,onAdd:this._handleAdd,onRemove:this._handleRemove};this.draggableSelector&&(o.draggable=this.draggableSelector),this.handleSelector&&(o.handle=this.handleSelector),this.invertSwap!==void 0&&(o.invertSwap=this.invertSwap),this.group&&(o.group=this.group),this.filter&&(o.filter=this.filter),this._sortable=new t(e,o)}_destroySortable(){this._sortable&&(this._sortable.destroy(),this._sortable=void 0)}};r([bi({type:Boolean})],ft.prototype,"disabled",2),r([bi({type:Boolean,attribute:"no-style"})],ft.prototype,"noStyle",2),r([bi({type:String,attribute:"draggable-selector"})],ft.prototype,"draggableSelector",2),r([bi({type:String,attribute:"handle-selector"})],ft.prototype,"handleSelector",2),r([bi({type:String,attribute:"filter"})],ft.prototype,"filter",2),r([bi({type:String})],ft.prototype,"group",2),r([bi({type:Boolean,attribute:"invert-swap"})],ft.prototype,"invertSwap",2),r([bi({attribute:!1})],ft.prototype,"options",2),r([bi({type:Boolean})],ft.prototype,"rollback",2),ft=r([iE("ha-sortable")],ft)});var ku,Iu=d(()=>{ku=i=>i.name?.trim()});var en,tn=d(()=>{en=i=>i.slice(i.indexOf(".")+1)});var Du,wl,Sl=d(()=>{tn();Du=(i,n)=>n.friendly_name===void 0?en(i).replace(/_/g," "):(n.friendly_name??"").toString(),wl=i=>Du(i.entity_id,i.attributes)});var $u,Au,Cl,ya=d(()=>{ga();$u=(i,n,e,t,o)=>{let a=n[i.entity_id];return a?Cl(a,n,e,t,o):{entity:null,device:null,parentDevice:null,area:null,floor:null}},Au=(i,n,e)=>{let t=n[i];if(!t)return;let o=t.device_id,a=o?e[o]:void 0;return t.area_id||(a?fa(a,e):void 0)||void 0},Cl=(i,n,e,t,o)=>{let a=n[i.entity_id],s=i?.device_id,l=s?e[s]:void 0,c=l?.parent_device_id?e[l.parent_device_id]:void 0,u=i?.area_id||(l?fa(l,e):void 0),m=u?t[u]:void 0,f=m?.floor_id,h=f?o[f]:void 0;return{entity:a,device:l||null,parentDevice:c||null,area:m||null,floor:h||null}}});var eo,_a=d(()=>{eo=[{type:"parent_device"},{type:"device"},{type:"entity"}]});var rE,Tl,to,Mu,va,br=d(()=>{ge();mr();Zo();ha();Iu();Sl();ya();_a();_a();rE=i=>(i.name??("original_name"in i&&i.original_name!=null?String(i.original_name):void 0))||void 0,Tl=(i,n,e)=>{let{device:t,parentDevice:o,area:a,floor:s}=Cl(i,n.entities,n.devices,n.areas,n.floors),l=rE(i),c=e?.followContext??!0,u=!c||i.next_name_part==="device"||!l?t:null,m=!c||i.next_name_part==="device"&&t?.next_name_part==="parent_device"?o:null;return{entity:l,device:u?Vi(u):void 0,parent_device:m?Vi(m):void 0,area:a?gi(a):void 0,floor:s?ku(s):void 0}},to=(i,n,e)=>{let t=n.entities[i.entity_id];return t?Tl(t,n,e):{entity:wl(i)}},Mu=(i,n)=>{let e=to(i,n,{followContext:!1});return{entityName:e.entity||null,friendlyName:wl(i)||null,deviceName:e.device||null,parentDeviceName:e.parent_device||null,areaName:e.area||null}},va=(i,n)=>{let e=to(n,i),t=Nt(i.language,i.translationMetadata.translations),o=e.entity||e.device||n.entity_id,a=[e.area,e.parent_device,e.entity?e.device:void 0].filter(Boolean).join(t?" \u25C2 ":" \u25B8 ")||void 0;return{primary:o,secondary:a}}});var Ru,Lu,xa,oE,Fu,kl,Ou=d(()=>{ya();de();br();mi();Qo();Ru=[{name:"search_labels.entityName",weight:10},{name:"search_labels.friendlyName",weight:8},{name:"search_labels.deviceName",weight:7},{name:"search_labels.parentDeviceName",weight:6},{name:"search_labels.areaName",weight:6},{name:"search_labels.domainName",weight:6},{name:"search_labels.entityId",weight:3}],Lu=i=>{let{states:n,localize:e,includeDomains:t,excludeDomains:o,entityFilter:a,includeDeviceClasses:s,includeUnitOfMeasurement:l,includeEntities:c,excludeEntities:u,value:m,idPrefix:f=""}=i,h,b=Object.keys(n);if(c){let S=new Set(c);b=b.filter($=>S.has($))}if(u){let S=new Set(u);b=b.filter($=>!S.has($))}if(t){let S=new Set(t);b=b.filter($=>S.has(C($)))}if(o){let S=new Set(o);b=b.filter($=>!S.has(C($)))}let R=new Map,P={entities:i.entities,devices:i.devices,areas:i.areas,floors:i.floors,language:i.language,translationMetadata:i.translationMetadata};return h=b.map(S=>{let $=n[S],Ne=C(S),lt=R.get(Ne);lt===void 0&&(lt=Hi(e,Ne),R.set(Ne,lt));let{primary:jt,secondary:ci}=va(P,$);return{id:`${f}${S}`,primary:jt,secondary:ci,domain_name:lt,sorting_label:[jt,ci].filter(Boolean).join("_"),search_labels:{...Mu($,P),domainName:lt||null,entityId:S},stateObj:$}}),s&&(h=h.filter(S=>S.id===m||S.stateObj?.attributes.device_class&&s.includes(S.stateObj.attributes.device_class))),l&&(h=h.filter(S=>S.id===m||S.stateObj?.attributes.unit_of_measurement&&l.includes(S.stateObj.attributes.unit_of_measurement))),a&&(h=h.filter(S=>S.id===m||S.stateObj&&a(S.stateObj))),h},xa=3,oE=(i,n,e,t)=>{if(!i)return xa;if(n.entities.has(i))return 0;let o=e[i]?.device_id;if(o&&n.devices.has(o))return 1;let a=Au(i,e,t);return a&&n.areas.has(a)?2:xa},Fu=(i,n,e,t)=>i.map(o=>({...o,relatedRank:oE(o.stateObj?.entity_id,n,e,t)})),kl=(i,n)=>[...i].sort((e,t)=>{let o=(e.relatedRank??xa)-(t.relatedRank??xa);return o!==0||n===void 0?o:ut(e.sorting_label??"",t.sorting_label??"",n)})});var nE,zu,Pu=d(()=>{v();nE=()=>Promise.resolve().then(()=>_(y(),1)),zu=(i,n)=>{p(i,"show-dialog",{dialogTag:"dialog-helper-detail",dialogImport:nE,dialogParams:n})}});function sE(i){return rn.has(i)||aE.has(i)?`--${i}-color`:i}function Ea(i){let n=sE(i);return n!==i?`var(${n})`:i}var rn,aE,wa=d(()=>{rn=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white"]),aE=new Set(["primary-text","secondary-text","disabled"])});var lE,Il,on=d(()=>{lE=["ai_task","button","conversation","event","image","infrared","input_button","notify","radio_frequency","scene","stt","tag","tts","wake_word","datetime"],Il=new Set(lE)});function nn(i,n){let e=C(i.entity_id),t=n!==void 0?n:i?.state;if(Il.has(e))return t!==De;if(t===De||t===ko||t===Is&&e!=="alert")return!1;switch(e){case"alarm_control_panel":return t!=="disarmed";case"alert":return t!=="idle";case"cover":return t!=="closed";case"device_tracker":case"person":return t!=="not_home";case"lawn_mower":return!["docked","paused","idle"].includes(t);case"lock":return t!=="locked";case"media_player":return t!=="standby";case"vacuum":return!["idle","docked","paused"].includes(t);case"valve":return t!=="closed";case"plant":return t==="problem";case"group":return["on","home","open","locked","problem"].includes(t);case"timer":return t==="active";case"timer_list":return t!=="0";case"camera":return["streaming","recording"].includes(t)}return!0}var Sa=d(()=>{pi();de();on()});var Ca,Nu,an=d(()=>{de();Xt();Ca=i=>{let n=i.attributes.entity_id||[],e=[...new Set(n.map(t=>C(t)))];return e.length===1?e[0]:void 0},Nu=(i,n)=>{let e=n?.capabilities?.group_entities??i.attributes.group_entities??i.attributes.entity_id;return Array.isArray(e)?e:void 0}});function Vu(i){return Array.isArray(i)?i.reduceRight((n,e)=>`var(${e}${n?`, ${n}`:""})`,void 0):`var(${i})`}var Uu=d(()=>{});var Hu,Bu=d(()=>{Hu=i=>{let n=Number(i);if(!isNaN(n))return n>=70?"--state-sensor-battery-high-color":n>=30?"--state-sensor-battery-medium-color":"--state-sensor-battery-low-color"}});var Wu,Dl,qu,cE,dE,ju,Ku=d(()=>{pi();an();Uu();ws();Bu();de();Sa();Wu=new Set(["alarm_control_panel","alert","automation","binary_sensor","calendar","camera","climate","cover","device_tracker","fan","group","humidifier","input_boolean","lawn_mower","light","lock","media_player","person","plant","remote","schedule","script","siren","sun","switch","timer","timer_list","update","vacuum","valve","water_heater","weather"]),Dl=(i,n)=>{if((n!==void 0?n:i?.state)===De)return"var(--state-unavailable-color)";let t=dE(i,n);if(t)return Vu(t)},qu=(i,n,e)=>{let t=e!==void 0?e:n.state,o=nn(n,e);return cE(i,n.attributes.device_class,t,o)},cE=(i,n,e,t)=>{let o=[],a=kn(e,"_"),s=t?"active":"inactive";return n&&o.push(`--state-${i}-${n}-${a}-color`),o.push(`--state-${i}-${a}-color`,`--state-${i}-${s}-color`,`--state-${s}-color`),o},dE=(i,n)=>{let e=n!==void 0?n:i?.state,t=C(i.entity_id),o=i.attributes.device_class;if(t==="sensor"&&o==="battery"){let a=Hu(e);if(a)return[a]}if(t==="group"){let a=Ca(i);if(a&&Wu.has(a))return qu(a,i,n)}if(Wu.has(t))return qu(t,i,n)},ju=i=>i.attributes.brightness&&C(i.entity_id)!=="plant"?`brightness(${(i.attributes.brightness+245)/5}%)`:""});import{css as pE}from"lit";var Gu,Yu=d(()=>{Gu=pE`
  ha-state-icon[data-domain="alarm_control_panel"][data-state="pending"],
  ha-state-icon[data-domain="alarm_control_panel"][data-state="arming"],
  ha-state-icon[data-domain="alarm_control_panel"][data-state="triggered"],
  ha-state-icon[data-domain="lock"][data-state="jammed"] {
    animation: pulse 1s infinite;
  }

  @keyframes pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }

  /* Color the icon if unavailable */
  ha-state-icon[data-state="unavailable"] {
    color: var(--state-unavailable-color);
  }
`});var Zu=d(()=>{});import{mdiFan as j1,mdiFire as K1,mdiPower as G1,mdiSnowflake as Y1,mdiSunSnowflakeVariant as Z1,mdiThermostat as X1,mdiThermostatAuto as Q1,mdiWaterPercent as J1}from"@mdi/js";var uE,eN,$l,Xu=d(()=>{Zu();uE=["auto","heat_cool","heat","cool","dry","fan_only","off"],eN=uE.reduce((i,n,e)=>(i[n]=e,i),{}),$l={cooling:"cool",defrosting:"heat",drying:"dry",fan:"fan_only",heating:"heat",idle:"off",off:"off",preheating:"heat"}});import{mdiAlert as mE}from"@mdi/js";import{LitElement as hE,css as fE,html as Qu,nothing as gE}from"lit";import{customElement as bE,property as io,state as Ta}from"lit/decorators.js";import{ifDefined as Ju}from"lit/directives/if-defined.js";import{styleMap as yE}from"lit/directives/style-map.js";var Qe,em=d(()=>{L();Di();wa();de();Xt();Sa();Ku();Yu();rr();Xu();F();ba();Qe=class extends hE{constructor(){super(...arguments);this.icon=!0;this._iconStyle={}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.overrideImage===void 0&&(this.stateObj?.attributes.entity_picture||this.stateObj?.attributes.entity_picture_local)&&this.requestUpdate("stateObj")}disconnectedCallback(){super.disconnectedCallback(),this.overrideImage===void 0&&(this.stateObj?.attributes.entity_picture||this.stateObj?.attributes.entity_picture_local)&&(this.style.backgroundImage="")}get _color(){return this.color?this.color:this.stateColor!==void 0?this.stateColor?"state":"none":(this.stateObj?$e(this.stateObj):void 0)==="light"?"state":void 0}render(){let e=this.stateObj;if(!e&&!this.overrideIcon&&!this.overrideImage)return Qu`<div class="missing">
        <ha-svg-icon .path=${mE}></ha-svg-icon>
      </div>`;let t=this.getClass();if(t&&t.forEach((a,s)=>{a?this.classList.add(s):this.classList.remove(s)}),!this.icon)return gE;let o=e?$e(e):void 0;return Qu`<ha-state-icon
      style=${yE(this._iconStyle)}
      data-domain=${Ju(o)}
      data-state=${Ju(e?.state)}
      .icon=${this.overrideIcon}
      .stateObj=${e}
    ></ha-state-icon>`}willUpdate(e){if(super.willUpdate(e),!e.has("stateObj")&&!e.has("overrideImage")&&!e.has("overrideIcon")&&!e.has("stateColor")&&!e.has("color")&&!e.has("_connection")&&!e.has("_brandsAccessToken")&&!e.has("_darkMode"))return;let t=this.stateObj,o={},a="";if(this.icon=!0,t){let s=C(t.entity_id),l=this._color;if(this.overrideImage===void 0)if((t.attributes.entity_picture_local||t.attributes.entity_picture)&&!this.overrideIcon){let c=this._resolveImageUrl(t.attributes.entity_picture_local||t.attributes.entity_picture);s==="camera"&&(c=Cs(c,80,80)),a=`url(${c})`,this.icon=!1}else if(l==="state"){let c=Dl(t);if(c&&(o.color=c),t.attributes.rgb_color&&(o.color=`rgb(${t.attributes.rgb_color.join(",")})`),t.attributes.brightness){let u=t.attributes.brightness;if(typeof u!="number"){let m=`Type error: state-badge expected number, but type of ${t.entity_id}.attributes.brightness is ${typeof u} (${u})`;console.warn(m)}o.filter=ju(t)}if(t.attributes.hvac_action){let u=t.attributes.hvac_action;u in $l?o.color=Dl(t,$l[u]):delete o.color}}else l&&l!=="none"&&nn(t)&&(o.color=Ea(l));else this.overrideImage&&(a=`url(${this._resolveImageUrl(this.overrideImage)})`,this.icon=!1)}this._iconStyle=o,this.style.backgroundImage=a}_resolveImageUrl(e){if(!e)return"";let t=this._darkMode?fu(e):e;return this._connection?this._connection.hassUrl(t):hr(t)?"":t}getClass(){let e=new Map(["has-no-radius","has-media-image","has-image"].map(t=>[t,!1]));if(this.stateObj){let t=C(this.stateObj.entity_id);t==="update"?e.set("has-no-radius",!0):t==="media_player"?e.set("has-media-image",!0):this.style.backgroundImage!==""&&e.set("has-image",!0)}return e}static get styles(){return[Gu,fE`
        :host {
          position: relative;
          display: inline-flex;
          width: 40px;
          color: var(--state-icon-color);
          border-radius: var(--state-badge-border-radius, 50%);
          height: 40px;
          background-size: cover;
          box-sizing: border-box;
          --state-inactive-color: initial;
          align-items: center;
          justify-content: center;
        }
        :host(.has-image) {
          border-radius: var(
            --state-badge-with-image-border-radius,
            var(--ha-picture-border-radius)
          );
        }
        :host(.has-media-image) {
          border-radius: var(--state-badge-with-media-image-border-radius, 8%);
        }
        :host(.has-no-radius) {
          border-radius: var(--ha-border-radius-square);
        }
        :host(:focus) {
          outline: none;
        }
        :host(:not([icon]):focus) {
          border: 2px solid var(--divider-color);
        }
        :host([icon]:focus) {
          background: var(--divider-color);
        }
        ha-state-icon {
          transition:
            color 0.3s ease-in-out,
            filter 0.3s ease-in-out;
        }
        .missing {
          color: #fce588;
        }
      `]}};r([io({attribute:!1})],Qe.prototype,"stateObj",2),r([io({attribute:!1})],Qe.prototype,"overrideIcon",2),r([io({attribute:!1})],Qe.prototype,"overrideImage",2),r([io({attribute:!1})],Qe.prototype,"stateColor",2),r([io()],Qe.prototype,"color",2),r([io({type:Boolean,reflect:!0})],Qe.prototype,"icon",2),r([Ta(),g({context:Ie,subscribe:!0})],Qe.prototype,"_connection",2),r([Ta(),g({context:In,subscribe:!0})],Qe.prototype,"_brandsAccessToken",2),r([Ta(),g({context:Ti,subscribe:!0}),xe({transformer:e=>e?.themes?.darkMode})],Qe.prototype,"_darkMode",2),r([Ta()],Qe.prototype,"_iconStyle",2),Qe=r([bE("state-badge")],Qe)});import{mdiPlus as _E,mdiShape as vE}from"@mdi/js";import{html as qe,LitElement as xE,nothing as sn}from"lit";import{customElement as EE,property as G,query as wE,state as ro}from"lit/decorators.js";import Al from"memoize-one";var Ml,D,Rl=d(()=>{L();v();br();Vn();F();Ou();Qo();Ns();Pu();sr();pr();ee();em();Ml="___create-new-entity___",D=class extends xE{constructor(){super(...arguments);this.autofocus=!1;this.disabled=!1;this.required=!1;this.showEntityId=!1;this.ariaLabel=null;this.hideClearIcon=!1;this.addButton=!1;this._valueRenderer=e=>{let t=e||"",o=this._findExtraOption(t);if(o)return qe`
        ${this._renderExtraOptionStart(o)}
        <span slot="headline">${o.primary}</span>
        ${o.secondary?qe`<span slot="supporting-text">${o.secondary}</span>`:sn}
      `;let a=this._states[t];if(!a)return qe`
        <ha-svg-icon
          slot="start"
          .path=${vE}
          style="margin: 0 4px"
        ></ha-svg-icon>
        <span slot="headline">${t}</span>
      `;let{primary:s,secondary:l}=va({entities:this._registries.entities,devices:this._registries.devices,areas:this._registries.areas,floors:this._registries.floors,language:this._i18n.language,translationMetadata:this._i18n.translationMetadata},a);return qe`
      <state-badge .stateObj=${a} slot="start"></state-badge>
      <span slot="headline">${s}</span>
      <span slot="supporting-text">${l}</span>
    `};this._rowRenderer=(e,t)=>{let o=this._showEntityId;return qe`
      <ha-combo-box-item .borderTop=${t!==0}>
        ${e.icon_path?qe`
                <ha-svg-icon
                  slot="start"
                  style="margin: 0 4px"
                  .path=${e.icon_path}
                ></ha-svg-icon>
              `:qe`
                <state-badge
                  slot="start"
                  .stateObj=${e.stateObj}
                ></state-badge>
              `}
        <span slot="headline">${e.primary}</span>
        ${e.secondary?qe`<span slot="supporting-text">${e.secondary}</span>`:sn}
        ${e.stateObj&&o?qe`
                <span slot="supporting-text" class="code">
                  ${e.stateObj.entity_id}
                </span>
              `:sn}
        ${e.domain_name&&!o?qe`
                <div slot="trailing-supporting-text" class="domain">
                  ${e.domain_name}
                </div>
              `:sn}
      </ha-combo-box-item>
    `};this._getAdditionalItems=()=>this._getCreateItems(this._i18n.localize,this.createDomains);this._getCreateItems=Al((e,t)=>t?.length?(this._i18n.loadFragmentTranslation("config"),t.map(o=>{let a=e("ui.components.entity.entity-picker.create_helper",{domain:Pn(o)?e(`ui.panel.config.helpers.types.${o}`)||o:Hi(e,o)});return{id:Ml+o,primary:a,secondary:e("ui.components.entity.entity-picker.new_entity"),icon_path:_E}})):[]);this._getEntitiesMemoized=Al((e,t,o,a,s,l,c,u,m,f,h)=>Lu({states:e,entities:t.entities,devices:t.devices,areas:t.areas,floors:t.floors,localize:o.localize,language:o.language,translationMetadata:o.translationMetadata,includeDomains:a,excludeDomains:s,entityFilter:l,includeDeviceClasses:c,includeUnitOfMeasurement:u,includeEntities:m,excludeEntities:f,value:h}));this._sortByRelatedContext=Al((e,t,o,a,s)=>kl(Fu(e,t,o,a),s));this._getItems=()=>{let e=this._getEntitiesMemoized(this._states,this._registries,this._i18n,this.includeDomains,this.excludeDomains,this.entityFilter,this.includeDeviceClasses,this.includeUnitOfMeasurement,this.includeEntities,this.excludeEntities,this.value),t=this._hasRelatedContext?this._sortByRelatedContext(e,this._relatedIdSets,this._registries.entities,this._registries.devices,this._i18n.locale.language):e;return this.extraOptions?.length?[...this.extraOptions.map(a=>({...a,stateObj:a.entity_id?this._states[a.entity_id]:void 0})),...t]:t};this._searchFn=(e,t)=>{let o=this._hasRelatedContext?kl(t):t,a=o.findIndex(l=>l.stateObj?.entity_id===e);if(a===-1)return o;let[s]=o.splice(a,1);return o.unshift(s),o};this._notFoundLabel=e=>this._i18n.localize("ui.components.entity.entity-picker.no_match",{term:qe`<b>‘${e}’</b>`})}get _hasRelatedContext(){let e=this._relatedIdSets;return!!e&&(e.entities.size>0||e.devices.size>0||e.areas.size>0)}willUpdate(e){this._pendingEntityId&&e.has("_states")&&this._states[this._pendingEntityId]&&(this._setValue(this._pendingEntityId),this._pendingEntityId=void 0)}firstUpdated(e){super.firstUpdated(e),this._i18n.loadBackendTranslation("title")}_findExtraOption(e){return e?this.extraOptions?.find(t=>t.id===e):void 0}_renderExtraOptionStart(e){let t=e.entity_id?this._states[e.entity_id]:void 0;return t?qe`
        <state-badge slot="start" .stateObj=${t}></state-badge>
      `:e.icon_path?qe`
        <ha-svg-icon
          slot="start"
          .path=${e.icon_path}
          style="margin: 0 4px"
        ></ha-svg-icon>
      `:e.icon?qe`<ha-icon slot="start" .icon=${e.icon}></ha-icon>`:sn}get _showEntityId(){return this.showEntityId||this._config.userData?.showEntityIdPicker}_shouldHideClearIcon(){return!!this._findExtraOption(this.value)?.hide_clear}render(){let e=this.placeholder??this._i18n.localize("ui.components.entity.entity-picker.placeholder");return qe`
      <ha-generic-picker
        .disabled=${this.disabled}
        .autofocus=${this.autofocus}
        .allowCustomValue=${this.allowCustomEntity}
        .required=${this.required}
        .label=${this.label}
        .ariaLabel=${this.ariaLabel}
        .placeholder=${e}
        .helper=${this.helper}
        .value=${this.addButton?void 0:this.value}
        .searchLabel=${this.searchLabel}
        .notFoundLabel=${this._notFoundLabel}
        .rowRenderer=${this._rowRenderer}
        .getItems=${this._getItems}
        .getAdditionalItems=${this._getAdditionalItems}
        .hideClearIcon=${this.hideClearIcon||this._shouldHideClearIcon()}
        .searchFn=${this._searchFn}
        .valueRenderer=${this._valueRenderer}
        .searchKeys=${Ru}
        .noSort=${this._hasRelatedContext}
        use-top-label
        .addButtonLabel=${this.addButton?this.addButtonLabel??this._i18n.localize("ui.components.entity.entity-picker.add"):void 0}
        .unknownItemText=${this._i18n.localize("ui.components.entity.entity-picker.unknown")}
        @value-changed=${this._valueChanged}
      >
      </ha-generic-picker>
    `}async open(){await this.updateComplete,await this._picker?.open()}_valueChanged(e){e.stopPropagation();let t=e.detail.value;if(!t){this._setValue(void 0);return}if(t.startsWith(Ml)){let o=t.substring(Ml.length);zu(this,{domain:o,dialogClosedCallback:a=>{a.entityId&&(this._states[a.entityId]?this._setValue(a.entityId):this._pendingEntityId=a.entityId)}});return}!Oo(t)&&!this._findExtraOption(t)||this._setValue(t)}_setValue(e){this.value=e,p(this,"value-changed",{value:e}),p(this,"change")}};r([ro(),g({context:Ft,subscribe:!0})],D.prototype,"_states",2),r([ro(),g({context:Ci,subscribe:!0})],D.prototype,"_registries",2),r([ro(),g({context:I,subscribe:!0})],D.prototype,"_i18n",2),r([ro(),g({context:re,subscribe:!0})],D.prototype,"_config",2),r([G({type:Boolean})],D.prototype,"autofocus",2),r([G({type:Boolean})],D.prototype,"disabled",2),r([G({type:Boolean})],D.prototype,"required",2),r([G({type:Boolean,attribute:"allow-custom-entity"})],D.prototype,"allowCustomEntity",2),r([G({type:Boolean,attribute:"show-entity-id"})],D.prototype,"showEntityId",2),r([G()],D.prototype,"label",2),r([G({attribute:"aria-label"})],D.prototype,"ariaLabel",2),r([G()],D.prototype,"value",2),r([G()],D.prototype,"helper",2),r([G()],D.prototype,"placeholder",2),r([G({type:String,attribute:"search-label"})],D.prototype,"searchLabel",2),r([G({attribute:!1})],D.prototype,"createDomains",2),r([G({type:Array,attribute:"include-domains"})],D.prototype,"includeDomains",2),r([G({type:Array,attribute:"exclude-domains"})],D.prototype,"excludeDomains",2),r([G({type:Array,attribute:"include-device-classes"})],D.prototype,"includeDeviceClasses",2),r([G({type:Array,attribute:"include-unit-of-measurement"})],D.prototype,"includeUnitOfMeasurement",2),r([G({type:Array,attribute:"include-entities"})],D.prototype,"includeEntities",2),r([G({type:Array,attribute:"exclude-entities"})],D.prototype,"excludeEntities",2),r([G({attribute:!1})],D.prototype,"entityFilter",2),r([G({attribute:!1})],D.prototype,"extraOptions",2),r([G({attribute:"hide-clear-icon",type:Boolean})],D.prototype,"hideClearIcon",2),r([G({attribute:"add-button",type:Boolean})],D.prototype,"addButton",2),r([G({attribute:"add-button-label"})],D.prototype,"addButtonLabel",2),r([wE("ha-generic-picker")],D.prototype,"_picker",2),r([ro()],D.prototype,"_pendingEntityId",2),r([ro(),g({context:od,subscribe:!0})],D.prototype,"_relatedIdSets",2),D=r([EE("ha-entity-picker")],D)});import{mdiDragHorizontalVariant as SE}from"@mdi/js";import{css as CE,html as ka,LitElement as TE,nothing as tm}from"lit";import{customElement as kE,property as je}from"lit/decorators.js";import IE from"memoize-one";var oe,im=d(()=>{v();Vn();Jr();Rl();oe=class extends TE{constructor(){super(...arguments);this.disabled=!1;this.required=!1;this.reorder=!1;this._excludeEntities=IE((e,t)=>e===void 0?t:[...t||[],...e])}render(){let e=this._currentEntities;return ka`
      ${this.label?ka`<label>${this.label}</label>`:tm}
      <ha-sortable
        .disabled=${!this.reorder||this.disabled}
        handle-selector=".entity-handle"
        @item-moved=${this._entityMoved}
      >
        <div class="list">
          ${e.map(t=>ka`
              <div class="entity">
                <ha-entity-picker
                  .curValue=${t}
                  .includeDomains=${this.includeDomains}
                  .excludeDomains=${this.excludeDomains}
                  .includeEntities=${this.includeEntities}
                  .excludeEntities=${this.excludeEntities}
                  .includeDeviceClasses=${this.includeDeviceClasses}
                  .includeUnitOfMeasurement=${this.includeUnitOfMeasurement}
                  .entityFilter=${this.entityFilter}
                  .value=${t}
                  .disabled=${this.disabled}
                  .createDomains=${this.createDomains}
                  @value-changed=${this._entityChanged}
                ></ha-entity-picker>
                ${this.reorder?ka`
                        <ha-svg-icon
                          class="entity-handle"
                          .path=${SE}
                        ></ha-svg-icon>
                      `:tm}
              </div>
            `)}
        </div>
      </ha-sortable>
      <div>
        <ha-entity-picker
          .includeDomains=${this.includeDomains}
          .excludeDomains=${this.excludeDomains}
          .includeEntities=${this.includeEntities}
          .excludeEntities=${this._excludeEntities(this.value,this.excludeEntities)}
          .includeDeviceClasses=${this.includeDeviceClasses}
          .includeUnitOfMeasurement=${this.includeUnitOfMeasurement}
          .entityFilter=${this.entityFilter}
          .placeholder=${this.placeholder}
          .helper=${this.helper}
          .disabled=${this.disabled}
          .createDomains=${this.createDomains}
          .required=${this.required&&!e.length}
          @value-changed=${this._addEntity}
          .addButton=${e.length>0}
        ></ha-entity-picker>
      </div>
    `}_entityMoved(e){e.stopPropagation();let{oldIndex:t,newIndex:o}=e.detail,a=this._currentEntities,s=a[t],l=[...a];l.splice(t,1),l.splice(o,0,s),this._updateEntities(l)}get _currentEntities(){return this.value||[]}async _updateEntities(e){this.value=e,p(this,"value-changed",{value:e})}_entityChanged(e){e.stopPropagation();let t=e.currentTarget.curValue,o=e.detail.value;if(o===t||o!==void 0&&!Oo(o))return;let a=this._currentEntities;if(!o||a.includes(o)){this._updateEntities(a.filter(s=>s!==t));return}this._updateEntities(a.map(s=>s===t?o:s))}_addEntity(e){e.stopPropagation();let t=e.detail.value;if(!t||(e.currentTarget.value="",!t))return;let o=this._currentEntities;o.includes(t)||this._updateEntities([...o,t])}};oe.styles=CE`
    div {
      margin-top: 8px;
    }
    label {
      display: block;
      margin: 0 0 8px;
    }
    .entity {
      display: flex;
      flex-direction: row;
      align-items: center;
    }
    .entity ha-entity-picker {
      flex: 1;
      min-width: 0;
    }
    .entity-handle {
      padding: 8px;
      cursor: move; /* fallback if grab cursor is unsupported */
      cursor: grab;
    }
  `,r([je({type:Array})],oe.prototype,"value",2),r([je({type:Boolean})],oe.prototype,"disabled",2),r([je({type:Boolean})],oe.prototype,"required",2),r([je()],oe.prototype,"label",2),r([je()],oe.prototype,"placeholder",2),r([je()],oe.prototype,"helper",2),r([je({type:Array,attribute:"include-domains"})],oe.prototype,"includeDomains",2),r([je({type:Array,attribute:"exclude-domains"})],oe.prototype,"excludeDomains",2),r([je({type:Array,attribute:"include-device-classes"})],oe.prototype,"includeDeviceClasses",2),r([je({type:Array,attribute:"include-unit-of-measurement"})],oe.prototype,"includeUnitOfMeasurement",2),r([je({type:Array,attribute:"include-entities"})],oe.prototype,"includeEntities",2),r([je({type:Array,attribute:"exclude-entities"})],oe.prototype,"excludeEntities",2),r([je({attribute:!1})],oe.prototype,"entityFilter",2),r([je({attribute:!1})],oe.prototype,"createDomains",2),r([je({type:Boolean})],oe.prototype,"reorder",2),oe=r([kE("ha-entities-picker")],oe)});var om={};Ue(om,{HaEntitySelector:()=>ne});import{html as rm,LitElement as DE,nothing as $E}from"lit";import{customElement as AE,property as yr,state as Ia}from"lit/decorators.js";import Ll from"memoize-one";var ne,nm=d(()=>{ge();L();v();ua();F();Vr();Tu();Ur();im();Rl();ne=class extends DE{constructor(){super(...arguments);this.disabled=!1;this.required=!0;this._deviceIntegrationLookup=Ll((e,t,o)=>Fo(Object.values(e??{}),Object.values(t??{}),o));this._dataNeeds=Ll(e=>{let t=e.entity?.filter?x(e.entity.filter):[];return{entitySources:t.some(o=>o.integration),configEntries:t.some(o=>o.device?.integration)}});this._fetchedConfigEntries=!1;this._fetchedEntitySources=!1;this._filterEntities=Ll((e,t,o)=>a=>{if(!e.entity?.filter)return!0;let s=this._dataNeeds(e).configEntries?this._deviceIntegrationLookup(this._entities,this._devices,o):void 0;return x(e.entity.filter).some(l=>Un(l,a,t,this._entities??void 0,this._devices??void 0,s))})}willUpdate(e){e.get("selector")&&this.value!==void 0&&(this.selector.entity?.multiple&&!Array.isArray(this.value)?(this.value=[this.value],p(this,"value-changed",{value:this.value})):!this.selector.entity?.multiple&&Array.isArray(this.value)&&(this.value=this.value[0],p(this,"value-changed",{value:this.value})))}render(){let e=this._dataNeeds(this.selector);return e.entitySources&&!this._entitySources||e.configEntries&&!this._configEntries?$E:this.selector.entity?.multiple?rm`
      <ha-entities-picker
        .value=${this.value}
        .label=${this.label}
        .placeholder=${this.placeholder}
        .helper=${this.helper}
        .includeEntities=${this.selector.entity.include_entities}
        .excludeEntities=${this.selector.entity.exclude_entities}
        .reorder=${this.selector.entity.reorder??!1}
        .entityFilter=${this._filterEntities(this.selector,this._entitySources,this._configEntries)}
        .createDomains=${this._createDomains}
        .disabled=${this.disabled}
        .required=${this.required}
      ></ha-entities-picker>
    `:rm`<ha-entity-picker
        .value=${typeof this.value=="string"?this.value:""}
        .label=${this.label}
        .placeholder=${this.placeholder}
        .helper=${this.helper}
        .includeEntities=${this.selector.entity?.include_entities}
        .excludeEntities=${this.selector.entity?.exclude_entities}
        .extraOptions=${this.selector.entity?.extra_options}
        .entityFilter=${this._filterEntities(this.selector,this._entitySources,this._configEntries)}
        .createDomains=${this._createDomains}
        .disabled=${this.disabled}
        .required=${this.required}
      ></ha-entity-picker>`}updated(e){super.updated(e);let t=e.get("_connection");t&&this._connection&&(t.connection!==this._connection.connection||!t.connected&&this._connection.connected)&&(this._fetchedEntitySources=!1,this._fetchedConfigEntries=!1);let o=this._dataNeeds(this.selector);o.entitySources&&!this._fetchedEntitySources&&(this._fetchedEntitySources=!0,Cu(this._api.callWS,this._states??{}).then(a=>{this._entitySources=a}).catch(()=>{this._entitySources??={}})),o.configEntries&&!this._fetchedConfigEntries&&(this._fetchedConfigEntries=!0,Zr(this._api).then(a=>{this._configEntries=a}).catch(()=>{this._configEntries??=[]})),e.has("selector")&&(this._createDomains=Wd(this.selector))}};r([yr({attribute:!1})],ne.prototype,"selector",2),r([Ia()],ne.prototype,"_entitySources",2),r([Ia()],ne.prototype,"_configEntries",2),r([yr()],ne.prototype,"value",2),r([yr()],ne.prototype,"label",2),r([yr()],ne.prototype,"helper",2),r([yr()],ne.prototype,"placeholder",2),r([yr({type:Boolean})],ne.prototype,"disabled",2),r([yr({type:Boolean})],ne.prototype,"required",2),r([Ia()],ne.prototype,"_createDomains",2),r([g({context:fe,subscribe:!0})],ne.prototype,"_api",2),r([Ia(),g({context:Ie,subscribe:!0})],ne.prototype,"_connection",2),r([g({context:Ft,subscribe:!0})],ne.prototype,"_states",2),r([g({context:To,subscribe:!0})],ne.prototype,"_entities",2),r([g({context:rd,subscribe:!0})],ne.prototype,"_devices",2),ne=r([AE("ha-selector-entity")],ne)});import am from"@home-assistant/webawesome/dist/components/slider/slider.js";import{css as ME}from"lit";import{customElement as RE,property as sm}from"lit/decorators.js";var oo,lm=d(()=>{Ui();oo=class extends am{constructor(){super(...arguments);this.size="s";this.withTooltip=!0}connectedCallback(){super.connectedCallback(),this.dir=te.document.dir}static get styles(){return[am.styles,ME`
        :host {
          --track-size: var(--ha-slider-track-size, 4px);
          --marker-height: calc(var(--ha-slider-track-size, 4px) / 2);
          --marker-width: calc(var(--ha-slider-track-size, 4px) / 2);
          --wa-color-surface-default: var(--card-background-color);
          --wa-color-neutral-fill-normal: var(
            --ha-slider-track-color,
            var(--disabled-color)
          );
          --wa-tooltip-background-color: var(
            --ha-tooltip-background-color,
            var(--secondary-background-color)
          );
          --wa-tooltip-content-color: var(
            --ha-tooltip-text-color,
            var(--primary-text-color)
          );
          --wa-tooltip-font-family: var(
            --ha-tooltip-font-family,
            var(--ha-font-family-body)
          );
          --wa-tooltip-font-size: var(
            --ha-tooltip-font-size,
            var(--ha-font-size-s)
          );
          --wa-tooltip-font-weight: var(
            --ha-tooltip-font-weight,
            var(--ha-font-weight-normal)
          );
          --wa-tooltip-line-height: var(
            --ha-tooltip-line-height,
            var(--ha-line-height-condensed)
          );
          --wa-tooltip-padding: var(--ha-tooltip-padding, var(--ha-space-2));
          --wa-tooltip-border-radius: var(
            --ha-tooltip-border-radius,
            var(--ha-border-radius-sm)
          );
          --wa-tooltip-arrow-size: var(--ha-tooltip-arrow-size, 0px);
          --wa-tooltip-border-width: 0px;
          --wa-z-index-tooltip: 1000;
          min-width: 100px;
          min-inline-size: 100px;
          width: 200px;
        }

        /* Expand slider touch target to 32px */
        #slider {
          padding-block: 14px;
          margin-block: -14px;
        }

        #thumb {
          border: none;
          background-color: var(--ha-slider-thumb-color, var(--primary-color));
          overflow: hidden;
        }

        #thumb:after {
          content: "";
          border-radius: 50%;
          position: absolute;
          width: calc(var(--thumb-width) * 2 + 8px);
          height: calc(var(--thumb-height) * 2 + 8px);
          left: calc(-50% - 4px);
          top: calc(-50% - 4px);
          cursor: pointer;
        }

        #slider:focus-visible:not(.disabled) #thumb,
        #slider:focus-visible:not(.disabled) #thumb-min,
        #slider:focus-visible:not(.disabled) #thumb-max {
          outline: var(--wa-focus-ring);
        }

        #track:after {
          content: "";
          position: absolute;
          top: calc(-50% - 4px);
          left: 0;
          width: 100%;
          height: calc(var(--track-size) * 2 + 8px);
          cursor: pointer;
        }

        #indicator {
          background-color: var(
            --ha-slider-indicator-color,
            var(--primary-color)
          );
        }

        :host([size="m"]) {
          --thumb-width: 20px;
          --thumb-height: 20px;
        }

        :host([size="s"]) {
          --thumb-width: 16px;
          --thumb-height: 16px;
        }
      `]}};r([sm({reflect:!0})],oo.prototype,"size",2),r([sm({type:Boolean,attribute:"with-tooltip"})],oo.prototype,"withTooltip",2),oo=r([RE("ha-slider")],oo)});var cm={};Ue(cm,{HaNumberSelector:()=>Ke});import{css as LE,html as ln,LitElement as FE,nothing as Da}from"lit";import{customElement as OE,property as Bi,query as zE}from"lit/decorators.js";var Ke,dm=d(()=>{v();Ws();Fi();lm();Ho();Ke=class extends FE{constructor(){super(...arguments);this.required=!0;this.disabled=!1;this._valueStr=""}reportValidity(){return this._input?.reportValidity()??!0}willUpdate(e){e.has("value")&&(this._valueStr===""||this.value!==Number(this._valueStr))&&(this._valueStr=this.value==null||isNaN(this.value)?"":this.value.toString())}render(){let e=this.selector.number?.mode==="box"||this.selector.number?.min===void 0||this.selector.number?.max===void 0,t;if(!e&&(t=this.selector.number.step??1,t==="any")){t=1;let l=(this.selector.number.max-this.selector.number.min)/100;for(;t>l;)t/=10}let o=Bn&&(this.selector.number?.min===void 0||this.selector.number.min<0),a=this.selector.number?.translation_key,s=this.selector.number?.unit_of_measurement;return e&&s&&this.localizeValue&&a&&(s=this.localizeValue(`${a}.unit_of_measurement.${s}`)||s),ln`
      ${this.label&&!e?ln`${this.label}${this.required?"*":""}`:Da}
      <div class="input">
        ${e?Da:ln`
                <ha-slider
                  labeled
                  .min=${this.selector.number.min}
                  .max=${this.selector.number.max}
                  .value=${this.value??this.placeholder}
                  .step=${t}
                  .disabled=${this.disabled}
                  .required=${this.required}
                  @change=${this._handleSliderChange}
                  .withMarkers=${this.selector.number?.slider_ticks||!1}
                >
                </ha-slider>
              `}
        <ha-input
          .inputmode=${o?void 0:this.selector.number?.step==="any"||(this.selector.number?.step??1)%1!==0?"decimal":"numeric"}
          .label=${e?this.label:void 0}
          .placeholder=${this.placeholder!==void 0?this.placeholder.toString():""}
          class=${e?"single":""}
          .min=${this.selector.number?.min}
          .max=${this.selector.number?.max}
          .value=${this._valueStr??""}
          .step=${this.selector.number?.step??1}
          .hint=${e?this.helper:void 0}
          .disabled=${this.disabled}
          .required=${this.required}
          .validationMessage=${this.selector.number?.validation_message}
          type="number"
          auto-validate
          .withoutSpinButtons=${!e}
          @input=${this._handleInputChange}
        >
          ${s?ln`<span slot="end">${s}</span>`:Da}
        </ha-input>
      </div>
      ${!e&&this.helper?ln`<ha-input-helper-text>${this.helper}</ha-input-helper-text>`:Da}
    `}_handleInputChange(e){e.stopPropagation(),this._valueStr=e.target.value;let t=e.target.value===""||isNaN(e.target.value)?void 0:Number(e.target.value);this.value!==t&&p(this,"value-changed",{value:t})}_handleSliderChange(e){e.stopPropagation();let t=Number(e.target.value);this.value!==t&&p(this,"value-changed",{value:t})}};Ke.styles=LE`
    .input {
      display: flex;
      justify-content: space-between;
      align-items: center;
      direction: var(--direction);
    }
    ha-slider {
      flex: 1;
      margin-right: 16px;
      margin-inline-end: 16px;
      margin-inline-start: 0;
    }
    ha-input::part(wa-input) {
      width: 40px;
    }
    ha-input.single {
      flex: 1;
    }
  `,r([Bi({attribute:!1})],Ke.prototype,"selector",2),r([Bi({type:Number})],Ke.prototype,"value",2),r([Bi({type:Number})],Ke.prototype,"placeholder",2),r([Bi()],Ke.prototype,"label",2),r([Bi()],Ke.prototype,"helper",2),r([Bi({attribute:!1})],Ke.prototype,"localizeValue",2),r([Bi({type:Boolean})],Ke.prototype,"required",2),r([Bi({type:Boolean})],Ke.prototype,"disabled",2),r([zE("ha-input",!0)],Ke.prototype,"_input",2),Ke=r([OE("ha-selector-number")],Ke)});var pm,um=d(()=>{pm=i=>{if(i!==void 0){if(typeof i!="object"){if(typeof i=="string"||isNaN(i)){let n=i.toString().trim(),e=n[0]==="-",t=n.split(":").map(s=>e&&s?-Math.abs(Number(s)):Number(s));if(t.length===1)return{seconds:t[0]};if(t.length>3)return;let o=t[2]||0,a=Math.trunc(o);return{hours:t[0]||0,minutes:t[1]||0,seconds:a,milliseconds:Math.trunc(Number((o-a).toFixed(4))*1e3)}}return{seconds:i}}return i}}});var mm=d(()=>{});import no from"memoize-one";var Fl,hm,PE,NE,ao,VE,fm,DV,$V,AV,MV,RV,Ol=d(()=>{mm();Fl=[["days","day"],["hours","hour"],["minutes","minute"],["seconds","second"],["milliseconds","millisecond"]],hm=i=>{let n=Fl.map(([t])=>Number(i[t]??0)),e=n.some(t=>t<0);if(!n.every(t=>Number.isInteger(t))||e&&n.some(t=>t>0))throw new RangeError("Invalid duration");return e},PE=(i,n)=>{let e=n.style==="narrow"?"narrow":"long",t=new Intl.ListFormat(i,{type:"unit",style:e}),o=Fl.map(([,a])=>new Intl.NumberFormat(i,{style:"unit",unit:a,unitDisplay:e}));return a=>{let s=hm(a),l=[];return Fl.forEach(([c],u)=>{let m=Math.abs(a[c]??0);(m||n[`${c}Display`]==="always")&&l.push(o[u].format(s&&!l.length?-m:m))}),t.format(l)}},NE=(i,n)=>{let e=new Intl.ListFormat(i,{type:"unit",style:"short"}),t=new Intl.NumberFormat(i,{style:"unit",unit:"day",unitDisplay:"short"}),o=new Intl.NumberFormat(i,{useGrouping:!1}),a=new Intl.NumberFormat(i,{minimumIntegerDigits:2,maximumFractionDigits:3,useGrouping:!1});return s=>{let l=hm(s)?"-":"",c=Math.abs(s.days??0),u=Math.abs(s.hours??0),m=Math.abs(s.minutes??0),f=Math.abs(s.seconds??0)+Math.abs(s.milliseconds??0)/1e3,h=`${a.format(m)}:${a.format(f)}`;return(u||n.hoursDisplay!=="auto")&&(h=`${o.format(u)}:${h}`),c?e.format([l+t.format(c),h]):l+h}},ao=(i,n)=>{if("DurationFormat"in Intl){let e=new Intl.DurationFormat(i,n);return t=>e.format(t)}return n.style==="digital"?NE(i,n):PE(i,n)},VE=no(i=>ao(i.language,{style:"long"})),fm=(i,n)=>VE(i)(n),DV=no(i=>ao(i.language,{style:"narrow"})),$V=no(i=>ao(i.language,{style:"digital",hoursDisplay:"auto"})),AV=no(i=>ao(i.language,{style:"narrow",daysDisplay:"always"})),MV=no(i=>ao(i.language,{style:"narrow",hoursDisplay:"always"})),RV=no(i=>ao(i.language,{style:"narrow",minutesDisplay:"always"}))});var gm,bm=d(()=>{gm=i=>(i.days||0)*86400+(i.hours||0)*3600+(i.minutes||0)*60+(i.seconds||0)+(i.milliseconds||0)/1e3});var ym,_m=d(()=>{bm();ym=(i,{enableDay:n,enableSecond:e,enableMillisecond:t})=>{let o=Math.round(gm(i)*1e3),a=Math.abs(o),s={};return n&&(s.days=Math.floor(a/864e5),a%=864e5),s.hours=Math.floor(a/36e5),a%=36e5,s.minutes=Math.floor(a/6e4),a%=6e4,t?(s.seconds=Math.floor(a/1e3),s.milliseconds=a%1e3):s.seconds=a/1e3,!e&&!s.seconds&&delete s.seconds,{negative:o<0,duration:s}}});var $a,zl=d(()=>{$a=i=>{switch(i.language){case"cs":case"de":case"fi":case"fr":case"sk":case"sv":return"\xA0";default:return""}}});var Aa,Ma=d(()=>{zl();Aa=(i,n)=>i==="\xB0"?"":n&&i==="%"?$a(n):"\xA0"});var Pl,vm=d(()=>{ge();wa();um();Ol();_m();Zo();br();Ma();Ur();Pl=(i,n,e)=>{if(n==null)return"";if(!e)return x(n).join(", ");if("text"in e){let{prefix:t,suffix:o,type:a}=e.text||{},s=x(n);return a==="password"?s.map(()=>"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022").join(", "):s.map(l=>`${t||""}${l}${o||""}`).join(", ")}if("number"in e){let{unit_of_measurement:t}=e.number||{};return x(n).map(a=>{let s=Number(a);return isNaN(s)?a:t?`${s}${Aa(t,i.locale)}${t}`:s.toString()}).join(", ")}if("floor"in e)return x(n).map(o=>{let a=i.floors[o];return a&&a.name||o}).join(", ");if("area"in e)return x(n).map(o=>{let a=i.areas[o];return a?gi(a):o}).join(", ");if("entity"in e)return x(n).map(o=>{let a=i.states[o];return a&&i.formatEntityName(a,eo)||o}).join(", ");if("device"in e)return x(n).map(o=>{let a=i.devices[o];return a&&a.name||o}).join(", ");if("media"in e)return x(n).map(o=>o.metadata?.title||o.media_content_id).join(", ");if("object"in e){let{fields:t}=e.object??{};return x(n).map(a=>a==null||typeof a!="object"?String(a):t?Object.entries(t).filter(([s])=>s in a&&a[s]!=null).map(([s,l])=>Pl(i,a[s],l.selector)).join(" = "):JSON.stringify(a)).join(", ")}if("ui_color"in e){let t=String(n),o=e.ui_color?.extra_options?.find(a=>a.value===t);return o?o.label:t==="none"||t==="state"?i.localize(`ui.components.color-picker.${t}`):rn.has(t)?i.localize(`ui.components.color-picker.colors.${t}`):t}if("duration"in e){let t=pm(n);if(!t)return"";let{negative:o,duration:a}=ym(t,Vd(e.duration)),s=fm(i.locale,a),l=Nd(e.duration);if(!s||l==="positive")return s;let c=o?"negative":"positive";return i.localize(`ui.components.selectors.duration.summary.${l}_${c}`,{duration:s})}return x(n).map(t=>t!=null&&typeof t=="object"?JSON.stringify(t):String(t)).join(", ")}});var Nl,xm=d(()=>{v();Nl=(i,n)=>new Promise(e=>{let t=n.cancel,o=n.submit;p(i,"show-dialog",{dialogTag:"dialog-form",dialogImport:()=>Promise.resolve().then(()=>_(y(),1)),dialogParams:{...n,cancel:()=>{e(null),t&&t()},submit:a=>{e(a),o&&o(a)}}})})});var Em=d(()=>{});var wm,Sm=d(()=>{Em();wm=2700});var Cm,Vl,Tm,km=d(()=>{Sm();Cm={action:()=>[],addon:()=>"",automation_behavior:void 0,app:void 0,area:i=>i.area?.multiple?[]:"",areas_display:void 0,attribute:()=>"",assist_pipeline:void 0,boolean:()=>!1,choose:i=>{let n=Object.keys(i.choose.choices)[0];if(!n)return{};let e=Vl(i.choose.choices[n].selector);return e===void 0?{active_choice:n}:{active_choice:n,[n]:e}},color_rgb:()=>[0,0,0],condition:()=>[],config_entry:void 0,conversation_agent:void 0,constant:i=>i.constant?.value,country:i=>i.country?.countries?.[0],date:()=>new Date().toISOString().slice(0,10),datetime:()=>`${new Date().toISOString().slice(0,10)} 00:00:00`,device:i=>i.device?.multiple?[]:"",device_class:i=>i.device_class?.multiple?[]:void 0,duration:()=>({hours:0,minutes:0,seconds:0}),entity:i=>i.entity?.multiple?[]:"",entity_name:void 0,statistic:void 0,file:()=>"",floor:void 0,label:i=>i.label?.multiple?[]:"",language:i=>i.language?.languages?.[0],navigation:void 0,number:i=>i.number?.min??0,numeric_threshold:i=>{let e=(i.numeric_threshold?.mode??"crossed")==="changed"?"any":"above";return e==="any"?{type:e}:{type:e,value:{number:i.numeric_threshold?.number?.min??0,active_choice:"number"}}},object:i=>i.object?.multiple?[]:"",period:void 0,qr_code:void 0,select:i=>{let n=i.select;if(!n?.options.length)return;let e=n.options[0],t=typeof e=="string"?e:e.value;return n.multiple?[t]:t},selector:void 0,serial_port:()=>"",state:i=>i.state?.multiple?[]:"",state_class:i=>i.state_class?.multiple?[]:void 0,backup_location:void 0,stt:void 0,target:()=>({}),template:()=>"",text:i=>i.text?.multiple?[]:"",time:()=>"00:00:00",icon:()=>"",media:i=>i.media?.multiple?[]:{},theme:()=>"",timezone:void 0,button_toggle:void 0,trigger:()=>[],tts:void 0,tts_voice:void 0,location:void 0,color_temp:i=>i.color_temp?.unit==="kelvin"?i.color_temp.min??wm:i.color_temp?.min??i.color_temp?.min_mireds??153,ui_action:void 0,ui_clock_date_format:void 0,ui_color:void 0,ui_state_content:void 0,ui_time_format:void 0,unit_of_measurement:void 0},Vl=i=>{let n=Object.keys(i)[0];return Cm[n]?.(i)},Tm=i=>{let n=Object.keys(i)[0],e=Cm[n];if(!e)throw new Error(`Selector ${n} not supported in initial form data`);return e(i)}});var Im,Ul,Dm=d(()=>{km();Im=(i,n)=>{if("selector"in i&&"choose"in i.selector){let e=Object.keys(i.selector.choose.choices)[0];if(e)return{active_choice:e,[e]:n}}return n},Ul=(i,n)=>{let e={};return i.forEach(t=>{if(t.description?.suggested_value!==void 0&&t.description?.suggested_value!==null)e[t.name]=Im(t,t.description.suggested_value);else if("default"in t)e[t.name]=Im(t,t.default);else if(t.type==="expandable"){let o=Ul(t.schema,n);(t.required||Object.keys(o).length)&&(e[t.name]=o)}else if(t.required){if(t.type==="boolean")e[t.name]=!1;else if(t.type==="string")e[t.name]="";else if(t.type==="integer")e[t.name]="valueMin"in t?t.valueMin:0;else if(t.type==="constant")e[t.name]=t.value;else if(t.type==="float")e[t.name]=0;else if(t.type==="select"){if(t.options.length){let o=t.options[0];e[t.name]=Array.isArray(o)?o[0]:o}}else if(t.type==="positive_time_period_dict")e[t.name]={hours:0,minutes:0,seconds:0};else if("selector"in t){let o=n?.skipUnsupportedSelectors?Vl(t.selector):Tm(t.selector);o!==void 0&&(e[t.name]=o)}}}),e}});var UE,$m,Am=d(()=>{UE=new Map(Object.entries({"duplicated mapping key":"duplicated_mapping_key","bad indentation of a mapping entry":"bad_mapping_indentation","bad indentation of a sequence entry":"bad_sequence_indentation","deficient indentation":"deficient_indentation","tab characters must not be used in indentation":"tab_indentation","can not read a block mapping entry; a multiline key may not be an implicit key":"multiline_implicit_key","a whitespace character is expected after the key-value separator within a block mapping":"missing_key_value_space","expected ':' after a mapping key":"missing_colon","missed comma between flow collection entries":"missing_comma","unexpected end of the stream within a flow collection":"unterminated_flow_collection","unexpected end of the stream within a single quoted scalar":"unterminated_single_quote","unexpected end of the stream within a double quoted scalar":"unterminated_double_quote","end of the stream or a document separator is expected":"unexpected_content"})),$m=(i,n)=>{let e=n?UE.get(n):void 0;return e?i(`ui.components.yaml-editor.reasons.${e}`):n}});var Wi,cn=d(()=>{Wi=(i=document)=>i.activeElement?.shadowRoot?.activeElement?Wi(i.activeElement.shadowRoot):i.activeElement});var Mm,Rm=d(()=>{cn();Mm=async(i,n)=>{if(navigator.clipboard)try{await navigator.clipboard.writeText(i);return}catch{}let e=n||Wi()?.getRootNode()||document.body,t=e.nodeType===Node.DOCUMENT_NODE?document.body:e,o=document.createElement("textarea");o.value=i,o.setAttribute("readonly",""),o.style.position="fixed",o.style.top="0",o.style.left="0",o.style.opacity="0",t.appendChild(o),o.select(),document.execCommand("copy"),t.removeChild(o)}});import{dump as HE,load as BE,YAML11_SCHEMA as WE}from"js-yaml";import{css as qE,html as Ra,LitElement as jE,nothing as La}from"lit";import{customElement as KE,property as kt,query as GE,state as Lm}from"lit/decorators.js";var YE,me,Hl=d(()=>{L();v();Am();Rm();Jt();Or();ct();F();YE=i=>{if(typeof i!="object"||i===null)return!1;for(let n in i)if(Object.prototype.hasOwnProperty.call(i,n))return!1;return!0},me=class extends jE{constructor(){super(...arguments);this.yamlSchema=WE;this.isValid=!0;this.autoUpdate=!1;this.readOnly=!1;this.disableFullscreen=!1;this.inDialog=!1;this.required=!1;this.copyClipboard=!1;this.hasExtraActions=!1;this._yaml="";this._focusPending=!1}setValue(e){try{this._yaml=YE(e)?"":HE(e,{schema:this.yamlSchema,noRefs:!0})}catch(t){console.error(t,e),alert(`There was an error converting to YAML: ${t}`)}}firstUpdated(){this.defaultValue!==void 0&&this.setValue(this.defaultValue)}willUpdate(e){super.willUpdate(e),this.autoUpdate&&e.has("value")&&this.setValue(this.value)}focus(){if(this.isConnected){if(this._codeEditor){this._codeEditor.focus();return}this._focusPending=!0}}updated(e){super.updated(e),this._focusPending&&this._codeEditor&&(this._focusPending=!1,this._codeEditor.focus())}disableCodeEditorFullscreen(){this.disableFullscreen=!0,this._codeEditor&&(this._codeEditor.disableFullscreen=!0)}render(){return this._yaml===void 0?La:Ra`
      ${this.label?Ra`<p>${this.label}${this.required?" *":""}</p>`:La}
      <ha-code-editor
        .value=${this._yaml}
        .readOnly=${this.readOnly}
        .disableFullscreen=${this.disableFullscreen}
        .inDialog=${this.inDialog}
        mode="yaml"
        lint
        autocomplete-entities
        autocomplete-icons
        .error=${this.isValid===!1}
        @value-changed=${this._onChange}
        @editor-save=${this._onEditorSave}
        dir="ltr"
      ></ha-code-editor>
      ${this.copyClipboard||this.hasExtraActions?Ra`
              <div class="card-actions">
                ${this.copyClipboard?Ra`
                        <ha-button appearance="plain" @click=${this._copyYaml}>
                          ${this._i18n.localize("ui.components.yaml-editor.copy_to_clipboard")}
                        </ha-button>
                      `:La}
                <slot name="extra-actions"></slot>
              </div>
            `:La}
    `}_onChange(e){e.stopPropagation(),this._yaml=e.detail.value;let t,o=!0,a,s=null;if(this._yaml)try{t=BE(this._yaml,{schema:this.yamlSchema})}catch(l){o=!1;let c=$m(this._i18n.localize,l.reason);s={mark:l.mark,reason:c},a=`${this._i18n.localize("ui.components.yaml-editor.error",{reason:c})}${l.mark?` (${this._i18n.localize("ui.components.yaml-editor.error_location",{line:l.mark.line+1,column:l.mark.column+1})})`:""}`}else t={};this._codeEditor?.setYamlError(s),this.value=t,this.isValid=o,p(this,"value-changed",{value:t,isValid:o,errorMsg:a})}get yaml(){return this._yaml}get codemirror(){return this._codeEditor?.codemirror}get hasComments(){return this._codeEditor?.hasComments??!1}_onEditorSave(e){p(this,"editor-save"),e.stopPropagation()}async _copyYaml(){this.yaml&&(await Mm(this.yaml),zt(this,{message:this._i18n.localize("ui.common.copied_clipboard")}))}static get styles(){return[Wr,qE`
        .card-actions {
          border-radius: var(
            --actions-border-radius,
            var(--ha-border-radius-square) var(--ha-border-radius-square)
              var(--ha-card-border-radius, var(--ha-border-radius-lg))
              var(--ha-card-border-radius, var(--ha-border-radius-lg))
          );
          border: 1px solid var(--divider-color);
          padding: 5px 16px;
        }
        ha-code-editor {
          flex-grow: 1;
          min-height: 0;
        }
      `]}};r([kt()],me.prototype,"value",2),r([kt({attribute:!1})],me.prototype,"yamlSchema",2),r([kt({attribute:!1})],me.prototype,"defaultValue",2),r([kt({attribute:"is-valid",type:Boolean})],me.prototype,"isValid",2),r([kt()],me.prototype,"label",2),r([kt({attribute:"auto-update",type:Boolean})],me.prototype,"autoUpdate",2),r([kt({attribute:"read-only",type:Boolean})],me.prototype,"readOnly",2),r([kt({type:Boolean,attribute:"disable-fullscreen"})],me.prototype,"disableFullscreen",2),r([kt({type:Boolean,attribute:"in-dialog"})],me.prototype,"inDialog",2),r([kt({type:Boolean})],me.prototype,"required",2),r([kt({attribute:"copy-clipboard",type:Boolean})],me.prototype,"copyClipboard",2),r([kt({attribute:"has-extra-actions",type:Boolean})],me.prototype,"hasExtraActions",2),r([Lm()],me.prototype,"_yaml",2),r([Lm(),g({context:I,subscribe:!0})],me.prototype,"_i18n",2),r([GE("ha-code-editor")],me.prototype,"_codeEditor",2),me=r([KE("ha-yaml-editor")],me)});var Ut,Fa=d(()=>{Ut=(i,n,e)=>{if(i===n)return!0;if(i&&n&&typeof i=="object"&&typeof n=="object"){if(i.constructor!==n.constructor)return!1;let t,o;if(Array.isArray(i)){if(o=i.length,o!==n.length)return!1;for(t=o;t--!==0;)if(!Ut(i[t],n[t],e))return!1;return!0}if(i instanceof Map&&n instanceof Map){if(i.size!==n.size)return!1;for(t of i.entries())if(!n.has(t[0]))return!1;for(t of i.entries())if(!Ut(t[1],n.get(t[0]),e))return!1;return!0}if(i instanceof Set&&n instanceof Set){if(i.size!==n.size)return!1;for(t of i.entries())if(!n.has(t[0]))return!1;return!0}if(ArrayBuffer.isView(i)&&ArrayBuffer.isView(n)){if(o=i.length,o!==n.length)return!1;for(t=o;t--!==0;)if(i[t]!==n[t])return!1;return!0}if(i.constructor===RegExp)return i.source===n.source&&i.flags===n.flags;if(i.valueOf!==Object.prototype.valueOf)return i.valueOf()===n.valueOf();if(i.toString!==Object.prototype.toString)return i.toString()===n.toString();let a=Object.keys(i),s=Object.keys(n);if(o=a.length,o!==s.length)return!1;if(e?.compareKeyOrder){for(t=o;t--!==0;)if(a[t]!==s[t])return!1}for(t=o;t--!==0;)if(!Object.prototype.hasOwnProperty.call(n,a[t]))return!1;for(t=o;t--!==0;){let l=a[t];if(!Ut(i[l],n[l],e))return!1}if(e?.compareSymbols){let l=Object.getOwnPropertySymbols(i),c=Object.getOwnPropertySymbols(n);if(l.length!==c.length)return!1;for(let u of l)if(!Object.prototype.hasOwnProperty.call(n,u)||!Ut(i[u],n[u],e))return!1}return!0}return i!==i&&n!==n}});var Om={};Ue(Om,{HaObjectSelector:()=>_e});import{mdiClose as ZE,mdiDelete as XE,mdiDragHorizontalVariant as QE,mdiPencil as JE}from"@mdi/js";import ew from"deep-clone-simple";import{css as tw,html as Ht,LitElement as iw,nothing as Oa}from"lit";import{customElement as rw,property as qi,query as ow,state as za}from"lit/decorators.js";import Fm from"memoize-one";var _e,zm=d(()=>{ge();L();Di();v();F();vm();xm();Dm();Fi();Jr();Hl();Wo();ra();Fa();_e=class extends iw{constructor(){super(...arguments);this.disabled=!1;this.required=!0;this._valueChangedFromChild=!1;this._computeLabel=e=>{let t=this.selector.object?.translation_key;if(this.localizeValue&&t){let o=this.localizeValue(`${t}.fields.${e.name}.name`)||this.localizeValue(`${t}.fields.${e.name}`);if(o)return o}return this.selector.object?.fields?.[e.name]?.label||e.name};this._computeHelper=e=>{let t=this.selector.object?.translation_key;if(this.localizeValue&&t){let o=this.localizeValue(`${t}.fields.${e.name}.description`);if(o)return o}return this.selector.object?.fields?.[e.name]?.description||""};this._formatOptions=Fm((e,t,o,a)=>({locale:e.locale,localize:e.localize,states:o,devices:t.devices,areas:t.areas,floors:t.floors,formatEntityName:a}));this._schema=Fm(e=>!e.object||!e.object.fields?[]:Object.entries(e.object.fields).map(([t,o])=>({name:t,selector:o.selector,required:o.required??!1,..."default"in o?{default:o.default}:{}})))}_formatField(e,t){let o=this.selector.object.fields,a=Pl(this._formatOptions(this._i18n,this._registries,this._states,this._formatEntityName),e[t],o[t]?.selector),s=this.selector.object.translation_key;return!a||!this.localizeValue||!s?a:this.localizeValue(`${s}.fields.${t}.overview_label`,{value:a})||a}_renderItem(e,t){let o=this.selector.object.fields,a=this.selector.object.label_field,l=a&&a in o?this._formatField(e,a):Object.keys(o).map(h=>this._formatField(e,h)).filter(Boolean).join(" \xB7 "),c="",u=this.selector.object.description_field;u&&u in o&&o[u]?.selector&&(c=this._formatField(e,u));let m=this._reorderable,f=this.selector.object.multiple||!1;return Ht`
      <ha-list-item-base class="item">
        ${m?Ht`
                <ha-svg-icon
                  class="handle"
                  .path=${QE}
                  slot="start"
                ></ha-svg-icon>
              `:Oa}
        <div slot="headline" class="label">${l}</div>
        ${c?Ht`<div slot="supporting-text" class="description">
                ${c}
              </div>`:Oa}
        <ha-icon-button
          slot="end"
          .item=${e}
          .index=${t}
          .label=${this._i18n.localize("ui.common.edit")}
          .path=${JE}
          @click=${this._editItem}
        ></ha-icon-button>
        <ha-icon-button
          slot="end"
          .index=${t}
          .label=${this._i18n.localize("ui.common.delete")}
          .path=${f?XE:ZE}
          @click=${this._deleteItem}
        ></ha-icon-button>
      </ha-list-item-base>
    `}render(){if(this.selector.object?.fields){if(this.selector.object.multiple){let e=x(this.value??[]);return Ht`
          ${this.label?Ht`<label>${this.label}</label>`:Oa}
          <div class="items-container">
            <ha-sortable
              .disabled=${!this._reorderable}
              handle-selector=".handle"
              draggable-selector=".item"
              @item-moved=${this._itemMoved}
            >
              <ha-list-base>
                ${e.map((t,o)=>this._renderItem(t,o))}
              </ha-list-base>
            </ha-sortable>
            <ha-button appearance="filled" @click=${this._addItem}>
              ${this._i18n.localize("ui.common.add")}
            </ha-button>
          </div>
        `}return Ht`
        ${this.label?Ht`<label>${this.label}</label>`:Oa}
        <div class="items-container">
          ${this.value?Ht`<ha-list-base>
                  ${this._renderItem(this.value,0)}
                </ha-list-base>`:Ht`
                  <ha-button appearance="filled" @click=${this._addItem}>
                    ${this._i18n.localize("ui.common.add")}
                  </ha-button>
                `}
        </div>
      `}return Ht`<ha-yaml-editor
        .readonly=${this.disabled}
        .label=${this.label}
        .required=${this.required}
        .placeholder=${this.placeholder}
        .defaultValue=${this.value}
        @value-changed=${this._handleChange}
      ></ha-yaml-editor>
      ${this.helper?Ht`<ha-input-helper-text>${this.helper}</ha-input-helper-text>`:""} `}get _reorderable(){return(this.selector.object?.multiple??!1)&&this.selector.object?.reorder!==!1}_itemMoved(e){e.stopPropagation();let t=e.detail.newIndex,o=e.detail.oldIndex;if(!this._reorderable)return;let a=x(this.value??[]).concat(),s=a.splice(o,1)[0];a.splice(t,0,s),p(this,"value-changed",{value:a})}async _addItem(e){e.stopPropagation();let t=this._schema(this.selector),o={...Ul(t,{skipUnsupportedSelectors:!0}),...Object.fromEntries(t.filter(l=>"default"in l).map(l=>[l.name,ew(l.default)]))},a=await Nl(this,{title:this._i18n.localize("ui.common.add"),schema:t,data:o,computeLabel:this._computeLabel,computeHelper:this._computeHelper,submitText:this._i18n.localize("ui.common.add")});if(a===null)return;if(!this.selector.object.multiple){p(this,"value-changed",{value:a});return}let s=x(this.value??[]).concat();s.push(a),p(this,"value-changed",{value:s})}async _editItem(e){e.stopPropagation();let t=e.currentTarget.item,o=e.currentTarget.index,a=await Nl(this,{title:this._i18n.localize("ui.common.edit"),schema:this._schema(this.selector),data:t,computeLabel:this._computeLabel,computeHelper:this._computeHelper,submitText:this._i18n.localize("ui.common.save")});if(a===null)return;if(!this.selector.object.multiple){p(this,"value-changed",{value:a});return}let s=x(this.value??[]).concat();s[o]=a,p(this,"value-changed",{value:s})}_deleteItem(e){e.stopPropagation();let t=e.currentTarget.index;if(!this.selector.object.multiple){p(this,"value-changed",{value:""});return}let o=x(this.value??[]).concat();o.splice(t,1),p(this,"value-changed",{value:o})}updated(e){super.updated(e),e.has("value")&&!this._valueChangedFromChild&&this._yamlEditor&&!Ut(this.value,e.get("value"))&&this._yamlEditor.setValue(this.value),this._valueChangedFromChild=!1}_handleChange(e){e.stopPropagation(),this._valueChangedFromChild=!0;let t=e.target.value;e.target.isValid&&this.value!==t&&p(this,"value-changed",{value:t})}static get styles(){return[tw`
        ha-list-base {
          --ha-list-gap: var(--ha-space-2);
          --ha-list-padding: var(--ha-space-2) 0;
        }
        ha-list-item-base {
          border: 1px solid var(--divider-color);
          border-radius: var(--ha-border-radius-md);
          --ha-row-item-gap: 0;
          --ha-row-item-padding-block: 0;
          --ha-row-item-padding-inline: var(--ha-space-3) var(--ha-space-1);
        }
        ha-list-item-base::part(start),
        ha-list-item-base::part(end) {
          color: var(--ha-color-text-secondary);
        }
        .handle {
          cursor: move;
          padding: 8px;
          margin-inline-start: -8px;
        }
        label {
          margin-bottom: 8px;
          display: block;
        }
        ha-list-item-base .label,
        ha-list-item-base .description {
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }
      `]}};r([qi({attribute:!1})],_e.prototype,"selector",2),r([qi()],_e.prototype,"value",2),r([qi()],_e.prototype,"label",2),r([qi()],_e.prototype,"helper",2),r([qi()],_e.prototype,"placeholder",2),r([qi({type:Boolean})],_e.prototype,"disabled",2),r([qi({type:Boolean})],_e.prototype,"required",2),r([qi({attribute:!1})],_e.prototype,"localizeValue",2),r([za(),g({context:I,subscribe:!0})],_e.prototype,"_i18n",2),r([za(),g({context:Ci,subscribe:!0})],_e.prototype,"_registries",2),r([za(),g({context:Ft,subscribe:!0})],_e.prototype,"_states",2),r([za(),g({context:Rr,subscribe:!0}),xe({transformer:e=>e?.formatEntityName})],_e.prototype,"_formatEntityName",2),r([ow("ha-yaml-editor",!0)],_e.prototype,"_yamlEditor",2),_e=r([rw("ha-selector-object")],_e)});import{css as nw}from"lit";import{customElement as aw,property as Pm}from"lit/decorators.js";var so,Nm=d(()=>{Xn();so=class extends zi{constructor(){super(...arguments);this.selected=!1;this.avatar=!1;this.removable=!0}static get styles(){return[super.styles,nw`
        :host {
          --ha-button-border-radius: 16px;
          --ha-chip-icon-size: var(--ha-input-chip-icon-size, 18px);
        }
        :host([selected]) {
          --ha-chip-container-color: var(
            --ha-input-chip-selected-container-color,
            rgba(var(--rgb-primary-text-color), 0.15)
          );
          --ha-chip-outline-width: var(
            --ha-input-chip-selected-outline-width,
            0px
          );
          --ha-chip-container-opacity: var(
            --ha-input-chip-selected-container-opacity,
            1
          );
        }
        :host([avatar]) ::slotted([slot="icon"]) {
          width: 24px;
          height: 24px;
          border-radius: var(--ha-border-radius-circle);
        }
      `]}};r([Pm({type:Boolean,reflect:!0})],so.prototype,"selected",2),r([Pm({type:Boolean,reflect:!0})],so.prototype,"avatar",2),so=r([aw("ha-input-chip")],so)});import{css as sw,html as ji,LitElement as lw,nothing as Bl}from"lit";import{customElement as cw,property as _r,query as dw,state as pw}from"lit/decorators.js";import{ifDefined as uw}from"lit/directives/if-defined.js";import mw from"memoize-one";var Je,Vm=d(()=>{v();zn();Ao();Fi();ul();ee();Je=class extends lw{constructor(){super(...arguments);this.clearable=!1;this.required=!1;this.disabled=!1;this._opened=!1;this._getValueLabel=mw((e,t)=>{let o=t!==void 0?String(t):void 0;if(!e||!o)return o;for(let a of e){let s=["string","number"].includes(typeof a);if(s&&a===o||!s&&String(a.value)===o)return s?a:a.label||a.value}return o})}render(){return this.disabled?ji`${this._renderField()}${this._renderHelper()}`:ji`
      <ha-dropdown
        placement="bottom"
        @wa-select=${this._handleSelect}
        @wa-show=${this._handleShow}
        @wa-hide=${this._handleHide}
      >
        ${this._renderField()}
        ${this.options?this.options.map(e=>{let t=["string","number"].includes(typeof e);return ji`
                  <ha-dropdown-item
                    .value=${t?e:e.value}
                    .disabled=${t?!1:e.disabled??!1}
                    .selected=${this.value===(t?e:e.value)}
                  >
                    ${e.iconPath?ji`<ha-svg-icon
                            slot="icon"
                            .path=${e.iconPath}
                          ></ha-svg-icon>`:Bl}
                    <div class="content">
                      ${t?e:e.label||e.value}
                      ${e.secondary?ji`<div class="secondary">
                              ${e.secondary}
                            </div>`:Bl}
                    </div>
                  </ha-dropdown-item>
                `}):ji`<slot></slot>`}
      </ha-dropdown>
      ${this._renderHelper()}
    `}_renderField(){let e=this._getValueLabel(this.options,this.value);return ji`
      <ha-picker-field
        slot="trigger"
        type="button"
        class=${this._opened?"opened":""}
        compact
        aria-label=${uw(this.ariaLabel||this.label)}
        @clear=${this._clearValue}
        .label=${this.label}
        .value=${e}
        .required=${this.required}
        .disabled=${this.disabled}
        .hideClearIcon=${!this.clearable||this.required||this.disabled||!String(this.value)}
      >
      </ha-picker-field>
    `}_renderHelper(){return this.helper?ji`<ha-input-helper-text>${this.helper}</ha-input-helper-text>`:Bl}_handleSelect(e){e.stopPropagation();let t=e.detail.item.value;t!==this.value&&p(this,"selected",{value:t})}_clearValue(){this.disabled||!this.value||p(this,"selected",{value:void 0})}_handleShow(){this.style.setProperty("--select-menu-width",`${this._triggerField.offsetWidth}px`),this._opened=!0}_handleHide(){this._opened=!1}};Je.styles=sw`
    :host {
      position: relative;
    }
    ha-picker-field.opened {
      --mdc-text-field-idle-line-color: var(--primary-color);
    }
    ha-dropdown-item .content {
      display: flex;
      gap: var(--ha-space-1);
      flex-direction: column;
    }

    ha-dropdown-item .secondary {
      font-size: var(--ha-font-size-s);
      color: var(--ha-color-text-secondary);
    }

    ha-dropdown::part(menu) {
      min-width: var(--select-menu-width);
    }

    ha-input-helper-text {
      display: block;
      margin: var(--ha-space-2) 0 0;
    }
  `,r([_r({type:Boolean})],Je.prototype,"clearable",2),r([_r({attribute:!1})],Je.prototype,"options",2),r([_r()],Je.prototype,"label",2),r([_r()],Je.prototype,"helper",2),r([_r()],Je.prototype,"value",2),r([_r({type:Boolean})],Je.prototype,"required",2),r([_r({type:Boolean})],Je.prototype,"disabled",2),r([pw()],Je.prototype,"_opened",2),r([dw("ha-picker-field")],Je.prototype,"_triggerField",2),Je=r([cw("ha-select")],Je)});import Um from"@home-assistant/webawesome/dist/components/radio-group/radio-group.js";import{css as hw}from"lit";import{customElement as fw}from"lit/decorators.js";var Pa,Wl=d(()=>{Pa=class extends Um{constructor(){super(),this.radioTag="ha-radio-option"}static get styles(){return[Um.styles,hw`
        :host {
          --wa-form-control-required-content: var(
            --ha-radio-group-required-marker,
            var(--ha-input-required-marker, "*")
          );
          --wa-form-control-required-content-offset: var(
            --ha-radio-group-required-marker-offset,
            0.1rem
          );
        }
      `]}};Pa=r([fw("ha-radio-group")],Pa)});import Hm from"@home-assistant/webawesome/dist/components/radio/radio.js";import{css as gw}from"lit";import{customElement as bw}from"lit/decorators.js";var Na,ql=d(()=>{Na=class extends Hm{static get styles(){return[Hm.styles,gw`
        :host {
          --wa-form-control-activated-color: var(
            --ha-radio-option-active-color,
            var(--ha-color-fill-primary-loud-resting)
          );
          --wa-form-control-height: var(--ha-radio-option-height, 40px);
          --wa-form-control-toggle-size: var(
            --ha-radio-option-toggle-size,
            20px
          );
          --wa-form-control-border-width: var(
            --ha-radio-option-border-width,
            var(--ha-border-width-md)
          );
          --wa-form-control-border-color: var(
            --ha-radio-option-border-color,
            var(--ha-color-border-neutral-normal)
          );
          --wa-form-control-background-color: var(
            --ha-radio-option-background-color,
            var(--wa-form-control-background-color)
          );
          --checked-icon-color: var(
            --ha-radio-option-checked-icon-color,
            var(--wa-form-control-activated-color)
          );
          --checked-icon-scale: var(--ha-radio-option-checked-icon-scale, 0.7);
        }

        :host([appearance="default"]) .control {
          margin: var(
            --ha-radio-option-control-margin,
            var(--ha-space-3) var(--ha-space-2) var(--ha-space-3)
              var(--ha-space-3)
          );
        }

        :host(:not([aria-checked="true"], [aria-disabled="true"]):hover)
          .control {
          border-color: var(
            --ha-radio-option-border-color-hover,
            var(
              --ha-radio-option-border-color,
              var(--ha-color-border-neutral-loud)
            )
          );
          background-color: var(
            --ha-radio-option-background-color-hover,
            var(--ha-color-fill-neutral-quiet-hover)
          );
        }

        :host([aria-checked="true"]) .control {
          background-color: var(
            --ha-radio-option-checked-background-color,
            var(--ha-color-fill-primary-normal-resting)
          );
          color: var(--checked-icon-color);
          border-color: var(--checked-icon-color);
        }

        [part~="label"] {
          display: inline-flex;
          align-items: center;
          cursor: pointer;
        }

        :host([disabled]) [part~="label"] {
          cursor: not-allowed;
        }
      `]}};Na=r([bw("ha-radio-option")],Na)});import{css as yw,html as Va,LitElement as _w,nothing as Bm}from"lit";import{customElement as vw,property as dn,state as Wm}from"lit/decorators.js";import{classMap as xw}from"lit/directives/class-map.js";import{ifDefined as Ew}from"lit/directives/if-defined.js";import{styleMap as ww}from"lit/directives/style-map.js";var It,qm=d(()=>{L();v();mr();F();Wl();ql();It=class extends _w{constructor(){super(...arguments);this.options=[];this.stackedImage=!1}render(){let e=this.maxColumns??3,t=Math.min(e,this.options.length);return Va`
      <ha-radio-group
        class="list"
        style=${ww({"--columns":t})}
        .value=${this.value}
        ?disabled=${this.disabled}
        @change=${this._radioChanged}
      >
        ${this.options.map(o=>this._renderOption(o))}
      </ha-radio-group>
    `}_renderOption(e){let t=this.maxColumns===1&&!this.stackedImage,o=this.maxColumns===1&&this.stackedImage,a=e.disabled||this.disabled||!1,s=e.value===this.value,l=this._ui?.themes.darkMode||!1,c=this._i18n?Nt(this._i18n.language,this._i18n.translationMetadata.translations):!1,u=typeof e.image=="object"?l&&e.image.src_dark||e.image.src:e.image,m=typeof e.image=="object"?c&&e.image.flip_rtl:!1;return Va`
      <label
        class="option ${xw({horizontal:t,stacked:o,selected:s})}"
        ?disabled=${a}
      >
        <div class="content">
          <ha-radio-option
            aria-describedby=${Ew(e.description?`desc-${e.value}`:void 0)}
            aria-labelledby=${`label-${e.value}`}
            .value=${e.value}
            .disabled=${e.disabled||!1}
          ></ha-radio-option>
          <div class="text">
            <span id=${`label-${e.value}`} class="label"
              >${e.label}</span
            >
            ${e.description?Va`<span class="description" id="desc-${e.value}"
                    >${e.description}</span
                  >`:Bm}
          </div>
        </div>
        ${u?Va`
                <img
                  class=${m?"flipped":""}
                  alt=""
                  src=${u}
                />
              `:Bm}
      </label>
    `}_radioChanged(e){e.stopPropagation();let o=e.currentTarget.value;this.disabled||o===void 0||o===(this.value??"")||p(this,"value-changed",{value:o})}};It.styles=yw`
    .list::part(form-control-input) {
      display: grid;
      grid-template-columns: repeat(var(--columns, 1), minmax(0, 1fr));
      gap: var(--ha-space-3);
    }
    .option {
      position: relative;
      display: block;
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 12px;
      gap: var(--ha-space-2);
      overflow: hidden;
      cursor: pointer;
    }

    .option .content {
      position: relative;
      display: flex;
      flex-direction: row;
      gap: var(--ha-space-2);
      min-width: 0;
      width: 100%;
    }
    .option .content ha-radio-option {
      --ha-radio-option-control-margin: 0;
      margin: 0;
      flex: none;
    }
    .option .content .text {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1);
      min-width: 0;
      flex: 1;
      justify-content: center;
    }
    .option .content .text .label {
      color: var(--primary-text-color);
      font-size: var(--ha-font-size-m);
      font-weight: var(--ha-font-weight-normal);
      line-height: var(--ha-line-height-condensed);
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .option .content .text .description {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
      font-weight: var(--ha-font-weight-normal);
      line-height: var(--ha-line-height-condensed);
    }
    img {
      position: relative;
      max-width: var(--ha-select-box-image-size, 96px);
      max-height: var(--ha-select-box-image-size, 96px);
      margin: auto;
    }

    .flipped {
      transform: scaleX(-1);
    }

    .option.horizontal {
      flex-direction: row;
      align-items: flex-start;
    }

    .option.horizontal img {
      margin: 0;
    }

    .option.stacked {
      align-items: stretch;
    }

    .option.stacked img {
      max-width: 100%;
      max-height: var(--ha-select-box-image-size, 96px);
      margin: 0;
    }

    .option:before {
      content: "";
      display: block;
      inset: 0;
      position: absolute;
      background-color: transparent;
      pointer-events: none;
      opacity: 0.2;
      transition:
        background-color 180ms ease-in-out,
        opacity 180ms ease-in-out;
    }
    .option:hover:before {
      background-color: var(--divider-color);
    }
    .option.selected:before {
      background-color: var(--primary-color);
    }
    .option[disabled] {
      cursor: not-allowed;
    }
    .option[disabled] .content,
    .option[disabled] img {
      opacity: 0.5;
    }
    .option[disabled]:before {
      background-color: var(--disabled-color);
      opacity: 0.05;
    }
  `,r([dn({attribute:!1})],It.prototype,"options",2),r([dn({attribute:!1})],It.prototype,"value",2),r([dn({type:Boolean})],It.prototype,"disabled",2),r([dn({type:Number,attribute:"max_columns"})],It.prototype,"maxColumns",2),r([dn({type:Boolean,attribute:"stacked_image"})],It.prototype,"stackedImage",2),r([Wm(),g({context:I,subscribe:!0})],It.prototype,"_i18n",2),r([Wm(),g({context:Ti,subscribe:!0})],It.prototype,"_ui",2),It=r([vw("ha-select-box")],It)});var Km={};Ue(Km,{HaSelectSelector:()=>Ge});import{mdiDragHorizontalVariant as Sw,mdiPlus as Cw}from"@mdi/js";import{LitElement as Tw,css as kw,html as gt,nothing as jl}from"lit";import{customElement as Iw,property as vr,query as Dw,state as $w}from"lit/decorators.js";import{ifDefined as Aw}from"lit/directives/if-defined.js";import{repeat as Mw}from"lit/directives/repeat.js";import jm from"memoize-one";var Ge,Gm=d(()=>{L();ge();v();mi();F();Qs();Nm();ol();Ao();pr();ct();Fi();Vm();qm();Jr();ee();Wl();ql();Ge=class extends Tw{constructor(){super(...arguments);this.disabled=!1;this.required=!0;this._getOptions=jm(e=>e.select?.options?.map(t=>typeof t=="object"?t:{value:String(t),label:t})||[]);this._getItems=jm((e,t,o=!1)=>{let a=e.filter(s=>!s.disabled&&!o?!0:!t?.includes(s.value));return()=>a.map(s=>({id:s.value,primary:s.label,sorting_label:s.label}))})}_itemMoved(e){e.stopPropagation();let{oldIndex:t,newIndex:o}=e.detail;this._move(t,o)}_move(e,t){let a=this.value.concat(),s=a.splice(e,1)[0];a.splice(t,0,s),this.value=a,p(this,"value-changed",{value:a})}render(){let e=this._getOptions(this.selector),t=this.selector.select?.translation_key;if(this.localizeValue&&t&&e.forEach(o=>{let a=this.localizeValue(`${t}.options.${o.value}`);a&&(o.label=a)}),this.selector.select?.sort&&e.sort((o,a)=>ut(o.label,a.label,this._i18n.locale.language)),!this.selector.select?.multiple&&!this.selector.select?.reorder&&!this.selector.select?.custom_value&&this._mode==="box")return gt`
        ${this.label?gt`<span class="label">${this.label}</span>`:jl}
        <ha-select-box
          .options=${e}
          .value=${this.value}
          .disabled=${this.disabled}
          @value-changed=${this._selectChanged}
          .maxColumns=${this.selector.select?.box_max_columns}
        ></ha-select-box>
        ${this._renderHelper()}
      `;if(!this.selector.select?.custom_value&&!this.selector.select?.reorder&&this._mode==="list"){if(!this.selector.select?.multiple)return gt`
          <ha-radio-group
            .label=${this.label}
            .disabled=${this.disabled}
            .value=${this.value}
            @change=${this._radioChanged}
          >
            ${e.map(a=>gt`
                <ha-radio-option
                  .value=${a.value}
                  .disabled=${!!a.disabled}
                >
                  ${a.label}
                </ha-radio-option>
              `)}
          </ha-radio-group>
          ${this._renderHelper()}
        `;let o=!this.value||this.value===""?[]:x(this.value);return gt`
        <div class="checkbox-list">
          ${this.label} ${this._renderHelper()}
          ${e.map(a=>gt`
              <ha-checkbox
                .checked=${o.includes(a.value)}
                .value=${a.value}
                .disabled=${a.disabled||this.disabled}
                @change=${this._checkboxChanged}
              >
                ${a.label}
              </ha-checkbox>
            `)}
        </div>
      `}if(this.selector.select?.multiple){let o=!this.value||this.value===""?[]:x(this.value),a=this._i18n.localize("ui.common.add");return gt`
        ${this.label?gt`<span id="label" class="label chips-label"
                >${this.label}</span
              >`:jl}
        <ha-generic-picker
          no-sort
          .label=${this.label}
          .disabled=${this.disabled}
          .required=${this.required&&!o.length}
          .value=${""}
          .getItems=${this._getItems(e,o,!0)}
          .allowCustomValue=${this.selector.select.custom_value??!1}
          @value-changed=${this._comboBoxValueChanged}
        >
          <ha-sortable
            slot="field"
            no-style
            .disabled=${!this.selector.select.reorder}
            @item-moved=${this._itemMoved}
            draggable-selector="ha-input-chip"
            handle-selector="button.primary.action"
          >
            <ha-chip-set
              aria-labelledby=${Aw(this.label?"label":void 0)}
            >
              ${Mw(o,s=>s,(s,l)=>{let c=e.find(u=>u.value===s)?.label||s;return gt`
                    <ha-input-chip
                      .idx=${l}
                      @remove=${this._removeItem}
                      .label=${c}
                      .title=${c}
                      selected
                    >
                      ${this.selector.select?.reorder?gt`
                              <ha-svg-icon
                                slot="icon"
                                .path=${Sw}
                              ></ha-svg-icon>
                            `:jl}
                      ${c}
                    </ha-input-chip>
                  `})}
              <ha-button
                size="s"
                appearance="filled"
                .disabled=${this.disabled}
                @click=${this._openPicker}
              >
                <ha-svg-icon slot="start" .path=${Cw}></ha-svg-icon>
                ${a}
              </ha-button>
            </ha-chip-set>
          </ha-sortable>
        </ha-generic-picker>
        ${this._renderHelper()}
      `}return this.selector.select?.custom_value?gt`
        <ha-generic-picker
          no-sort
          .label=${this.label}
          .helper=${this.helper}
          .disabled=${this.disabled}
          .required=${this.required}
          .getItems=${this._getItems(e)}
          .value=${typeof this.value=="string"?this.value:void 0}
          @value-changed=${this._comboBoxValueChanged}
          allow-custom-value
        ></ha-generic-picker>
      `:gt`
      <ha-select
        .label=${this.label??""}
        .value=${["string","number"].includes(typeof this.value)?this.value:""}
        .helper=${this.helper??""}
        .disabled=${this.disabled}
        .required=${this.required}
        clearable
        @selected=${this._selectChanged}
        .options=${e}
      >
      </ha-select>
    `}_renderHelper(){return this.helper?gt`<ha-input-helper-text>${this.helper}</ha-input-helper-text>`:""}_openPicker(e){e.stopPropagation(),this._picker?.open()}get _mode(){return this.selector.select?.mode||((this.selector.select?.options?.length||0)<6?"list":"dropdown")}_radioChanged(e){e.stopPropagation(),this._valueChanged(e)}_selectChanged(e){if(e.stopPropagation(),e.detail?.value===void 0&&this.value!==void 0){p(this,"value-changed",{value:void 0});return}this._valueChanged(e)}_valueChanged(e){let t=e.detail?.value??e.target.value;this.disabled||t===void 0||t===(this.value??"")||p(this,"value-changed",{value:t})}_checkboxChanged(e){if(e.stopPropagation(),this.disabled)return;let t,o=e.target.value,a=e.target.checked,s=!this.value||this.value===""?[]:x(this.value);if(a){if(s.includes(o))return;t=[...s,o]}else{if(!s?.includes(o))return;t=s.filter(l=>l!==o)}p(this,"value-changed",{value:t})}async _removeItem(e){e.stopPropagation();let t=[...x(this.value)];t.splice(e.target.idx,1),p(this,"value-changed",{value:t})}_comboBoxValueChanged(e){e.stopPropagation();let t=e.detail.value;if(this.disabled||t==="")return;if(!this.selector.select?.multiple){p(this,"value-changed",{value:t});return}let o=this.value?x(this.value):[];t!==void 0&&o.includes(t)||p(this,"value-changed",{value:[...o,t]})}};Ge.styles=kw`
    :host {
      position: relative;
    }
    ha-select {
      display: block;
    }

    ha-checkbox {
      display: flex;
      min-height: 40px;
      justify-content: center;
    }
    ha-dropdown-item[disabled] {
      --mdc-theme-text-primary-on-background: var(--disabled-text-color);
    }
    .label {
      display: block;
      margin: 0 0 8px;
    }

    .chips-label {
      font-weight: var(--ha-font-weight-medium);
    }

    ha-sortable ha-chip-set {
      background-color: var(--mdc-text-field-fill-color);
      border-bottom: 1px solid var(--ha-color-border-neutral-normal);
      border-top-right-radius: var(--ha-border-radius-sm);
      border-top-left-radius: var(--ha-border-radius-sm);
      padding: var(--ha-space-3);
    }

    ha-select-box + ha-input-helper-text {
      margin-top: 4px;
    }

    ha-generic-picker + ha-input-helper-text {
      padding: 0;
      margin-top: 4px;
    }

    .checkbox-list ha-input-helper-text {
      padding: 0;
      margin-top: 4px;
    }

    .sortable-fallback {
      display: none;
      opacity: 0;
    }

    .sortable-ghost {
      opacity: 0.4;
    }

    .sortable-drag {
      cursor: grabbing;
    }
  `,r([$w(),g({context:I,subscribe:!0})],Ge.prototype,"_i18n",2),r([vr({attribute:!1})],Ge.prototype,"selector",2),r([vr()],Ge.prototype,"value",2),r([vr()],Ge.prototype,"label",2),r([vr()],Ge.prototype,"helper",2),r([vr({attribute:!1})],Ge.prototype,"localizeValue",2),r([vr({type:Boolean})],Ge.prototype,"disabled",2),r([vr({type:Boolean})],Ge.prototype,"required",2),r([Dw("ha-generic-picker")],Ge.prototype,"_picker",2),Ge=r([Iw("ha-selector-select")],Ge)});import"@home-assistant/webawesome/dist/components/textarea/textarea.js";import{HasSlotController as Rw}from"@home-assistant/webawesome/dist/internal/slot.js";import{LitElement as Lw,css as Fw,html as Kl,nothing as Gl}from"lit";import{customElement as Ow,property as Ym,query as zw}from"lit/decorators.js";import{classMap as Zm}from"lit/directives/class-map.js";import{ifDefined as Ki}from"lit/directives/if-defined.js";var Gi,Xm=d(()=>{Qn();il();Gi=class extends Jn(Lw){constructor(){super(...arguments);this.resize="none";this._hasSlotController=new Rw(this,"label","hint");this._requiredMarkerCSSVar="--ha-textarea-required-marker"}get _formControl(){return this._textarea}setFocused(e){e?this.toggleAttribute("focused",!0):this.removeAttribute("focused")}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",Pi)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",Pi)}async firstUpdated(e){super.firstUpdated(e),this.autofocus&&(await this._textarea?.updateComplete,this._textarea?.focus())}focus(e){this._textarea?.focus(e)}render(){let e=this.label?!1:this._hasSlotController.test("label"),t=this.hint?!1:this._hasSlotController.test("hint");return Kl`
      <wa-textarea
        .value=${this.value??null}
        .placeholder=${this.placeholder}
        .readonly=${this.readonly}
        .required=${this.required}
        .rows=${this.rows??4}
        .resize=${this.resize}
        .disabled=${this.disabled}
        name=${Ki(this.name)}
        autocapitalize=${Ki(this.autocapitalize||void 0)}
        autocomplete=${Ki(this.autocomplete)}
        .autofocus=${this.autofocus}
        .spellcheck=${this.spellcheck}
        inputmode=${Ki(this.inputmode||void 0)}
        enterkeyhint=${Ki(this.enterkeyhint||void 0)}
        minlength=${Ki(this.minlength)}
        maxlength=${Ki(this.maxlength)}
        class=${Zm({input:!0,invalid:this.invalid||this._invalid,"label-raised":this.value!==void 0&&this.value!==""||this.label&&this.placeholder,"no-label":!this.label,"hint-hidden":!this.hint&&!t&&!this.required&&!this._invalid&&!this.invalid})}
        @input=${this._handleInput}
        @change=${this._handleChange}
        @blur=${this._handleBlur}
        @wa-invalid=${this._handleInvalid}
        exportparts="base:wa-base, hint:wa-hint, textarea:wa-textarea"
      >
        ${this.label||e?Kl`<slot name="label" slot="label"
                >${this.label?this._renderLabel(this.label,this.required):Gl}</slot
              >`:Gl}
        <div
          slot="hint"
          class=${Zm({error:this.invalid||this._invalid})}
          role=${Ki(this.invalid||this._invalid?"alert":void 0)}
          aria-live="polite"
        >
          ${this._invalid||this.invalid?this.validationMessage||this._textarea?.validationMessage:this.hint||(t?Kl`<slot name="hint"></slot>`:Gl)}
        </div>
      </wa-textarea>
    `}};Gi.styles=[ea,Fw`
      :host {
        display: flex;
        align-items: flex-start;
        padding-bottom: var(--ha-textarea-padding-bottom);
      }

      /* Label styling */
      wa-textarea::part(label) {
        width: calc(100% - var(--ha-space-2));
        background-color: var(--ha-color-form-background);
        transition:
          all var(--wa-transition-normal) ease-in-out,
          background-color var(--wa-transition-normal) ease-in-out;
        padding-inline-start: var(--ha-space-3);
        padding-inline-end: var(--ha-space-3);
        margin: var(--ha-space-1) var(--ha-space-1) 0;
        padding-top: var(--ha-space-4);
        white-space: nowrap;
        overflow: hidden;
      }

      :host(:focus-within) wa-textarea::part(label),
      :host([focused]) wa-textarea::part(label) {
        color: var(--primary-color);
      }

      wa-textarea.label-raised::part(label),
      :host(:focus-within) wa-textarea::part(label),
      :host([focused]) wa-textarea::part(label) {
        padding-top: var(--ha-space-2);
        font-size: var(--ha-font-size-xs);
      }

      wa-textarea.no-label::part(label) {
        height: 0;
        padding: 0;
      }

      /* Base styling */
      wa-textarea::part(base) {
        min-height: 56px;
        padding-top: var(--ha-space-6);
        padding-bottom: var(--ha-space-2);
      }

      wa-textarea.no-label::part(base) {
        padding-top: var(--ha-space-3);
      }

      wa-textarea::part(base)::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 1px;
        background-color: var(--ha-color-border-neutral-loud);
        transition:
          height var(--wa-transition-normal) ease-in-out,
          background-color var(--wa-transition-normal) ease-in-out;
      }

      :host(:focus-within) wa-textarea::part(base)::after,
      :host([focused]) wa-textarea::part(base)::after {
        height: 2px;
        background-color: var(--primary-color);
      }

      :host(:focus-within) wa-textarea.invalid::part(base)::after,
      wa-textarea.invalid:not([disabled])::part(base)::after {
        background-color: var(--ha-color-border-danger-normal);
      }

      /* Textarea element styling */
      wa-textarea::part(textarea) {
        padding: 0 var(--ha-space-4);
        font-family: var(--ha-font-family-body);
        font-size: var(--ha-font-size-m);
      }

      :host([resize="auto"]) wa-textarea::part(textarea) {
        max-height: var(--ha-textarea-max-height, 200px);
        overflow-y: auto;
      }

      /* The size-adjuster shares a grid cell with the textarea and is given an
         inline height matching the content's scrollHeight. Without capping it
         too, it inflates the grid row past the max-height and pushes the
         textarea down instead of scrolling. */
      :host([resize="auto"]) wa-textarea::part(textarea-adjuster) {
        max-height: var(--ha-textarea-max-height, 200px);
      }

      wa-textarea:hover::part(base),
      wa-textarea:hover::part(label) {
        background-color: var(--ha-color-form-background-hover);
      }

      wa-textarea[disabled]::part(textarea) {
        cursor: not-allowed;
      }

      wa-textarea[disabled]::part(base),
      wa-textarea[disabled]::part(label) {
        background-color: var(--ha-color-form-background-disabled);
      }
    `],r([Ym({type:Number})],Gi.prototype,"rows",2),r([Ym()],Gi.prototype,"resize",2),r([zw("wa-textarea")],Gi.prototype,"_textarea",2),Gi=r([Ow("ha-textarea")],Gi)});function pn(){return Math.floor((1+Math.random())*65536).toString(16).substring(1)}function Yl(){return pn()+pn()+pn()+pn()+pn()}var Qm=d(()=>{});import{mdiDeleteOutline as Pw,mdiDragHorizontalVariant as Nw,mdiPlus as Vw}from"@mdi/js";import{LitElement as Uw,css as Hw,html as Ua,nothing as Jm}from"lit";import{customElement as Bw,property as Fe,query as Ww,queryAll as qw,state as eh}from"lit/decorators.js";import{repeat as jw}from"lit/directives/repeat.js";var q,th=d(()=>{L();v();Qm();F();Jt();ct();Xe();Fi();Jr();Ho();q=class extends Uw{constructor(){super(...arguments);this.disabled=!1;this.itemIndex=!1;this.sortable=!1;this.updateOnBlur=!1;this._keys=[]}willUpdate(e){super.willUpdate(e),e.has("value")&&this._keys.length!==this._items.length&&(this._keys=Array.from({length:this._items.length},(t,o)=>this._keys[o]??Yl()))}reportValidity(){let e=!0;return this._inputs?.forEach(t=>{t.reportValidity()||(e=!1)}),e}render(){return Ua`
      <ha-sortable
        handle-selector=".handle"
        draggable-selector=".row"
        .disabled=${!this.sortable||this.disabled}
        @item-moved=${this._itemMoved}
      >
        <div class="items">
          ${jw(this._items,(e,t)=>this._keys[t],(e,t)=>{let o=`${this.itemIndex?` ${t+1}`:""}`;return Ua`
                <div class="layout horizontal center-center row">
                  <ha-input
                    .type=${this.inputType}
                    .autocomplete=${this.autocomplete}
                    .disabled=${this.disabled}
                    .pattern=${this.pattern}
                    .validationMessage=${this.validationMessage}
                    .autoValidate=${this.pattern!==void 0}
                    dialogInitialFocus=${t}
                    .index=${t}
                    class="flex-auto"
                    .label=${`${this.label?`${this.label}${o}`:""}`}
                    .value=${e}
                    ?data-last=${t===this._items.length-1}
                    @input=${this._editItem}
                    @change=${this._editItem}
                    .inputPrefix=${this.inputPrefix}
                    .inputSuffix=${this.inputSuffix}
                    @keydown=${this._keyDown}
                  ></ha-input>
                  <ha-icon-button
                    .disabled=${this.disabled}
                    .index=${t}
                    slot="navigationIcon"
                    .label=${this.removeLabel??this._i18n?.localize("ui.common.remove")??"Remove"}
                    @click=${this._removeItem}
                    .path=${Pw}
                  ></ha-icon-button>
                  ${this.sortable?Ua`<ha-svg-icon
                          class="handle"
                          .path=${Nw}
                        ></ha-svg-icon>`:Jm}
                </div>
              `})}
        </div>
      </ha-sortable>
      <div class="layout horizontal add-row">
        <ha-button
          size="s"
          appearance="filled"
          @click=${this._addItem}
          .disabled=${this.disabled||this.max!=null&&this._items.length>=this.max}
        >
          <ha-svg-icon slot="start" .path=${Vw}></ha-svg-icon>
          ${this.addLabel??(this.label?this._i18n?.localize("ui.components.multi-textfield.add_item",{item:this.label}):this._i18n?.localize("ui.common.add"))??"Add"}
        </ha-button>
      </div>
      ${this.helper?Ua`<ha-input-helper-text>${this.helper}</ha-input-helper-text>`:Jm}
    `}get _items(){return this.value??[]}async _addItem(){if(this.max!=null&&this._items.length>=this.max)return;this._keys=[...this._keys,Yl()];let e=[...this._items,""];this._fireChanged(e),await this.updateComplete,this._lastInput?.focus()}async _editItem(e){if(this.updateOnBlur&&e.type==="input"||!this.updateOnBlur&&e.type==="change")return;let t=e.target.index,o=[...this._items];o[t]=e.target.value,this._fireChanged(o)}async _keyDown(e){e.key==="Enter"&&(e.stopPropagation(),this._addItem())}_itemMoved(e){e.stopPropagation();let{oldIndex:t,newIndex:o}=e.detail,a=[...this._items],[s]=a.splice(t,1);a.splice(o,0,s);let l=[...this._keys],[c]=l.splice(t,1);l.splice(o,0,c),this._keys=l,this._fireChanged(a)}async _removeItem(e){let t=e.target.index;this._keys=this._keys.filter((a,s)=>s!==t);let o=[...this._items];o.splice(t,1),this._fireChanged(o)}_fireChanged(e){this.value=e,p(this,"value-changed",{value:e})}static get styles(){return[Wr,Hw`
        .row {
          margin-bottom: 8px;
          --ha-input-padding-bottom: 0;
        }
        .add-row:has(+ ha-input-helper-text) {
          margin-bottom: var(--ha-space-1);
        }
        ha-icon-button {
          display: block;
        }
        .handle {
          cursor: grab;
          padding: 8px;
          margin: -8px;
        }
      `]}};r([Fe({attribute:!1})],q.prototype,"value",2),r([Fe({type:Boolean})],q.prototype,"disabled",2),r([Fe()],q.prototype,"label",2),r([Fe()],q.prototype,"helper",2),r([Fe({attribute:"input-type"})],q.prototype,"inputType",2),r([Fe({attribute:"input-suffix"})],q.prototype,"inputSuffix",2),r([Fe({attribute:"input-prefix"})],q.prototype,"inputPrefix",2),r([Fe()],q.prototype,"autocomplete",2),r([Fe()],q.prototype,"pattern",2),r([Fe({attribute:"validation-message"})],q.prototype,"validationMessage",2),r([Fe({attribute:"add-label"})],q.prototype,"addLabel",2),r([Fe({attribute:"remove-label"})],q.prototype,"removeLabel",2),r([Fe({attribute:"item-index",type:Boolean})],q.prototype,"itemIndex",2),r([Fe({type:Number})],q.prototype,"max",2),r([Fe({type:Boolean})],q.prototype,"sortable",2),r([Fe({type:Boolean,attribute:"update-on-blur"})],q.prototype,"updateOnBlur",2),r([eh(),g({context:I,subscribe:!0})],q.prototype,"_i18n",2),r([Ww("ha-input[data-last]")],q.prototype,"_lastInput",2),r([qw("ha-input")],q.prototype,"_inputs",2),r([eh()],q.prototype,"_keys",2),q=r([Bw("ha-input-multi")],q)});var rh={};Ue(rh,{HaTextSelector:()=>Oe});import{LitElement as Kw,css as Gw,html as Zl}from"lit";import{customElement as Yw,property as Yi,query as ih}from"lit/decorators.js";var Oe,oh=d(()=>{ge();v();Xm();Ho();th();Oe=class extends Kw{constructor(){super(...arguments);this.disabled=!1;this.required=!0}async focus(){await this.updateComplete,this._input?.focus()}reportValidity(){return this.selector.text?.multiple?this._inputMulti?.reportValidity()??!0:this._input?.reportValidity()??!0}render(){return this.selector.text?.multiple?Zl`
        <ha-input-multi
          .value=${x(this.value??[])}
          .disabled=${this.disabled}
          .label=${this.label}
          .inputType=${this.selector.text?.type}
          .inputSuffix=${this.selector.text?.suffix}
          .inputPrefix=${this.selector.text?.prefix}
          .helper=${this.helper}
          .autocomplete=${this.selector.text?.autocomplete}
          .pattern=${this.selector.text?.pattern}
          .validationMessage=${this.selector.text?.validation_message}
          @value-changed=${this._handleChange}
        >
        </ha-input-multi>
      `:this.selector.text?.multiline?Zl`<ha-textarea
        .name=${this.name}
        .label=${this.label}
        .placeholder=${this.placeholder}
        .value=${this.value||""}
        .hint=${this.helper}
        .disabled=${this.disabled}
        @input=${this._handleChange}
        autocapitalize="none"
        .autocomplete=${this.selector.text?.autocomplete}
        spellcheck="false"
        .required=${this.required}
        resize="auto"
      ></ha-textarea>`:Zl`<ha-input
      .name=${this.name}
      .value=${this.value||""}
      .placeholder=${this.placeholder||this.selector.text?.placeholder||""}
      .hint=${this.helper}
      .disabled=${this.disabled}
      .type=${this.selector.text?.type}
      .pattern=${this.selector.text?.pattern}
      .validationMessage=${this.selector.text?.validation_message}
      .autoValidate=${this.selector.text?.pattern!==void 0}
      @input=${this._handleChange}
      @change=${this._handleChange}
      .label=${this.label||""}
      .required=${this.required}
      .autocomplete=${this.selector.text?.autocomplete}
      .passwordToggle=${this.selector.text?.type==="password"}
      .inputPrefix=${this.selector.text?.prefix}
      .inputSuffix=${this.selector.text?.suffix}
    ></ha-input>`}_handleChange(e){e.stopPropagation();let t=e.detail?.value??e.target.value;this.value!==t&&((t===""||Array.isArray(t)&&t.length===0)&&!this.required&&(t=void 0),p(this,"value-changed",{value:t}))}};Oe.styles=Gw`
    :host {
      display: block;
      position: relative;
    }
    ha-textarea,
    ha-input {
      width: 100%;
    }
  `,r([Yi()],Oe.prototype,"value",2),r([Yi()],Oe.prototype,"name",2),r([Yi()],Oe.prototype,"label",2),r([Yi()],Oe.prototype,"placeholder",2),r([Yi()],Oe.prototype,"helper",2),r([Yi({attribute:!1})],Oe.prototype,"selector",2),r([Yi({type:Boolean})],Oe.prototype,"disabled",2),r([Yi({type:Boolean})],Oe.prototype,"required",2),r([ih("ha-input, ha-textarea")],Oe.prototype,"_input",2),r([ih("ha-input-multi")],Oe.prototype,"_inputMulti",2),Oe=r([Yw("ha-selector-text")],Oe)});import{Task as Zw}from"@lit/task";var Ha,nh=d(()=>{Ha=class extends Zw{constructor(e,t){super(e,{...t,onComplete:o=>{this._resolved=!0,t.onComplete?.(o)}});this._resolved=!1}get resolved(){return this._resolved}}});var Xl,ah=d(()=>{Xl=(i,n,e,t)=>{let[o,a,s]=i.split(".",3);return Number(o)>n||Number(o)===n&&(t===void 0?Number(a)>=e:Number(a)>e)||t!==void 0&&Number(o)===n&&Number(a)===e&&Number(s)>=t}});var sh=d(()=>{});var xr=d(()=>{sh()});var Ql=d(()=>{xr();Ma()});var Jl=d(()=>{});var lh,ch=d(()=>{on();de();Xt();Mr();Ql();mi();Or();lh=i=>!!i.attributes.in_progress});var dh,ph=d(()=>{ch();dh=(i,n)=>{let e=n??i.state;return lh(i)?"mdi:package-down":e==="on"?"mdi:package-up":"mdi:package"}});var uh,mh=d(()=>{uh=(i,n)=>{let e=n??i.state;return i?.attributes.source_type==="router"?e==="home"?"mdi:lan-connect":"mdi:lan-disconnect":["bluetooth","bluetooth_le"].includes(i?.attributes.source_type)?e==="home"?"mdi:bluetooth-connect":"mdi:bluetooth":e==="not_home"?"mdi:account-arrow-right":"mdi:account"}});var hh,fh=d(()=>{Xt();ph();mh();hh=(i,n)=>{let e=$e(i),t=n??i.state;switch(e){case"update":return dh(i,t);case"device_tracker":return uh(i,t);case"sun":return t==="above_horizon"?"mdi:white-balance-sunny":"mdi:weather-night";case"input_datetime":if(!i.attributes.has_date)return"mdi:clock";if(!i.attributes.has_time)return"mdi:calendar";break}}});var gh=d(()=>{});var bh,yh,_h=d(()=>{bh=!1,yh=(i,n)=>{let e=i.sendMessagePromise(n);return bh&&console.log(`\u2B06\uFE0F Sent #${n.id}`,n),bh&&e.then(t=>console.log(`\u2B07\uFE0F Received #${n.id}`,t&&typeof t=="object"?JSON.parse(JSON.stringify(t)):t),t=>console.error(`\u274C Error #${n.id}`,t)),e}});import{mdiClockOutline as hW,mdiShape as fW,mdiWeatherSunny as gW}from"@mdi/js";var vh=d(()=>{de();tn()});import{mdiClockOutline as xW,mdiShape as EW,mdiWeatherSunny as wW}from"@mdi/js";var xh=d(()=>{de();tn()});import{mdiAccount as LW,mdiAirFilter as FW,mdiAlert as OW,mdiAppleSafari as zW,mdiBattery as PW,mdiBell as NW,mdiBookmark as VW,mdiBrightness6 as UW,mdiBullhorn as HW,mdiButtonPointer as BW,mdiCalendar as WW,mdiCalendarClock as qW,mdiChatSleep as jW,mdiClipboardList as KW,mdiClock as GW,mdiCodeBraces as YW,mdiCog as ZW,mdiCommentAlert as XW,mdiCounter as QW,mdiDoorOpen as JW,mdiEye as e2,mdiFlash as t2,mdiFlower as i2,mdiFormatListBulleted as r2,mdiFormTextbox as o2,mdiForumOutline as n2,mdiGarageOpen as a2,mdiGate as s2,mdiGoogleAssistant as l2,mdiGoogleCirclesCommunities as c2,mdiHomeAccount as d2,mdiHomeAutomation as p2,mdiImage as u2,mdiImageFilterFrames as m2,mdiLedOn as h2,mdiLightbulb as f2,mdiMapMarkerRadius as g2,mdiMicrophoneMessage as b2,mdiMotionSensor as y2,mdiPalette as _2,mdiRadioTower as v2,mdiRayVertex as x2,mdiRemote as E2,mdiRobot as w2,mdiRobotMower as S2,mdiRobotVacuum as C2,mdiRoomService as T2,mdiScriptText as k2,mdiSpeakerMessage as I2,mdiStarFourPoints as D2,mdiThermometer as $2,mdiThermostat as A2,mdiTimerOutline as M2,mdiToggleSwitch as R2,mdiWater as L2,mdiWaterPercent as F2,mdiWeatherPartlyCloudy as O2,mdiWhiteBalanceSunny as z2,mdiWindowClosed as P2}from"@mdi/js";var oi,Sh,Qw,Jw,Eh,eS,wh,Ch,tS,Th=d(()=>{$n();ah();de();tn();Xt();fh();gh();_h();vh();an();xh();oi={entity:{},entity_component:{},services:{domains:{}},triggers:{domains:{}},conditions:{domains:{}}},Sh=async(i,n,e)=>yh(i,{type:"frontend/get_icons",category:n,integration:e}),Qw=async(i,n,e,t=!1)=>{if(!t&&e in oi.entity)return oi.entity[e];if(!Ii(i,e)||!Xl(n.haVersion,2024,2))return;let o=Sh(n,"entity",e).then(a=>a?.resources[e]);return oi.entity[e]=o,oi.entity[e]},Jw=async(i,n,e,t=!1)=>{if(__BACKWARDS_COMPAT__&&!Xl(i.haVersion,2024,2))return Promise.resolve().then(()=>_(y(),1)).then(o=>o.ENTITY_COMPONENT_ICONS).then(o=>o[e]);if(!t&&oi.entity_component.resources&&oi.entity_component.domains?.includes(e))return oi.entity_component.resources.then(o=>o[e]);if(Ii(n,e))return oi.entity_component.domains=[...n.components],oi.entity_component.resources=Sh(i,"entity_component").then(o=>o.resources),oi.entity_component.resources.then(o=>o[e])},Eh=new WeakMap,eS=(i,n)=>{let e=Eh.get(n);if(e||(e=Object.keys(n).map(Number).filter(o=>!isNaN(o)).sort((o,a)=>o-a),Eh.set(n,e)),e.length===0||i<e[0])return;let t=e[0];for(let o of e)if(i>=o)t=o;else break;return n[t.toString()]},wh=(i,n)=>{if(n)return i&&n.state?.[i]?n.state[i]:i!==void 0&&n.range&&!isNaN(Number(i))?eS(Number(i),n.range)??n.default:n.default},Ch=async(i,n,e,t,o)=>{let a=i?.[t.entity_id];if(a?.icon)return a.icon;let s=$e(t);return tS(n,e,s,t,o,a)},tS=async(i,n,e,t,o,a)=>{let s=a?.platform,l=a?.translation_key,c=t?.attributes.device_class,u=o??t?.state,m;if(l&&s){let f=await Qw(i,n,s);if(f){let h=f[e]?.[l];m=wh(u,h)}}if(!m&&t&&(m=hh(t,u)),!m){let f=await Jw(n,i,e);if(f){let h=c&&f[c]||f._;m=wh(u,h)}}return m}});var ec,tc,kh=d(()=>{ec=window;"customIconsets"in ec||(ec.customIconsets={});tc=ec.customIconsets});import{mdiStore as iS}from"@mdi/js";var ic,rS,rc,Ih=d(()=>{kh();ic=window;"customIcons"in ic||(ic.customIcons={});rS={getIcon:async()=>({path:iS})},rc=new Proxy(ic.customIcons,{get:(i,n)=>i[n]??(tc[n]?{getIcon:tc[n]}:void 0)??(n==="hacs"?rS:void 0)})});var Dh={};Ue(Dh,{default:()=>aS});import*as oS from"@mdi/js";var nS,aS,$h=d(()=>{nS=i=>i.replace(/([A-Z]|\d+)/g,"-$1").toLowerCase(),aS=Object.keys(oS).map(i=>({name:nS(i.slice(3)).slice(1),keywords:[]}))});import{LitElement as sS,css as lS,html as Mh}from"lit";import{customElement as cS,property as yi,query as dS,state as pS}from"lit/decorators.js";import Ah from"memoize-one";var un,Rh,Lh,uS,mS,hS,ze,Fh=d(()=>{He();v();mi();Ih();sr();pr();un=[],Rh=!1,Lh=(i,n)=>{let e=`${n}:${i.name}`,t=i.name,o=t.split("-"),a=i.keywords??[],s={iconName:t};return o.forEach((l,c)=>{s[`part${c}`]=l}),a.forEach((l,c)=>{s[`keyword${c}`]=l}),{id:e,primary:e,icon:e,search_labels:s,sorting_label:e}},uS=async()=>{Rh=!0;let i=o=>o.sort((a,s)=>ut(a.id,s.id)),e=(await Promise.resolve().then(()=>($h(),Dh))).default.map(o=>Lh(o,"mdi"));un=i([...e]);let t=await Promise.all(Object.keys(rc).map(mS));un=i([...e,...t.flat()])},mS=async i=>{try{let n=rc[i].getIconList;return typeof n!="function"?[]:(await n()).map(t=>Lh(t,i))}catch{return console.warn(`Unable to load icon list for ${i} iconset`),[]}},hS=i=>Mh`
  <ha-combo-box-item>
    <ha-icon .icon=${i.icon??i.id} slot="start"></ha-icon>
    ${i.icon??i.id}
  </ha-combo-box-item>
`,ze=class extends sS{constructor(){super(...arguments);this.disabled=!1;this.required=!1;this.invalid=!1;this._getIconPickerItems=()=>this._itemsWithSuggestions(un,this.suggestedIcons,this._localize);this._itemsWithSuggestions=Ah((e,t,o)=>{if(!t?.length)return e;let a=new Set(t);return[o("ui.components.icon_picker.suggested"),...t.map(s=>({id:s,primary:s,icon:s})),o("ui.components.icon_picker.all_icons"),...e.filter(s=>!a.has(s.id))]});this._filterIcons=Ah((e,t,o)=>{let a=e.toLowerCase().replace(/\s+/g,"-"),s=un.length?un:t;if(!a.length)return s;let l=[];for(let c of s){let m=(c.id.split(":")[1]||c.id).toLowerCase().split("-"),f=c.search_labels?Object.values(c.search_labels).filter(b=>b!==null).map(b=>b.toLowerCase()):[],h=c.id.toLowerCase();m.includes(a)?l.push({item:c,rank:1}):f.includes(a)?l.push({item:c,rank:2}):h.includes(a)?l.push({item:c,rank:3}):f.some(b=>b.includes(a))&&l.push({item:c,rank:4})}return l.sort((c,u)=>c.rank-u.rank).map(c=>c.item)})}updated(e){super.updated(e),(e.has("suggestedIcons")||e.has("_localize"))&&this._picker?.refreshItems()}render(){return Mh`
      <ha-generic-picker
        allow-custom-value
        no-sort
        .pinBlock=${this.value&&this.suggestedIcons?.includes(this.value)?"end":void 0}
        .getItems=${this._getIconPickerItems}
        .helper=${this.helper}
        .disabled=${this.disabled}
        .required=${this.required}
        .errorMessage=${this.errorMessage}
        .invalid=${this.invalid}
        .rowRenderer=${hS}
        .icon=${this._icon}
        .label=${this.label}
        .value=${this._value}
        .searchFn=${this._filterIcons}
        @value-changed=${this._valueChanged}
      >
        <slot name="start"></slot>
      </ha-generic-picker>
    `}firstUpdated(){Rh||uS().then(()=>{this._picker?.refreshItems()})}_valueChanged(e){e.stopPropagation(),this._setValue(e.detail.value)}_setValue(e){this.value=e,p(this,"value-changed",{value:this._value},{bubbles:!1,composed:!1})}get _icon(){return this.value?.length?this.value:this.placeholder}get _value(){return this.value||""}};ze.styles=lS`
    ha-generic-picker {
      width: 100%;
      display: block;
    }
  `,r([yi()],ze.prototype,"value",2),r([yi()],ze.prototype,"label",2),r([yi()],ze.prototype,"helper",2),r([yi()],ze.prototype,"placeholder",2),r([yi({attribute:"error-message"})],ze.prototype,"errorMessage",2),r([yi({type:Boolean})],ze.prototype,"disabled",2),r([yi({type:Boolean})],ze.prototype,"required",2),r([yi({type:Boolean})],ze.prototype,"invalid",2),r([yi({attribute:!1})],ze.prototype,"suggestedIcons",2),r([pS(),B()],ze.prototype,"_localize",2),r([dS("ha-generic-picker")],ze.prototype,"_picker",2),ze=r([cS("ha-icon-picker")],ze)});var zh={};Ue(zh,{HaIconSelector:()=>Pe});import{initialState as fS}from"@lit/task";import{html as Oh,LitElement as gS,nothing as bS}from"lit";import{customElement as yS,property as Er,state as Ba}from"lit/decorators.js";var Pe,Ph=d(()=>{L();nh();He();v();F();Th();Fh();Pe=class extends gS{constructor(){super(...arguments);this.disabled=!1;this.required=!0;this._placeholderTask=new Ha(this,{task:([e,t,o,a,s,l])=>e||t||!o||!a||!s||!l?fS:Ch(o,a.config,s.connection,l),args:()=>{let e=this._stateObj;return[this.selector.icon?.placeholder,e?.attributes.icon,this._entities,this._config,this._connection,e]}})}render(){let e=this._stateObj,t=this.selector.icon?.placeholder||e?.attributes.icon||e&&this._placeholderTask.value;return Oh`
      <ha-icon-picker
        .label=${this.label}
        .value=${this.value}
        .required=${this.required}
        .disabled=${this.disabled}
        .helper=${this.helper}
        .placeholder=${this.selector.icon?.placeholder??t}
        @value-changed=${this._valueChanged}
      >
        ${!t&&e?Oh`
                <ha-state-icon
                  slot="start"
                  .stateObj=${e}
                ></ha-state-icon>
              `:bS}
      </ha-icon-picker>
    `}_valueChanged(e){p(this,"value-changed",{value:e.detail.value})}};r([Er({attribute:!1})],Pe.prototype,"selector",2),r([Er()],Pe.prototype,"value",2),r([Er()],Pe.prototype,"label",2),r([Er()],Pe.prototype,"helper",2),r([Er({type:Boolean,reflect:!0})],Pe.prototype,"disabled",2),r([Er({type:Boolean})],Pe.prototype,"required",2),r([Er({attribute:!1})],Pe.prototype,"context",2),r([Ba(),cd({entityIdPath:["context","icon_entity"]})],Pe.prototype,"_stateObj",2),r([Ba(),g({context:To,subscribe:!0})],Pe.prototype,"_entities",2),r([Ba(),g({context:re,subscribe:!0})],Pe.prototype,"_config",2),r([Ba(),g({context:Ie,subscribe:!0})],Pe.prototype,"_connection",2),Pe=r([yS("ha-selector-icon")],Pe)});var Nh=d(()=>{});var Vh=d(()=>{});import{mdiAccountMusic as Uh,mdiAccountMusicOutline as vS,mdiAlbum as xS,mdiApplication as ES,mdiDramaMasks as wS,mdiFileMusic as SS,mdiFolder as CS,mdiGamepadVariant as TS,mdiImage as kS,mdiMovie as IS,mdiMusic as DS,mdiPause as kq,mdiPlay as Iq,mdiPlaylistMusic as $S,mdiPlayPause as Dq,mdiPodcast as AS,mdiPowerStandby as $q,mdiPowerOff as Aq,mdiPowerOn as Mq,mdiRepeat as Rq,mdiRepeatOff as Lq,mdiRepeatOnce as Fq,mdiShuffle as Oq,mdiShuffleDisabled as zq,mdiSkipNext as Pq,mdiSkipPrevious as Nq,mdiStop as Vq,mdiTelevisionClassic as Wa,mdiVideo as MS,mdiWeb as RS}from"@mdi/js";var Hh,Bh=d(()=>{Sa();Mr();pi();Nh();Vh();Hh={album:{icon:xS,layout:"grid"},app:{icon:ES,layout:"grid",show_list_images:!0},artist:{icon:Uh,layout:"grid",show_list_images:!0},channel:{icon:Wa,thumbnail_ratio:"portrait",layout:"grid",show_list_images:!0},composer:{icon:vS,layout:"grid",show_list_images:!0},contributing_artist:{icon:Uh,layout:"grid",show_list_images:!0},directory:{icon:CS,layout:"grid",show_list_images:!0},episode:{icon:Wa,layout:"grid",thumbnail_ratio:"portrait",show_list_images:!0},game:{icon:TS,layout:"grid",thumbnail_ratio:"portrait"},genre:{icon:wS,layout:"grid",show_list_images:!0},image:{icon:kS,layout:"grid",show_list_images:!0},movie:{icon:IS,thumbnail_ratio:"portrait",layout:"grid",show_list_images:!0},music:{icon:DS,show_list_images:!0},playlist:{icon:$S,layout:"grid",show_list_images:!0},podcast:{icon:AS,layout:"grid"},season:{icon:Wa,layout:"grid",thumbnail_ratio:"portrait",show_list_images:!0},track:{icon:SS},tv_show:{icon:Wa,layout:"grid",thumbnail_ratio:"portrait"},url:{icon:RS},video:{icon:MS,layout:"grid",show_list_images:!0}}});import{LitElement as LS,css as FS,html as OS,nothing as zS}from"lit";import{customElement as PS,property as NS,state as mn}from"lit/decorators.js";import{classMap as VS}from"lit/directives/class-map.js";var US,HS,BS,qa,ja,WS,qS,jS,KS,Dt,Wh=d(()=>{L();Di();F();ba();US=16,HS=i=>/\.svg(\?|#|$)/i.test(i)||i.startsWith("data:image/svg+xml"),BS=4,qa=0,ja=[],WS=i=>i.aborted?Promise.reject(i.reason):qa<BS?(qa++,Promise.resolve()):new Promise((n,e)=>{let t=()=>{i.removeEventListener("abort",o),qa++,n()},o=()=>{let a=ja.indexOf(t);a!==-1&&ja.splice(a,1),e(i.reason)};ja.push(t),i.addEventListener("abort",o,{once:!0})}),qS=()=>{qa--,ja.shift()?.()},jS=async(i,n,e)=>{await WS(e);try{return await(await i(n,{signal:e})).blob()}finally{qS()}},KS=(i,n,e,t,o)=>hr(i)?Promise.resolve(Jo({domain:hu(i),type:"icon",darkOptimized:n},e)):i.startsWith("/")?jS(t,i,o).then(a=>new Promise((s,l)=>{let c=new FileReader;c.onload=()=>s(typeof c.result=="string"?c.result:""),c.onerror=u=>l(u),c.readAsDataURL(a)})):Promise.resolve(i),Dt=class extends LS{constructor(){super(...arguments);this._small=!1;this._brand=!1}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.url&&!this._resolvedUrl&&this._resolve()}disconnectedCallback(){super.disconnectedCallback(),this._abortController&&(this._abortController.abort(),this._abortController=void 0,this._resolvedUrl=void 0)}willUpdate(e){super.willUpdate(e),(e.has("url")||this._brand&&(e.has("_darkMode")||e.has("_hassUrl")))&&this._resolve()}async _resolve(){if(this._abortController?.abort(),this._abortController=void 0,this._small=!1,this._brand=!!this.url&&hr(this.url),!this.url){this._resolvedUrl=void 0;return}let e=this.url,t=new AbortController;this._abortController=t;try{let o=await KS(e,this._darkMode,this._hassUrl,this._api.fetchWithAuth,t.signal);if(e!==this.url)return;this._resolvedUrl=o,this._probeSize(o)}catch{if(t.signal.aborted)return;e===this.url&&(this._resolvedUrl=void 0)}finally{this._abortController===t&&(this._abortController=void 0)}}_probeSize(e){if(this.url&&hr(this.url)||HS(e))return;let t=new Image;t.addEventListener("load",()=>{this._resolvedUrl===e&&t.naturalWidth>0&&t.naturalWidth<=US&&(this._small=!0)}),t.src=e}render(){return this._resolvedUrl?OS`
      <div
        class=${VS({image:!0,small:this._small,brand:this._brand})}
        style="background-image: url(${this._resolvedUrl})"
      ></div>
    `:zS}};Dt.styles=FS`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .image {
      width: 100%;
      height: 100%;
      background-size: var(--ha-media-browser-thumbnail-fit, contain);
      background-repeat: no-repeat;
      background-position: center;
    }
    .image.brand {
      background-size: 40%;
    }
    .image.small {
      image-rendering: pixelated;
    }
  `,r([NS()],Dt.prototype,"url",2),r([mn(),g({context:Ti,subscribe:!0}),xe({transformer:e=>e?.themes?.darkMode})],Dt.prototype,"_darkMode",2),r([mn(),g({context:re,subscribe:!0}),xe({transformer:e=>e?.auth?.data.hassUrl})],Dt.prototype,"_hassUrl",2),r([g({context:fe,subscribe:!0})],Dt.prototype,"_api",2),r([mn()],Dt.prototype,"_resolvedUrl",2),r([mn()],Dt.prototype,"_small",2),r([mn()],Dt.prototype,"_brand",2),Dt=r([PS("ha-media-browser-thumbnail")],Dt)});var oc=d(()=>{});var qh,lo,jh,co,Kh,Gh,Yh=d(()=>{qh="/api/image/serve/",lo="media-source://image_upload",jh=i=>{let n;if(i.startsWith(qh)){n=i.substring(qh.length);let e=n.indexOf("/");e>=0&&(n=n.substring(0,e))}else i.startsWith(lo)&&(n=i.substring(lo.length+1));return n},co=(i,n,e=!1)=>{if(!e&&!n)throw new Error("Size must be provided if original is false");return e?`/api/image/serve/${i}/original`:`/api/image/serve/${i}/${n}x${n}`},Kh=async(i,n,e)=>{let t=new FormData;t.append("file",e);let o=await i("/api/image/upload",{method:"POST",body:t});if(o.status===413)throw new Error(n("ui.common.upload_image_too_large",{name:e.name}));if(o.status!==200)throw new Error(n("ui.common.unknown_error"));return o.json()},Gh=async(i,n)=>{let e=await fetch(i(n));if(!e.ok)throw new Error(`Failed to fetch image: ${e.statusText?e.statusText:e.status}`);return e.blob()}});var GS,Zh,Xh=d(()=>{v();GS=()=>Promise.resolve().then(()=>_(y(),1)),Zh=(i,n)=>{p(i,"show-dialog",{dialogTag:"image-cropper-dialog",dialogImport:GS,dialogParams:n})}});var Qh,Jh=d(()=>{Qh=(i=0,n=2)=>{if(i===0)return"0 Bytes";let e=1024;n=n<0?0:n;let t=["Bytes","KB","MB","GB","TB","PB","EB","ZB","YB"],o=Math.floor(Math.log(i)/Math.log(e)),a=parseFloat((i/e**o).toFixed(n));return a>=e&&o<t.length-1&&(o++,a=parseFloat((i/e**o).toFixed(n))),`${a} ${t[o]}`}});import ef from"@home-assistant/webawesome/dist/components/progress-bar/progress-bar.js";import{css as YS}from"lit";import{customElement as ZS,property as XS}from"lit/decorators.js";var hn,tf=d(()=>{hn=class extends ef{constructor(){super(...arguments);this.loading=!1}static get styles(){return[ef.styles,YS`
        :host {
          --indicator-color: var(
            --ha-progress-bar-indicator-color,
            var(--ha-color-on-primary-normal)
          );
          --track-color: var(
            --ha-progress-bar-track-color,
            var(--ha-color-fill-neutral-normal-hover)
          );
          --track-height: var(--ha-progress-bar-track-height, 12px);
          --wa-transition-slow: var(--ha-animation-duration-slow);
          position: relative;
        }
        .progress-bar {
          border-radius: var(
            --ha-progress-bar-border-radius,
            var(--ha-border-radius-pill)
          );
        }
        .indicator {
          background: var(
            --ha-progress-bar-indicator-background,
            var(--indicator-color)
          );
        }
        :host([indeterminate]) .indicator {
          animation: wa-progress-indeterminate
            var(--ha-progress-bar-animation-duration, 2.5s) infinite
            cubic-bezier(0.37, 0, 0.63, 1);
        }
        @keyframes slide-highlight {
          0% {
            transform: translateX(-200%);
          }
          100% {
            transform: translateX(200%);
          }
        }
        :host([loading]:not([indeterminate])) .progress-bar::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            transparent 0%,
            oklch(from var(--indicator-color) 85% c h) 50%,
            transparent 100%
          );
          opacity: 0.5;
          animation: slide-highlight
            var(--ha-progress-bar-animation-duration, 2.5s) infinite
            cubic-bezier(0.37, 0, 0.63, 1);
          width: 50%;
        }
        :host::after {
          --width: var(
            --ha-progress-bar-indicator-highlight-width,
            calc(var(--track-height) * 2)
          );
          width: var(--width);
          height: var(
            --ha-progress-bar-indicator-highlight-height,
            calc(var(--track-height) * 2)
          );
          content: "";
          position: absolute;
          inset-inline-start: clamp(
            var(--width) / 2,
            var(--percentage, 0%),
            calc(100% - var(--width) / 2)
          );
          top: 50%;
          transform: translate(-50%, -50%);
          background-image: var(--ha-progress-bar-indicator-highlight-image);
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
          pointer-events: none;
          transition: inset-inline-start var(--wa-transition-slow, 200ms)
            var(--wa-transition-easing, ease);
        }
        :host([indeterminate])::after {
          display: none;
        }
      `]}};r([XS({type:Boolean,reflect:!0})],hn.prototype,"loading",2),hn=r([ZS("ha-progress-bar")],hn)});import{mdiDelete as rf,mdiFileUpload as nc}from"@mdi/js";import{LitElement as QS,css as JS,html as wr,nothing as eC}from"lit";import{customElement as tC,property as bt,query as iC,state as ac}from"lit/decorators.js";import{classMap as rC}from"lit/directives/class-map.js";var J,of=d(()=>{L();ge();He();Di();v();zl();F();Jh();ct();Xe();tf();J=class extends QS{constructor(){super(...arguments);this.multiple=!1;this.disabled=!1;this.uploading=!1;this.autoOpenFileDialog=!1;this._drag=!1}firstUpdated(e){super.firstUpdated(e),this.autoOpenFileDialog&&this._openFilePicker()}updated(e){super.updated(e),e.has("value")&&!this.value&&this._input&&(this._input.value="")}get _name(){return this.value===void 0?"":typeof this.value=="string"?this.value:(this.value instanceof FileList?Array.from(this.value):x(this.value)).map(t=>t.name).join(", ")}render(){return wr`
      ${this.uploading?wr`<div class="container">
              <div class="uploading">
                <span class="header"
                  >${this.uploadingLabel||(this.value?this._localize("ui.components.file-upload.uploading_name",{name:this._name}):this._localize("ui.components.file-upload.uploading"))}</span
                >
                ${this.progress?wr`<div class="progress">
                        ${this.progress}${this._locale&&$a(this._locale)}%
                      </div>`:eC}
              </div>
              <ha-progress-bar
                .indeterminate=${!this.progress}
                .value=${this.progress}
                loading
              ></ha-progress-bar>
            </div>`:wr`<label
              for=${this.value?"":"input"}
              class="container ${rC({dragged:this._drag,multiple:this.multiple,value:!!this.value})}"
              @drop=${this._handleDrop}
              @dragenter=${this._handleDragStart}
              @dragover=${this._handleDragStart}
              @dragleave=${this._handleDragEnd}
              @dragend=${this._handleDragEnd}
              >${this.value?typeof this.value=="string"?wr`<div class="row">
                        <div class="value" @click=${this._openFilePicker}>
                          <ha-svg-icon
                            .path=${this.icon||nc}
                          ></ha-svg-icon>
                          ${this.value}
                        </div>
                        <ha-icon-button
                          @click=${this._clearValue}
                          .label=${this.deleteLabel||this._localize("ui.common.delete")}
                          .path=${rf}
                        ></ha-icon-button>
                      </div>`:(this.value instanceof FileList?Array.from(this.value):x(this.value)).map(e=>wr`<div class="row">
                            <div class="value" @click=${this._openFilePicker}>
                              <ha-svg-icon
                                .path=${this.icon||nc}
                              ></ha-svg-icon>
                              ${e.name} - ${Qh(e.size)}
                            </div>
                            <ha-icon-button
                              @click=${this._clearValue}
                              .label=${this.deleteLabel||this._localize("ui.common.delete")}
                              .path=${rf}
                            ></ha-icon-button>
                          </div>`):wr`<ha-button
                        size="s"
                        appearance="filled"
                        @click=${this._openFilePicker}
                      >
                        <ha-svg-icon
                          slot="start"
                          .path=${this.icon||nc}
                        ></ha-svg-icon>
                        ${this.label||this._localize("ui.components.file-upload.label")}
                      </ha-button>
                      <span class="secondary"
                        >${this.secondary||this._localize("ui.components.file-upload.secondary")}</span
                      >
                      <span class="supports">${this.supports}</span>`}
              <input
                id="input"
                type="file"
                class="file"
                .accept=${this.accept}
                .multiple=${this.multiple}
                @change=${this._handleFilePicked}
            /></label>`}
    `}_openFilePicker(){this._input?.click()}_handleDrop(e){e.preventDefault(),e.stopPropagation(),e.dataTransfer?.files&&p(this,"file-picked",{files:this.multiple||e.dataTransfer.files.length===1?Array.from(e.dataTransfer.files):[e.dataTransfer.files[0]]}),this._drag=!1}_handleDragStart(e){e.preventDefault(),e.stopPropagation(),this._drag=!0}_handleDragEnd(e){e.preventDefault(),e.stopPropagation(),this._drag=!1}_handleFilePicked(e){e.target.files.length!==0&&(this.value=e.target.files,p(this,"file-picked",{files:e.target.files}))}_clearValue(e){e.preventDefault(),this._input.value="",this.value=void 0,p(this,"change"),p(this,"files-cleared")}};J.styles=JS`
    :host {
      display: block;
      height: 240px;
    }
    :host([disabled]) {
      pointer-events: none;
      color: var(--disabled-text-color);
    }
    .container {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      border: solid 1px
        var(--mdc-text-field-idle-line-color, rgba(0, 0, 0, 0.42));
      border-radius: var(--mdc-shape-small, var(--ha-border-radius-sm));
      height: 100%;
    }
    .row {
      display: flex;
      align-items: center;
    }
    label.container {
      border: dashed 1px
        var(--mdc-text-field-idle-line-color, rgba(0, 0, 0, 0.42));
      cursor: pointer;
    }
    .container .uploading {
      display: flex;
      flex-direction: column;
      width: 100%;
      align-items: flex-start;
      padding: 0 32px;
      box-sizing: border-box;
    }
    :host([disabled]) .container {
      border-color: var(--disabled-color);
    }
    label:hover,
    label.dragged {
      border-style: solid;
    }
    label.dragged {
      border-color: var(--primary-color);
    }
    .dragged:before {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background-color: var(--primary-color);
      content: "";
      opacity: var(--dark-divider-opacity);
      pointer-events: none;
      border-radius: var(--mdc-shape-small, 4px);
    }
    label.value {
      cursor: default;
    }
    label.value.multiple {
      justify-content: unset;
      overflow: auto;
    }
    .highlight {
      color: var(--primary-color);
    }
    ha-button {
      margin-bottom: 8px;
    }
    .supports {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
    }
    :host([disabled]) .secondary {
      color: var(--disabled-text-color);
    }
    input.file {
      display: none;
    }
    .value {
      cursor: pointer;
    }
    .value ha-svg-icon {
      margin-right: 8px;
      margin-inline-end: 8px;
      margin-inline-start: initial;
    }
    ha-button {
      --mdc-button-outline-color: var(--primary-color);
      --ha-icon-button-size: 24px;
    }
    ha-progress-bar {
      width: 100%;
      padding: 8px 32px;
      box-sizing: border-box;
    }
    .header {
      font-weight: var(--ha-font-weight-medium);
    }
    .progress {
      color: var(--secondary-text-color);
    }
    button.link {
      background: none;
      border: none;
      padding: 0;
      font-size: var(--ha-font-size-m);
      color: var(--primary-color);
      text-decoration: underline;
      cursor: pointer;
    }
  `,r([ac(),B()],J.prototype,"_localize",2),r([ac(),g({context:I,subscribe:!0}),xe({transformer:({locale:e})=>e})],J.prototype,"_locale",2),r([bt()],J.prototype,"accept",2),r([bt()],J.prototype,"icon",2),r([bt()],J.prototype,"label",2),r([bt()],J.prototype,"secondary",2),r([bt({attribute:"uploading-label"})],J.prototype,"uploadingLabel",2),r([bt({attribute:"delete-label"})],J.prototype,"deleteLabel",2),r([bt()],J.prototype,"supports",2),r([bt({type:Object})],J.prototype,"value",2),r([bt({type:Boolean})],J.prototype,"multiple",2),r([bt({type:Boolean,reflect:!0})],J.prototype,"disabled",2),r([bt({type:Boolean})],J.prototype,"uploading",2),r([bt({type:Number})],J.prototype,"progress",2),r([bt({type:Boolean,attribute:"auto-open-file-dialog"})],J.prototype,"autoOpenFileDialog",2),r([ac()],J.prototype,"_drag",2),r([iC("#input")],J.prototype,"_input",2),J=r([tC("ha-file-upload")],J)});import{mdiImagePlus as oC}from"@mdi/js";import{LitElement as nC,css as aC,html as Ka}from"lit";import{customElement as sC,property as $t,state as sc}from"lit/decorators.js";var ie,af=d(()=>{L();F();v();Jt();Yh();Jl();Xh();ct();of();oc();ie=class extends nC{constructor(){super(...arguments);this.value=null;this.crop=!1;this.selectMedia=!1;this.fullMedia=!1;this.original=!1;this.size=512;this._uploading=!1;this._chooseMedia=()=>{(void 0)(this,{action:"pick",entityId:"browser",accept:["image/*"],navigateIds:this.fullMedia?void 0:[{media_content_id:void 0,media_content_type:void 0},{media_content_id:lo,media_content_type:"app"}],minimumNavigateLevel:this.fullMedia?void 0:2,hideContentType:!0,contentIdHelper:this.contentIdHelper,mediaPickedCallback:async e=>{if(this.fullMedia){p(this,"media-picked",e);return}let t=jh(e.item.media_content_id);if(t)if(this.crop){let o=co(t,void 0,!0),a;try{a=await Gh(this._connection.hassUrl,o)}catch(c){(void 0)(this,{text:c.toString()});return}let s={type:e.item.media_content_type},l=new File([a],e.item.title,s);this._cropFile(l,t)}else this.value=co(t,this.size,this.original),p(this,"change")}})}}render(){if(!this.value){let e=this.secondary||(this.selectMedia?Ka`${this._i18n.localize("ui.components.picture-upload.secondary",{select_media:Ka`<button
                  class="link"
                  @click=${this._chooseMedia}
                >
                  ${this._i18n.localize("ui.components.picture-upload.select_media")}
                </button>`})}`:void 0);return Ka`
        <ha-file-upload
          .icon=${oC}
          .label=${this.label||this._i18n.localize("ui.components.picture-upload.label")}
          .secondary=${e}
          .supports=${this.supports||this._i18n.localize("ui.components.picture-upload.supported_formats")}
          .uploading=${this._uploading}
          .value=${this._pickedFile}
          @file-picked=${this._handleFilePicked}
          @change=${this._handleFileCleared}
          accept="image/png, image/jpeg, image/gif"
        ></ha-file-upload>
      `}return Ka`<div class="center-vertical">
      <div class="value">
        <img
          .src=${this.value}
          alt=${this.currentImageAltText||this._i18n.localize("ui.components.picture-upload.current_image_alt")}
        />
        <div>
          <ha-button
            appearance="plain"
            size="s"
            variant="danger"
            @click=${this._handleChangeClick}
          >
            ${this._i18n.localize("ui.components.picture-upload.clear_picture")}
          </ha-button>
        </div>
      </div>
    </div>`}_handleChangeClick(){this.value=null,p(this,"change")}async _handleFilePicked(e){let t=e.detail.files[0];this._pickedFile=t,this.crop?this._cropFile(t):this._uploadFile(t)}async _handleFileCleared(){this.value=null,this._pickedFile=void 0}async _cropFile(e,t){if(!["image/png","image/jpeg","image/gif"].includes(e.type)){this._pickedFile=void 0,(void 0)(this,{text:this._i18n.localize("ui.components.picture-upload.unsupported_format")});return}Zh(this,{file:e,options:this.cropOptions||{round:!1,aspectRatio:NaN},croppedCallback:o=>{t&&o===e?(this.value=co(t,this.size,this.original),p(this,"change")):this._uploadFile(o)},cancelCallback:()=>{this._pickedFile=void 0}})}async _uploadFile(e){if(!["image/png","image/jpeg","image/gif"].includes(e.type)){this._pickedFile=void 0,(void 0)(this,{text:this._i18n.localize("ui.components.picture-upload.unsupported_format")});return}this._uploading=!0,p(this,"uploading-changed",{uploading:!0});try{let t=await Kh(this._api.fetchWithAuth,this._i18n.localize,e);if(this.fullMedia){let o={media_content_id:`${lo}/${t.id}`,media_content_type:t.content_type,title:t.name,media_class:"image",can_play:!0,can_expand:!1,can_search:!1,thumbnail:co(t.id,256)};p(this,"media-picked",{item:o,navigateIds:[{},{media_content_type:"app",media_content_id:lo}]})}else this.value=co(t.id,this.size,this.original),p(this,"change")}catch(t){(void 0)(this,{text:t.toString()})}finally{this._uploading=!1,this._pickedFile=void 0,p(this,"uploading-changed",{uploading:!1})}}static get styles(){return[Wr,aC`
        :host {
          display: block;
          height: 240px;
        }
        ha-file-upload {
          height: 100%;
        }
        .center-vertical {
          display: flex;
          align-items: center;
          height: 100%;
        }
        .value {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        img {
          max-width: 100%;
          max-height: 200px;
          margin-bottom: 4px;
          border-radius: var(--file-upload-image-border-radius);
          transition: opacity 0.3s;
          opacity: var(--picture-opacity, 1);
        }
        img:hover {
          opacity: 1;
        }
      `]}};r([sc(),g({context:I,subscribe:!0})],ie.prototype,"_i18n",2),r([g({context:fe,subscribe:!0})],ie.prototype,"_api",2),r([g({context:Ie,subscribe:!0})],ie.prototype,"_connection",2),r([$t()],ie.prototype,"value",2),r([$t()],ie.prototype,"label",2),r([$t()],ie.prototype,"secondary",2),r([$t()],ie.prototype,"supports",2),r([$t({attribute:!1})],ie.prototype,"currentImageAltText",2),r([$t({type:Boolean})],ie.prototype,"crop",2),r([$t({type:Boolean,attribute:"select-media"})],ie.prototype,"selectMedia",2),r([$t({type:Boolean,attribute:"full-media"})],ie.prototype,"fullMedia",2),r([$t({attribute:!1})],ie.prototype,"contentIdHelper",2),r([$t({attribute:!1})],ie.prototype,"cropOptions",2),r([$t({type:Boolean})],ie.prototype,"original",2),r([$t({type:Number})],ie.prototype,"size",2),r([sc()],ie.prototype,"_uploading",2),r([sc()],ie.prototype,"_pickedFile",2),ie=r([sC("ha-picture-upload")],ie)});import{mdiDelete as lC,mdiPlayBox as cC,mdiPlus as dC}from"@mdi/js";import{css as pC,html as yt,LitElement as uC,nothing as Sr}from"lit";import{customElement as mC,property as _i}from"lit/decorators.js";import{classMap as hC}from"lit/directives/class-map.js";var fC,gC,bC,et,lf=d(()=>{v();Mr();Bh();$i();po();Wh();oc();ge();af();fC=[{name:"media_content_id",required:!1,selector:{text:{}}},{name:"media_content_type",required:!1,selector:{text:{}}}],gC=["media_player"],bC={},et=class extends uC{constructor(){super(...arguments);this.disabled=!1;this.required=!0;this.multiple=!1;this._computeLabelCallback=e=>this.hass.localize(`ui.components.selectors.media.${e.name}`);this._computeHelperCallback=e=>this.hass.localize(`ui.components.selectors.media.${e.name}_detail`)}get _hasAccept(){return!!this.selector?.media?.accept?.length}willUpdate(e){e.has("context")&&(this._hasAccept||(this._contextEntities=x(this.context?.filter_entity)))}render(){let e=this._getActiveEntityId(),t=e?this.hass.states[e]:void 0,o=!e||t&&wi(t,131072);if(this.selector.media?.image_upload&&!this.value)return yt`${this.label?yt`<label>${this.label}</label>`:Sr}
        <ha-picture-upload
          .value=${null}
          .contentIdHelper=${this.selector.media?.content_id_helper}
          select-media
          full-media
          @media-picked=${this._pictureUploadMediaPicked}
        ></ha-picture-upload>`;let a=this._hasAccept||this._contextEntities&&this._contextEntities.length<=1;return yt`
      ${a?Sr:yt`
              <ha-entity-picker
                .value=${e}
                .label=${this.label||this.hass.localize("ui.components.selectors.media.pick_media_player")}
                .disabled=${this.disabled}
                .helper=${this.helper}
                .required=${this.required}
                .hideClearIcon=${!!this._contextEntities}
                .includeDomains=${gC}
                .includeEntities=${this._contextEntities}
                .allowCustomEntity=${!this._contextEntities}
                @value-changed=${this._entityChanged}
              ></ha-entity-picker>
            `}
      ${o?yt`${this.label?yt`<label>${this.label}</label>`:Sr}
              <ha-card
                outlined
                tabindex="0"
                role="button"
                aria-label=${this.value?.media_content_id?this.value.metadata?.title||this.value.media_content_id:this.hass.localize("ui.components.selectors.media.pick_media")}
                @click=${this._pickMedia}
                @keydown=${this._handleKeyDown}
                class=${this.disabled||!e&&!this._hasAccept?"disabled":""}
              >
                <div class="content-container">
                  <div class="thumbnail">
                    ${this.value?.metadata?.thumbnail?yt`
                            <div
                              class="${hC({"centered-image":!!this.value.metadata.media_class&&["app","directory"].includes(this.value.metadata.media_class)})}
                          image"
                            >
                              <ha-media-browser-thumbnail
                                .url=${this.value.metadata.thumbnail}
                              ></ha-media-browser-thumbnail>
                            </div>
                          `:yt`
                            <div class="icon-holder image">
                              <ha-svg-icon
                                class="folder"
                                .path=${this.value?.media_content_id?this.value?.metadata?.media_class?Hh[this.value.metadata.media_class==="directory"?this.value.metadata.children_media_class||this.value.metadata.media_class:this.value.metadata.media_class].icon:cC:dC}
                              ></ha-svg-icon>
                            </div>
                          `}
                  </div>
                  <div class="title">
                    ${this.value?.media_content_id?this.value.metadata?.title||this.value.media_content_id:this.hass.localize("ui.components.selectors.media.pick_media")}
                  </div>
                  ${!this.multiple||!this.value?Sr:yt`
                          <div class="delete">
                            <ha-icon-button
                              .label=${this.hass.localize("ui.common.delete")}
                              .path=${lC}
                              @click=${this._clearValue}
                            ></ha-icon-button>
                          </div>
                        `}
                </div>
              </ha-card>
              ${this.selector.media?.image_upload?yt`<div>
                      <ha-button
                        appearance="plain"
                        size="s"
                        variant="danger"
                        @click=${this._clearValue}
                      >
                        ${this.hass.localize("ui.components.picture-upload.clear_picture")}
                      </ha-button>
                    </div>`:Sr}`:yt`
              ${this.label?yt`<label>${this.label}</label>`:Sr}
              <ha-alert>
                ${this.hass.localize("ui.components.selectors.media.browse_not_supported")}
              </ha-alert>
              <ha-form
                .hass=${this.hass}
                .data=${this.value||bC}
                .schema=${fC}
                .computeLabel=${this._computeLabelCallback}
                .computeHelper=${this._computeHelperCallback}
              ></ha-form>
            `}
      ${a&&this.helper?yt`<ha-input-helper-text>${this.helper}</ha-input-helper-text>`:Sr}
    `}_entityChanged(e){e.stopPropagation(),!this._hasAccept&&this.context?.filter_entity?p(this,"value-changed",{value:{media_content_id:"",media_content_type:"",metadata:{browse_entity_id:e.detail.value}}}):p(this,"value-changed",{value:{entity_id:e.detail.value,media_content_id:"",media_content_type:""}})}_pickMedia(){(void 0)(this,{action:"pick",entityId:this._getActiveEntityId(),navigateIds:this.value?.metadata?.navigateIds,accept:this.selector.media?.accept,defaultId:this.value?.media_content_id,defaultType:this.value?.media_content_type,hideContentType:this.selector.media?.hide_content_type,contentIdHelper:this.selector.media?.content_id_helper,mediaPickedCallback:e=>{p(this,"value-changed",{value:{...this.value,media_content_id:e.item.media_content_id,media_content_type:e.item.media_content_type,metadata:{title:e.item.title,thumbnail:e.item.thumbnail,media_class:e.item.media_class,children_media_class:e.item.children_media_class,navigateIds:e.navigateIds?.map(t=>({media_content_type:t.media_content_type,media_content_id:t.media_content_id})),...!this._hasAccept&&this.context?.filter_entity?{browse_entity_id:this._getActiveEntityId()}:{}}}})}})}_getActiveEntityId(){let e=this.value?.metadata?.browse_entity_id;return this.value?.entity_id||e&&this._contextEntities?.includes(e)&&e||this._contextEntities?.[0]}_handleKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this._pickMedia())}_pictureUploadMediaPicked(e){let t=e.detail;p(this,"value-changed",{value:{...this.value,media_content_id:t.item.media_content_id,media_content_type:t.item.media_content_type,metadata:{title:t.item.title,thumbnail:t.item.thumbnail,media_class:t.item.media_class,children_media_class:t.item.children_media_class,navigateIds:t.navigateIds?.map(o=>({media_content_type:o.media_content_type,media_content_id:o.media_content_id}))}}})}_clearValue(e){e.stopPropagation(),p(this,"value-changed",{value:void 0})}};et.styles=pC`
    ha-entity-picker {
      display: block;
      margin-bottom: 16px;
    }
    ha-alert {
      display: block;
      margin-bottom: 16px;
    }
    ha-card {
      position: relative;
      width: 100%;
      box-sizing: border-box;
      cursor: pointer;
      transition: background-color 180ms ease-in-out;
      min-height: 56px;
      margin-bottom: var(--ha-space-1);
    }
    ha-card:hover:not(.disabled),
    ha-card:focus:not(.disabled) {
      background-color: var(--state-icon-hover-color, rgba(0, 0, 0, 0.04));
    }
    ha-card:focus {
      outline: none;
    }
    ha-card.disabled {
      pointer-events: none;
      color: var(--disabled-text-color);
    }
    .content-container {
      display: flex;
      align-items: center;
      padding: 8px;
      gap: var(--ha-space-3);
    }
    ha-card .thumbnail {
      width: 40px;
      height: 40px;
      flex-shrink: 0;
      position: relative;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-md);
      overflow: hidden;
    }
    ha-card .image {
      border-radius: var(--ha-border-radius-md);
    }
    .folder {
      --mdc-icon-size: 24px;
    }
    .title {
      font-size: var(--ha-font-size-m);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      line-height: 1.4;
      flex: 1;
      min-width: 0;
    }
    .image {
      position: absolute;
      top: 0;
      right: 0;
      left: 0;
      bottom: 0;
      --ha-media-browser-thumbnail-fit: cover;
    }
    .centered-image {
      margin: 4px;
      --ha-media-browser-thumbnail-fit: contain;
    }
    .icon-holder {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;
    }
  `,r([_i({attribute:!1})],et.prototype,"hass",2),r([_i({attribute:!1})],et.prototype,"selector",2),r([_i({attribute:!1})],et.prototype,"value",2),r([_i()],et.prototype,"label",2),r([_i()],et.prototype,"helper",2),r([_i({type:Boolean,reflect:!0})],et.prototype,"disabled",2),r([_i({type:Boolean,reflect:!0})],et.prototype,"required",2),r([_i({type:Boolean})],et.prototype,"multiple",2),r([_i({attribute:!1})],et.prototype,"context",2),et=r([mC("ha-media-item-picker")],et)});var df={};Ue(df,{HaMediaSelector:()=>_t});import{html as cf,LitElement as yC}from"lit";import{customElement as _C,property as Zi}from"lit/decorators.js";var _t,pf=d(()=>{lf();ge();v();_t=class extends yC{constructor(){super(...arguments);this.disabled=!1;this.required=!0;this._multiValueChanged=e=>{e.stopPropagation();let t=e.currentTarget;if(!t)return;let o=t.idx,a;o!==void 0&&(!this.value||!Array.isArray(this.value)?a=e.detail.value?[e.detail.value]:void 0:(a=[...this.value],e.detail.value?o>this.value.length?a.push(e.detail.value):a[o]=e.detail.value:(a.splice(o,1),a.length===0&&(a=void 0))),p(this,"value-changed",{value:a}))}}_renderPicker(e,t,o,a){return cf`<ha-media-item-picker
      .hass=${this.hass}
      .context=${this.context}
      .selector=${this.selector}
      .value=${t}
      .label=${o==null?this.label:void 0}
      .helper=${e}
      .disabled=${this.disabled}
      .required=${this.required}
      .multiple=${o!=null}
      @value-changed=${a}
      .idx=${o}
    ></ha-media-item-picker>`}render(){if(this.selector.media?.multiple){let e=x(this.value),t=this.label?[cf`<label>${this.label}</label>`]:[];return e&&t.push(...e.map((o,a)=>this._renderPicker(void 0,o,a,this._multiValueChanged))),t.push(this._renderPicker(this.helper,void 0,e?.length||0,this._multiValueChanged)),t}return this._renderPicker(this.helper,Array.isArray(this.value)?this.value[0]:this.value)}};r([Zi({attribute:!1})],_t.prototype,"hass",2),r([Zi({attribute:!1})],_t.prototype,"selector",2),r([Zi({attribute:!1})],_t.prototype,"value",2),r([Zi()],_t.prototype,"label",2),r([Zi()],_t.prototype,"helper",2),r([Zi({type:Boolean,reflect:!0})],_t.prototype,"disabled",2),r([Zi({type:Boolean,reflect:!0})],_t.prototype,"required",2),r([Zi({attribute:!1})],_t.prototype,"context",2),_t=r([_C("ha-selector-media")],_t)});import{mdiInvertColorsOff as uf,mdiPalette as mf}from"@mdi/js";import{html as At,LitElement as vC,nothing as xC}from"lit";import{customElement as EC,property as vi,state as wC}from"lit/decorators.js";import{styleMap as SC}from"lit/directives/style-map.js";import hf from"memoize-one";var tt,ff=d(()=>{L();wa();v();F();sr();pr();ee();tt=class extends vC{constructor(){super(...arguments);this.includeState=!1;this.includeNone=!1;this.disabled=!1;this._extraOptionsColorMap=hf(e=>{if(!e)return;let t=new Map;for(let o of e)o.display_color&&t.set(o.value,o.display_color);return t.size>0?t:void 0});this.required=!1;this._getAdditionalItems=e=>!e||e.trim()===""?[]:this._getColors(this.includeNone,this.includeState,this.extraOptions,this.defaultColor,this.value).find(a=>a.id===e)?[]:[{id:e,primary:this._i18n?.localize?.("ui.components.color-picker.custom_color")||"Custom color",secondary:e}];this._getItems=()=>this._getColors(this.includeNone,this.includeState,this.extraOptions,this.defaultColor,this.value);this._getColors=hf((e,t,o,a,s)=>{let l=[],c=this._i18n?.localize?.("ui.components.color-picker.default")||"Default",u=(h,b)=>b&&c?`${h} (${c})`:h;if(e){let h=this._i18n?.localize?.("ui.components.color-picker.none")||"None";l.push({id:"none",primary:u(h,a==="none"),icon_path:uf})}if(t){let h=this._i18n?.localize?.("ui.components.color-picker.state")||"State";l.push({id:"state",primary:u(h,a==="state"),icon_path:mf})}o&&o.forEach(h=>{l.push({id:h.value,primary:u(h.label,a===h.value),...h.icon?{icon:h.icon}:{}})}),Array.from(rn).forEach(h=>{let b=this._i18n?.localize?.(`ui.components.color-picker.colors.${h}`)||h;l.push({id:h,primary:u(b,a===h)})});let m=new Set(l.map(h=>h.id));return s&&s.length>0&&!m.has(s)&&l.push({id:s,primary:s}),l});this._rowRenderer=e=>At`
    <ha-combo-box-item>
      ${this._renderItemIcon(e)}
      <span slot="headline">${e.primary}</span>
      ${e.secondary?At`<span slot="supporting-text">${e.secondary}</span>`:xC}
    </ha-combo-box-item>
  `;this._valueRenderer=e=>{if(e==="none")return At`
        <ha-svg-icon slot="start" .path=${uf}></ha-svg-icon>
        <span slot="headline">
          ${this._i18n?.localize?.("ui.components.color-picker.none")||"None"}
        </span>
      `;if(e==="state")return At`
        <ha-svg-icon slot="start" .path=${mf}></ha-svg-icon>
        <span slot="headline">
          ${this._i18n?.localize?.("ui.components.color-picker.state")||"State"}
        </span>
      `;let t=this.extraOptions?.find(l=>l.value===e),o=t?.label||this._i18n?.localize?.(`ui.components.color-picker.colors.${e}`)||e,a=this._extraOptionsColorMap(this.extraOptions)?.get(e)??e,s=t?.icon?At`<ha-icon slot="start" .icon=${t.icon}></ha-icon>`:At`<span slot="start">${this._renderColorCircle(a)}</span>`;return At`
      ${s}
      <span slot="headline">${o}</span>
    `}}render(){let e=this.value??this.defaultColor??"";return At`
      <ha-generic-picker
        .disabled=${this.disabled}
        .required=${this.required}
        .hideClearIcon=${!this.value&&!!this.defaultColor}
        .label=${this.label}
        .helper=${this.helper}
        .value=${e}
        .getItems=${this._getItems}
        .rowRenderer=${this._rowRenderer}
        .valueRenderer=${this._valueRenderer}
        @value-changed=${this._valueChanged}
        .notFoundLabel=${this._i18n?.localize?.("ui.components.color-picker.no_colors_found")}
        .getAdditionalItems=${this._getAdditionalItems}
      >
      </ha-generic-picker>
    `}_renderItemIcon(e){if(e.icon_path)return At`<ha-svg-icon
        slot="start"
        .path=${e.icon_path}
      ></ha-svg-icon>`;if(e.icon)return At`<ha-icon slot="start" .icon=${e.icon}></ha-icon>`;let t=this._extraOptionsColorMap(this.extraOptions)?.get(e.id)??e.id;return At`<span slot="start">${this._renderColorCircle(t)}</span>`}_renderColorCircle(e){return At`
      <span
        style=${SC({"--circle-color":Ea(e),display:"block","background-color":"var(--circle-color, var(--divider-color))",border:"1px solid var(--outline-color)","border-radius":"var(--ha-border-radius-pill)",width:"20px",height:"20px","box-sizing":"border-box"})}
      ></span>
    `}_valueChanged(e){e.stopPropagation();let t=e.detail.value,o=t&&t===this.defaultColor?void 0:t??void 0;this.value=o,p(this,"value-changed",{value:this.value})}};r([vi()],tt.prototype,"label",2),r([vi()],tt.prototype,"helper",2),r([vi()],tt.prototype,"value",2),r([vi({type:String,attribute:"default_color"})],tt.prototype,"defaultColor",2),r([vi({type:Boolean,attribute:"include_state"})],tt.prototype,"includeState",2),r([vi({type:Boolean,attribute:"include_none"})],tt.prototype,"includeNone",2),r([vi({attribute:!1})],tt.prototype,"extraOptions",2),r([vi({type:Boolean})],tt.prototype,"disabled",2),r([vi({type:Boolean})],tt.prototype,"required",2),r([wC(),g({context:I,subscribe:!0})],tt.prototype,"_i18n",2),tt=r([EC("ha-color-picker")],tt)});var gf={};Ue(gf,{HaSelectorUiColor:()=>ni});import{html as CC,LitElement as TC}from"lit";import{customElement as kC,property as gn}from"lit/decorators.js";var ni,bf=d(()=>{v();ff();ni=class extends TC{constructor(){super(...arguments);this.disabled=!1}render(){return CC`
      <ha-color-picker
        .label=${this.label}
        .value=${this.value}
        .helper=${this.helper}
        .disabled=${this.disabled}
        .includeNone=${this.selector.ui_color?.include_none}
        .includeState=${this.selector.ui_color?.include_state}
        .defaultColor=${this.selector.ui_color?.default_color}
        .extraOptions=${this.selector.ui_color?.extra_options}
        @value-changed=${this._valueChanged}
      ></ha-color-picker>
    `}_valueChanged(e){e.stopPropagation(),p(this,"value-changed",{value:e.detail.value})}};r([gn({attribute:!1})],ni.prototype,"selector",2),r([gn()],ni.prototype,"value",2),r([gn()],ni.prototype,"label",2),r([gn()],ni.prototype,"helper",2),r([gn({type:Boolean})],ni.prototype,"disabled",2),ni=r([kC("ha-selector-ui_color")],ni)});import{html as IC,LitElement as DC}from"lit";import{customElement as $C,property as Mt,query as AC}from"lit/decorators.js";import MC from"memoize-one";var RC,yf,Te,_f=d(()=>{Mo();Ur();RC={action:()=>Promise.resolve().then(()=>_(y(),1)),addon:()=>Promise.resolve().then(()=>_(y(),1)),automation_behavior:()=>Promise.resolve().then(()=>_(y(),1)),app:()=>Promise.resolve().then(()=>_(y(),1)),area:()=>Promise.resolve().then(()=>_(y(),1)),areas_display:()=>Promise.resolve().then(()=>_(y(),1)),attribute:()=>Promise.resolve().then(()=>(Yp(),Gp)),assist_pipeline:()=>Promise.resolve().then(()=>_(y(),1)),boolean:()=>Promise.resolve().then(()=>(iu(),tu)),choose:()=>Promise.resolve().then(()=>_(y(),1)),color_rgb:()=>Promise.resolve().then(()=>_(y(),1)),condition:()=>Promise.resolve().then(()=>_(y(),1)),config_entry:()=>Promise.resolve().then(()=>_(y(),1)),conversation_agent:()=>Promise.resolve().then(()=>_(y(),1)),constant:()=>Promise.resolve().then(()=>_(y(),1)),country:()=>Promise.resolve().then(()=>_(y(),1)),date:()=>Promise.resolve().then(()=>_(y(),1)),datetime:()=>Promise.resolve().then(()=>_(y(),1)),device:()=>Promise.resolve().then(()=>(Eu(),xu)),device_class:()=>Promise.resolve().then(()=>_(y(),1)),duration:()=>Promise.resolve().then(()=>_(y(),1)),entity:()=>Promise.resolve().then(()=>(nm(),om)),entity_name:()=>Promise.resolve().then(()=>_(y(),1)),statistic:()=>Promise.resolve().then(()=>_(y(),1)),file:()=>Promise.resolve().then(()=>_(y(),1)),floor:()=>Promise.resolve().then(()=>_(y(),1)),label:()=>Promise.resolve().then(()=>_(y(),1)),language:()=>Promise.resolve().then(()=>_(y(),1)),navigation:()=>Promise.resolve().then(()=>_(y(),1)),number:()=>Promise.resolve().then(()=>(dm(),cm)),numeric_threshold:()=>Promise.resolve().then(()=>_(y(),1)),object:()=>Promise.resolve().then(()=>(zm(),Om)),period:()=>Promise.resolve().then(()=>_(y(),1)),qr_code:()=>Promise.resolve().then(()=>_(y(),1)),select:()=>Promise.resolve().then(()=>(Gm(),Km)),selector:()=>Promise.resolve().then(()=>_(y(),1)),serial_port:()=>Promise.resolve().then(()=>_(y(),1)),state:()=>Promise.resolve().then(()=>_(y(),1)),state_class:()=>Promise.resolve().then(()=>_(y(),1)),backup_location:()=>Promise.resolve().then(()=>_(y(),1)),stt:()=>Promise.resolve().then(()=>_(y(),1)),target:()=>Promise.resolve().then(()=>_(y(),1)),template:()=>Promise.resolve().then(()=>_(y(),1)),text:()=>Promise.resolve().then(()=>(oh(),rh)),time:()=>Promise.resolve().then(()=>_(y(),1)),icon:()=>Promise.resolve().then(()=>(Ph(),zh)),media:()=>Promise.resolve().then(()=>(pf(),df)),theme:()=>Promise.resolve().then(()=>_(y(),1)),timezone:()=>Promise.resolve().then(()=>_(y(),1)),button_toggle:()=>Promise.resolve().then(()=>_(y(),1)),trigger:()=>Promise.resolve().then(()=>_(y(),1)),tts:()=>Promise.resolve().then(()=>_(y(),1)),tts_voice:()=>Promise.resolve().then(()=>_(y(),1)),location:()=>Promise.resolve().then(()=>_(y(),1)),color_temp:()=>Promise.resolve().then(()=>_(y(),1)),ui_action:()=>Promise.resolve().then(()=>_(y(),1)),ui_clock_date_format:()=>Promise.resolve().then(()=>_(y(),1)),ui_color:()=>Promise.resolve().then(()=>(bf(),gf)),ui_state_content:()=>Promise.resolve().then(()=>_(y(),1)),ui_time_format:()=>Promise.resolve().then(()=>_(y(),1)),unit_of_measurement:()=>Promise.resolve().then(()=>_(y(),1))},yf=new Set(["ui-action","ui-color"]),Te=class extends DC{constructor(){super(...arguments);this.narrow=!1;this.disabled=!1;this.required=!0;this._handleLegacySelector=MC(e=>{if("entity"in e)return Hd(e);if("device"in e)return Bd(e);let t=Object.keys(this.selector)[0];return yf.has(t)?{[t.replace("-","_")]:e[t]}:e})}reportValidity(){return this._selectorElement&&"reportValidity"in this._selectorElement&&typeof this._selectorElement.reportValidity=="function"?this._selectorElement?.reportValidity()??!0:this.required?this.value!==void 0&&this.value!==null&&this.value!=="":!0}async focus(){await this.updateComplete,this._selectorElement?.focus()}get _type(){let e=Object.keys(this.selector)[0];return yf.has(e)?e.replace("-","_"):e}willUpdate(e){e.has("selector")&&this.selector&&RC[this._type]?.()}render(){return IC`
      ${ui(`ha-selector-${this._type}`,{hass:this.hass,narrow:this.narrow,name:this.name,selector:this._handleLegacySelector(this.selector),value:this.value,label:this.label,placeholder:this.placeholder,disabled:this.disabled,required:this.required,helper:this.helper,context:this.context,localizeValue:this.localizeValue,id:"selector"})}
    `}};r([Mt({attribute:!1})],Te.prototype,"hass",2),r([Mt({type:Boolean})],Te.prototype,"narrow",2),r([Mt()],Te.prototype,"name",2),r([Mt({attribute:!1})],Te.prototype,"selector",2),r([Mt()],Te.prototype,"value",2),r([Mt()],Te.prototype,"label",2),r([Mt()],Te.prototype,"helper",2),r([Mt({attribute:!1})],Te.prototype,"localizeValue",2),r([Mt()],Te.prototype,"placeholder",2),r([Mt({type:Boolean})],Te.prototype,"disabled",2),r([Mt({type:Boolean})],Te.prototype,"required",2),r([Mt({attribute:!1})],Te.prototype,"context",2),r([AC("#selector",!0)],Te.prototype,"_selectorElement",2),Te=r([$C("ha-selector")],Te)});var vf,LC,Ga,FC,xf,OC,lc,Ef=d(()=>{ge();vf=i=>i==null||i==="",LC=(i,n)=>{let e=n?.[i.field];switch(i.operator??"eq"){case"eq":return e===i.value;case"not_eq":return e!==i.value;case"in":return Array.isArray(i.value)&&i.value.includes(e);case"not_in":return Array.isArray(i.value)&&!i.value.includes(e);case"exists":return!vf(e);case"not_exists":return vf(e);default:return!1}},Ga=(i,n)=>{if("condition"in i)switch(i.condition){case"and":return i.conditions.every(e=>Ga(e,n));case"or":return i.conditions.some(e=>Ga(e,n));case"not":return!i.conditions.some(e=>Ga(e,n));default:return!1}return LC(i,n)},FC=(i,n)=>i===void 0||i===!0?!0:i===!1?!1:(Array.isArray(i)?i:[i]).every(t=>Ga(t,n)),xf=i=>i===void 0||typeof i=="boolean"?[]:x(i).flatMap(n=>"condition"in n?n.conditions.flatMap(e=>xf(e)):[n.field]),OC=(i,n)=>{let e=new Map(i),t={...n??{}},o=new Set,a=new Set,s=l=>{if(a.has(l)||!e.has(l))return;a.add(l);let c=e.get(l);xf(c).forEach(s),FC(c,t)||(o.add(l),delete t[l])};return i.forEach(([l])=>s(l)),o},lc=(i,n)=>OC(i.map(e=>[e.name,e.visible]),n)});import{mdiChevronDown as zC}from"@mdi/js";import{css as PC,html as cc,LitElement as NC,nothing as dc}from"lit";import{customElement as VC,property as uo,query as UC,state as HC}from"lit/decorators.js";import{classMap as Ya}from"lit/directives/class-map.js";var vt,wf=d(()=>{v();Lr();ee();vt=class extends NC{constructor(){super(...arguments);this.expanded=!1;this.outlined=!1;this.leftChevron=!1;this.noCollapse=!1;this._showContent=this.expanded}render(){let e=this.noCollapse?dc:cc`
          <ha-svg-icon
            .path=${zC}
            class="summary-icon ${Ya({expanded:this.expanded})}"
          ></ha-svg-icon>
        `;return cc`
      <div class="top ${Ya({expanded:this.expanded})}">
        <div
          id="summary"
          class=${Ya({noCollapse:this.noCollapse})}
          @click=${this._toggleContainer}
          @keydown=${this._toggleContainer}
          @focus=${this._focusChanged}
          @blur=${this._focusChanged}
          role="button"
          tabindex=${this.noCollapse?-1:0}
          aria-expanded=${this.expanded}
          aria-controls="sect1"
          part="summary"
        >
          ${this.leftChevron?e:dc}
          <slot name="leading-icon"></slot>
          <slot name="header">
            <div class="header">
              ${this.header}
              <slot class="secondary" name="secondary">${this.secondary}</slot>
            </div>
          </slot>
          <slot name="event"></slot>
          ${this.leftChevron?dc:e}
          <slot name="icons"></slot>
        </div>
      </div>
      <div
        class="container ${Ya({expanded:this.expanded})}"
        @transitionend=${this._handleTransitionEnd}
        role="region"
        aria-labelledby="summary"
        aria-hidden=${!this.expanded}
        tabindex="-1"
      >
        ${this._showContent?cc`<slot></slot>`:""}
      </div>
    `}willUpdate(e){super.willUpdate(e),e.has("expanded")&&(this._showContent=this.expanded,setTimeout(()=>{this._container.style.overflow=this.expanded?"initial":"hidden"},300))}_handleTransitionEnd(){this._container.style.removeProperty("height"),this._container.style.overflow=this.expanded?"initial":"hidden",this._showContent=this.expanded}async _toggleContainer(e){if(e.defaultPrevented||e.type==="keydown"&&e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),this.noCollapse))return;let t=!this.expanded;p(this,"expanded-will-change",{expanded:t}),this._container.style.overflow="hidden",t&&(this._showContent=!0,await Gt());let o=this._container.scrollHeight;this._container.style.height=`${o}px`,t||setTimeout(()=>{this._container.style.height="0px"},0),this.expanded=t,p(this,"expanded-changed",{expanded:this.expanded})}_focusChanged(e){this.noCollapse||this.shadowRoot.querySelector(".top").classList.toggle("focused",e.type==="focus")}};vt.styles=PC`
    :host {
      display: block;
    }

    .top {
      display: flex;
      align-items: center;
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
    }

    .top.expanded {
      border-bottom-left-radius: 0px;
      border-bottom-right-radius: 0px;
    }

    .top.focused {
      background: var(--input-fill-color);
    }

    :host([outlined]) {
      box-shadow: none;
      border-width: 1px;
      border-style: solid;
      border-color: var(--outline-color);
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
    }

    .summary-icon {
      transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1);
      direction: var(--direction);
      margin-left: 8px;
      margin-inline-start: 8px;
      margin-inline-end: initial;
      border-radius: var(--ha-border-radius-circle);
    }

    #summary:focus-visible ha-svg-icon.summary-icon {
      background-color: var(--ha-color-fill-neutral-normal-active);
    }

    :host([left-chevron]) .summary-icon,
    ::slotted([slot="leading-icon"]) {
      margin-left: 0;
      margin-right: 8px;
      margin-inline-start: 0;
      margin-inline-end: 8px;
    }

    #summary {
      flex: 1;
      display: flex;
      padding: var(--expansion-panel-summary-padding, 0 8px);
      min-height: 48px;
      align-items: center;
      cursor: pointer;
      overflow: hidden;
      font-weight: var(--ha-font-weight-medium);
      outline: none;
    }
    #summary.noCollapse {
      cursor: default;
    }

    .summary-icon.expanded {
      transform: rotate(180deg);
    }

    .header,
    ::slotted([slot="header"]) {
      flex: 1;
      overflow-wrap: anywhere;
      color: var(--primary-text-color);
    }

    .container {
      padding: var(--expansion-panel-content-padding, 0 8px);
      overflow: hidden;
      transition: height 300ms cubic-bezier(0.4, 0, 0.2, 1);
      height: 0px;
    }

    .container.expanded {
      height: auto;
    }

    .secondary {
      display: block;
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
    }
  `,r([uo({type:Boolean,reflect:!0})],vt.prototype,"expanded",2),r([uo({type:Boolean,reflect:!0})],vt.prototype,"outlined",2),r([uo({attribute:"left-chevron",type:Boolean,reflect:!0})],vt.prototype,"leftChevron",2),r([uo({attribute:"no-collapse",type:Boolean,reflect:!0})],vt.prototype,"noCollapse",2),r([uo()],vt.prototype,"header",2),r([uo()],vt.prototype,"secondary",2),r([HC()],vt.prototype,"_showContent",2),r([UC(".container")],vt.prototype,"_container",2),vt=r([VC("ha-expansion-panel")],vt)});var Cf={};Ue(Cf,{HaFormExpandable:()=>it});import{css as BC,html as Za,LitElement as WC,nothing as Sf}from"lit";import{customElement as qC,property as Cr,query as jC}from"lit/decorators.js";var it,Tf=d(()=>{wf();po();it=class extends WC{constructor(){super(...arguments);this.disabled=!1;this._computeLabel=(e,t,o)=>this.computeLabel?this.computeLabel(e,t,{...o,path:[...o?.path||[],this.schema.name]}):this.computeLabel;this._computeHelper=(e,t)=>this.computeHelper?this.computeHelper(e,{...t,path:[...t?.path||[],this.schema.name]}):this.computeHelper}reportValidity(){return this._form?.reportValidity()??!0}_renderDescription(){let e=this.computeHelper?.(this.schema);return e?Za`<p>${e}</p>`:Sf}render(){return Za`
      <ha-expansion-panel outlined .expanded=${!!this.schema.expanded}>
        ${this.schema.icon?Za`
                <ha-icon
                  slot="leading-icon"
                  .icon=${this.schema.icon}
                ></ha-icon>
              `:this.schema.iconPath?Za`
                  <ha-svg-icon
                    slot="leading-icon"
                    .path=${this.schema.iconPath}
                  ></ha-svg-icon>
                `:Sf}
        <div
          slot="header"
          role="heading"
          aria-level=${this.schema.headingLevel?.toString()??"3"}
        >
          ${this.schema.title||this.computeLabel?.(this.schema)}
        </div>
        <div class="content">
          ${this._renderDescription()}
          <ha-form
            .hass=${this.hass}
            .data=${this.data}
            .schema=${this.schema.schema}
            .disabled=${this.disabled}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            .localizeValue=${this.localizeValue}
          ></ha-form>
        </div>
      </ha-expansion-panel>
    `}};it.styles=BC`
    :host {
      display: flex !important;
      flex-direction: column;
    }
    :host ha-form {
      display: block;
    }
    .content {
      padding: 12px;
    }
    .content p {
      margin: 0 0 24px;
    }
    ha-expansion-panel {
      display: block;
      --expansion-panel-content-padding: 0;
      border-radius: var(--ha-border-radius-md);
      --ha-card-border-radius: var(--ha-border-radius-md);
    }
    ha-svg-icon,
    ha-icon {
      color: var(--secondary-text-color);
    }
  `,r([Cr({attribute:!1})],it.prototype,"hass",2),r([Cr({attribute:!1})],it.prototype,"data",2),r([Cr({attribute:!1})],it.prototype,"schema",2),r([Cr({type:Boolean})],it.prototype,"disabled",2),r([Cr({attribute:!1})],it.prototype,"computeLabel",2),r([Cr({attribute:!1})],it.prototype,"computeHelper",2),r([Cr({attribute:!1})],it.prototype,"localizeValue",2),r([jC("ha-form",!0)],it.prototype,"_form",2),it=r([qC("ha-form-expandable")],it)});import{css as KC,html as Xi,LitElement as GC,nothing as YC}from"lit";import{customElement as ZC,property as xt,query as XC}from"lit/decorators.js";var QC,JC,pc,eT,tT,ae,po=d(()=>{Mo();v();Ur();$i();_f();Ef();QC=(i,n,e)=>{let t="selector"in i&&i.selector?Ud(i.selector,n):void 0;if(!i.context&&!t&&!e)return;let o={...e,...t};if(i.context)for(let[a,s]of Object.entries(i.context))o[a]=n?.[s];return o},JC={boolean:()=>Promise.resolve().then(()=>_(y(),1)),constant:()=>Promise.resolve().then(()=>_(y(),1)),divider:()=>Promise.resolve().then(()=>_(y(),1)),float:()=>Promise.resolve().then(()=>_(y(),1)),grid:()=>Promise.resolve().then(()=>_(y(),1)),expandable:()=>Promise.resolve().then(()=>(Tf(),Cf)),integer:()=>Promise.resolve().then(()=>_(y(),1)),multi_select:()=>Promise.resolve().then(()=>_(y(),1)),positive_time_period_dict:()=>Promise.resolve().then(()=>_(y(),1)),select:()=>Promise.resolve().then(()=>_(y(),1)),string:()=>Promise.resolve().then(()=>_(y(),1)),optional_actions:()=>Promise.resolve().then(()=>_(y(),1))},pc=(i,n)=>i?!n.name||n.flatten?i:i[n.name]:void 0,eT=(i,n)=>i&&n.name?i[n.name]:null,tT=(i,n)=>i&&n.name?i[n.name]:null,ae=class extends GC{constructor(){super(...arguments);this.narrow=!1;this.disabled=!1}getFormProperties(){return{}}reportValidity(){let e=this._root;if(!e)return!0;let t=[...e.children].filter(c=>c.localName!=="ha-alert"),o=!0,a,s=lc(this.schema,this.data);return this.schema.filter(c=>!s.has(c.name)).forEach((c,u)=>{let m=t[u];if(!m)return;let f=!0;if("reportValidity"in m&&typeof m.reportValidity=="function")f=m.reportValidity();else if(c.required&&!("type"in c&&["boolean","constant"].includes(c.type??""))&&!("selector"in c&&("boolean"in c.selector||"constant"in c.selector))){let h=pc(this.data,c);f=h!=null&&h!==""}f||(o=!1,a||(a=m))}),a&&a.focus?.(),o}willUpdate(e){e.has("schema")&&this.schema&&this.schema.forEach(t=>{"selector"in t||JC[t.type]?.()})}render(){let e=lc(this.schema,this.data);return Xi`
      <div class="root" part="root">
        ${this.error&&this.error.base?Xi`
                <ha-alert alert-type="error">
                  ${this._computeError(this.error.base,this.schema)}
                </ha-alert>
              `:""}
        ${this.schema.map(t=>{if(e.has(t.name))return YC;let o=eT(this.error,t),a=tT(this.warning,t);return Xi`
            ${o?Xi`
                    <ha-alert own-margin alert-type="error">
                      ${this._computeError(o,t)}
                    </ha-alert>
                  `:a?Xi`
                      <ha-alert own-margin alert-type="warning">
                        ${this._computeWarning(a,t)}
                      </ha-alert>
                    `:""}
            ${"selector"in t?Xi`<ha-selector
                    .schema=${t}
                    .hass=${this.hass}
                    .narrow=${this.narrow}
                    .name=${t.name}
                    .selector=${t.selector}
                    .value=${pc(this.data,t)}
                    .label=${this._computeLabel(t,this.data)}
                    .disabled=${t.disabled||this.disabled||!1}
                    .placeholder=${t.required?void 0:t.default}
                    .helper=${this._computeHelper(t)}
                    .localizeValue=${this.localizeValue}
                    .required=${t.required||!1}
                    .context=${this._generateContext(t)}
                  ></ha-selector>`:ui(this.fieldElementName(t.type),{schema:t,data:pc(this.data,t),label:this._computeLabel(t,this.data),helper:this._computeHelper(t),disabled:this.disabled||t.disabled||!1,hass:this.hass,localize:this.hass?.localize,computeLabel:this.computeLabel,computeHelper:this.computeHelper,localizeValue:this.localizeValue,context:this._generateContext(t),...this.getFormProperties()})}
          `})}
      </div>
    `}fieldElementName(e){return`ha-form-${e}`}_generateContext(e){return QC(e,this.data,this.context)}createRenderRoot(){let e=super.createRenderRoot();return this.addValueChangedListener(e),e}addValueChangedListener(e){e.addEventListener("value-changed",t=>{t.stopPropagation();let o=t.target.schema;if(t.target===this)return;let a=t,s=!o.name||"flatten"in o&&o.flatten?a.detail.value:{[o.name]:a.detail.value};this.data={...this.data,...s},p(this,"value-changed",{value:this.data})})}_computeLabel(e,t){return this.computeLabel?this.computeLabel(e,t):e?e.name:""}_computeHelper(e){return this.computeHelper?this.computeHelper(e):""}_computeError(e,t){return Array.isArray(e)?Xi`<ul>
        ${e.map(o=>Xi`<li>
              ${this.computeError?this.computeError(o,t):o}
            </li>`)}
      </ul>`:this.computeError?this.computeError(e,t):e}_computeWarning(e,t){return this.computeWarning?this.computeWarning(e,t):e}};ae.shadowRootOptions={mode:"open",delegatesFocus:!0},ae.styles=KC`
    .root > * {
      display: block;
    }
    .root > *:not([own-margin]):not(:last-child) {
      margin-bottom: 24px;
    }
    ha-alert[own-margin] {
      margin-bottom: 4px;
    }
  `,r([xt({attribute:!1})],ae.prototype,"hass",2),r([xt({type:Boolean})],ae.prototype,"narrow",2),r([xt({attribute:!1})],ae.prototype,"data",2),r([xt({attribute:!1})],ae.prototype,"schema",2),r([xt({attribute:!1})],ae.prototype,"error",2),r([xt({attribute:!1})],ae.prototype,"warning",2),r([xt({type:Boolean})],ae.prototype,"disabled",2),r([xt({attribute:!1})],ae.prototype,"computeError",2),r([xt({attribute:!1})],ae.prototype,"computeWarning",2),r([xt({attribute:!1})],ae.prototype,"computeLabel",2),r([xt({attribute:!1})],ae.prototype,"computeHelper",2),r([xt({attribute:!1})],ae.prototype,"localizeValue",2),r([xt({attribute:!1})],ae.prototype,"context",2),r([XC(".root")],ae.prototype,"_root",2),ae=r([ZC("ha-form")],ae)});var Zg,Xg=d(()=>{Zg=i=>{let n=i.codePointAt(0);if(n===void 0)return i;let e=String.fromCodePoint(n);return e.toUpperCase()+i.slice(e.length)}});import{css as _I}from"lit";var Qg,Jg=d(()=>{Qg=_I`
  .card-config {
    /* Cancels overlapping Margins for HAForm + Card Config options */
    overflow: auto;
  }
  ha-switch {
    padding: 16px 6px;
  }
  .side-by-side {
    display: flex;
    align-items: flex-end;
  }
  .side-by-side > * {
    flex: 1;
    padding-right: 8px;
    padding-inline-end: 8px;
    padding-inline-start: initial;
  }
  .side-by-side > *:last-child {
    flex: 1;
    padding-right: 0;
    padding-inline-end: 0;
    padding-inline-start: initial;
  }
  .suffix {
    margin: 0 8px;
  }
  hui-action-editor,
  ha-select,
  ha-input,
  ha-icon-picker {
    margin-top: 8px;
    display: block;
  }
  ha-expansion-panel {
    display: block;
    --expansion-panel-content-padding: 0;
    border-radius: var(--ha-border-radius-md);
    --ha-card-border-radius: var(--ha-border-radius-md);
  }
  ha-expansion-panel .content {
    padding: 12px;
  }
  ha-expansion-panel > *[slot="header"] {
    margin: 0;
    font-size: inherit;
    font-weight: inherit;
  }
  ha-expansion-panel ha-svg-icon {
    color: var(--secondary-text-color);
  }
`});var tb={};Ue(tb,{HuiFormEditor:()=>xi});import{html as vI,LitElement as xI,nothing as EI}from"lit";import{customElement as wI,property as eb,state as SI}from"lit/decorators.js";var xi,ib=d(()=>{v();Xg();po();Jg();xi=class extends xI{constructor(){super(...arguments);this.computeLabel=(e,t)=>{};this.computeHelper=(e,t)=>{};this._computeLabelCallback=e=>this.computeLabel(e,this.hass.localize)||this.hass.localize(`ui.panel.lovelace.editor.card.generic.${e.name}`)||Zg(e.name.split("_").join(" "));this._computeHelperCallback=e=>this.computeHelper(e,this.hass.localize)}assertConfig(e){}setConfig(e){this.assertConfig(e),this._config=e}render(){return this._config?vI`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${this.schema}
        .computeLabel=${this._computeLabelCallback}
        .computeHelper=${this._computeHelperCallback}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:EI}_valueChanged(e){let t=e.detail.value;p(this,"config-changed",{config:t})}};xi.styles=Qg,r([eb({attribute:!1})],xi.prototype,"hass",2),r([eb({attribute:!1})],xi.prototype,"schema",2),r([SI()],xi.prototype,"_config",2),xi=r([wI("hui-form-editor")],xi)});ct();L();v();import{STATE_RUNNING as Sd}from"home-assistant-js-websocket";import{css as Ty,html as zr,LitElement as ky,nothing as On}from"lit";import{customElement as Iy,property as Mi,query as Ps,state as pt}from"lit/decorators.js";import{repeat as Dy}from"lit/directives/repeat.js";import{styleMap as Cd}from"lit/directives/style-map.js";import Td from"memoize-one";var zc=i=>new Promise(n=>{let e=new Image;e.onload=()=>n(e),e.onerror=()=>n(void 0),e.src=i});Mr();rr();Ss();F();pi();ee();import{mdiVideoOffOutline as Cb}from"@mdi/js";import{css as Tb,html as kb,LitElement as Ib}from"lit";import{customElement as Db}from"lit/decorators.js";var Io=class extends Ib{render(){return kb`<ha-svg-icon .path=${Cb}></ha-svg-icon>`}};Io.styles=Tb`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      --mdc-icon-size: 40px;
    }
  `,Io=r([Db("ha-camera-placeholder")],Io);L();$n();He();v();import{ResizeController as Gb}from"@lit-labs/observers/resize-controller.js";import{css as Yb,html as Fs,LitElement as Zb}from"lit";import{customElement as Xb,property as Zt,query as Qb,state as Fr}from"lit/decorators.js";import{styleMap as Jb}from"lit/directives/style-map.js";var Mn=0,As=0,dd=new WeakMap,pd=()=>{As++,Mn=Date.now()},ud=()=>{Mn=0},Ms=()=>Date.now()-Mn<1e3,Rn=i=>!Ms()||dd.get(i)===As?!1:(dd.set(i,As),Mn=Date.now(),!0);Lr();rr();F();So();$i();var ey=6e4,N=class extends Zb{constructor(){super(...arguments);this.controls=!1;this.muted=!1;this.autoPlay=!1;this.playsInline=!1;this.allowExoPlayer=!1;this._errorIsFatal=!1;this._exoPlayer=!1;this._exoPlayerResize=new Gb(this,{target:null,skipInitial:!0,callback:()=>this._resizeExoPlayer()});this._cleanUpCount=0;this._handleVisibilityChange=()=>{if(!document.pictureInPictureElement)if(document.hidden){if(Si&&!Rn(this)){this._cleanUp();return}this._hiddenCleanupTimeout=window.setTimeout(()=>{this._hiddenCleanupTimeout=void 0,this._cleanUp()},Si?1e3:ey)}else this._hiddenCleanupTimeout?(clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0):this._restartHls()};this._resizeExoPlayer=()=>{if(!this._videoEl)return;let e=this._videoEl.getBoundingClientRect();this._config.auth.external.fireMessage({type:"exoplayer/resize",payload:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}})}}get videoElement(){return this._exoPlayer?void 0:this._videoEl??void 0}connectedCallback(){super.connectedCallback(),N.streamCount+=1,this.hasUpdated&&this._restartHls(),document.addEventListener("visibilitychange",this._handleVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._handleVisibilityChange),clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0,N.streamCount-=1,this._cleanUp()}render(){return Fs`
      ${this._error?Fs`<ha-alert
              alert-type="error"
              class=${this._errorIsFatal?"fatal":"retry"}
            >
              ${this._error}
            </ha-alert>`:""}
      ${this._errorIsFatal?"":Fs`<video
              .poster=${this.posterUrl}
              ?autoplay=${this.autoPlay}
              .muted=${this.muted}
              ?playsinline=${this.playsInline}
              ?controls=${this.controls}
              @loadeddata=${this._loadedData}
              style=${Jb({height:this.aspectRatio==null?"100%":"auto",aspectRatio:this.aspectRatio,objectFit:this.fitMode})}
            ></video>`}
    `}updated(e){super.updated(e);let t=e.has("entityid"),o=e.has("url");t?this._getStreamUrlFromEntityId():o&&this.url&&(this._cleanUp(),this._resetError(),this._url=this.url,this._startHls())}_restartHls(){if(this.entityid){this._getStreamUrlFromEntityId();return}this._cleanUp(),this._resetError(),this._startHls()}async _getStreamUrlFromEntityId(){if(this._cleanUp(),this._resetError(),this._url=void 0,!Ii(this._config.config,"stream")){this._setFatalError("Streaming component is not loaded.");return}let e=this.entityid;if(!e)return;let t=this._cleanUpCount;try{let{url:o}=await Jc({callWS:this._api.callWS,hassUrl:this._connection.hassUrl},e);if(t!==this._cleanUpCount)return;this._url=this._connection.hassUrl(o),this._cleanUp(),this._resetError(),this._startHls()}catch(o){if(console.error(o),t!==this._cleanUpCount||e!==this.entityid)return;p(this,"streams",{hasAudio:!1,hasVideo:!1})}}async _startHls(){let e=this._url;if(!e)return;let t=this._cleanUpCount,o=fetch(e),a=(await Promise.resolve().then(()=>_(y(),1))).default;if(t!==this._cleanUpCount||!this.isConnected)return;let s=a.isSupported();if(s||(s=this._videoEl.canPlayType("application/vnd.apple.mpegurl")!==""),!s){this._setFatalError(this._localize("ui.components.media-browser.video_not_supported"));return}let l=this.allowExoPlayer&&this._config.auth.external?.config.hasExoPlayer,c=await(await o).text();if(t!==this._cleanUpCount||!this.isConnected)return;let u=/#EXT-X-STREAM-INF:.*?(?:CODECS=".*?([^.]*)?\..*?,([^.]*)?\..*?".*?)?(?:\n|\r\n)(.+)/g,m=u.exec(c),f=u.exec(c),h;m!==null&&f===null?h=new URL(m[3],e).href:h=e;let b=m?`${m[1]},${m[2]}`:void 0;this._reportStreams(b),l&&(b?.includes("hevc")||b?.includes("hev1"))?this._renderHLSExoPlayer(h):a.isSupported()?this._renderHLSPolyfill(this._videoEl,a,h):this._renderHLSNative(this._videoEl,h)}async _renderHLSExoPlayer(e){this._exoPlayer=!0,p(this,"exoplayer-changed",{active:!0}),window.addEventListener("resize",this._resizeExoPlayer),this._exoPlayerResize.observe(this._videoEl),this.updateComplete.then(()=>Gt()).then(this._resizeExoPlayer),this._videoEl.style.visibility="hidden",await this._config.auth.external.fireMessage({type:"exoplayer/play_hls",payload:{url:e,muted:this.muted}})}_isLLHLSSupported(){if(N.streamCount<=2)return!0;if(!("performance"in window)||performance.getEntriesByType("resource").length===0)return!1;let e=performance.getEntriesByType("resource")[0];return"nextHopProtocol"in e&&e.nextHopProtocol==="h2"}async _renderHLSPolyfill(e,t,o){let a=new t({backBufferLength:60,fragLoadingTimeOut:3e4,manifestLoadingTimeOut:3e4,levelLoadingTimeOut:3e4,maxLiveSyncPlaybackRate:2,lowLatencyMode:this._isLLHLSSupported()});this._hlsPolyfillInstance=a,a.loadSource(o),a.attachMedia(e),a.on(t.Events.FRAG_LOADED,(s,l)=>{this._resetError()}),a.on(t.Events.ERROR,(s,l)=>{if(l.fatal)if(l.type===t.ErrorTypes.NETWORK_ERROR){switch(l.details){case t.ErrorDetails.MANIFEST_LOAD_ERROR:{let c="Error starting stream, see logs for details";l.response!==void 0&&l.response.code!==void 0&&(l.response.code>=500?c+=" (Server failure)":l.response.code>=400?c+=" (Stream never started)":c+=` (${l.response.code})`),this._setRetryableError(c);break}case t.ErrorDetails.MANIFEST_LOAD_TIMEOUT:this._setRetryableError("Timeout while starting stream");break;default:this._setRetryableError("Stream network error");break}a.startLoad()}else l.type===t.ErrorTypes.MEDIA_ERROR?(this._setRetryableError("Error with media stream contents"),a.recoverMediaError()):this._setFatalError("Error playing stream")})}async _renderHLSNative(e,t){e.src=t,e.addEventListener("loadedmetadata",()=>{e.play()},{once:!0})}_cleanUp(){this._cleanUpCount++,this._hlsPolyfillInstance&&(this._hlsPolyfillInstance.destroy(),this._hlsPolyfillInstance=void 0),this._exoPlayer&&(window.removeEventListener("resize",this._resizeExoPlayer),this._exoPlayerResize.unobserve(this._videoEl),this._config.auth.external.fireMessage({type:"exoplayer/stop"}),this._exoPlayer=!1,p(this,"exoplayer-changed",{active:!1})),this._videoEl&&(this._videoEl.removeAttribute("src"),this._videoEl.load())}_resetError(){this._error=void 0,this._errorIsFatal=!1}_setFatalError(e){this._error=e,this._errorIsFatal=!0,p(this,"streams",{hasAudio:!1,hasVideo:!1})}_setRetryableError(e){this._error=e,this._errorIsFatal=!1,p(this,"streams",{hasAudio:!1,hasVideo:!1})}_reportStreams(e){let t=e?.split(",");p(this,"streams",{hasAudio:t?.includes("mp4a")??!1,hasVideo:t?.includes("mp4a")?t?.length>1:!!t?.length})}_loadedData(){p(this,"load")}};N.streamCount=0,N.styles=Yb`
    :host,
    video {
      display: block;
    }

    video {
      width: 100%;
      max-height: var(--video-max-height, calc(100vh - 97px));
    }

    /* Scrolls in a player that is only as high as its picture */
    .fatal {
      display: block;
      box-sizing: border-box;
      max-height: 100%;
      overflow: auto;
      padding: 100px 16px;
    }

    .retry {
      display: block;
    }
  `,r([Fr(),B()],N.prototype,"_localize",2),r([Fr(),g({context:re,subscribe:!0})],N.prototype,"_config",2),r([Fr(),g({context:fe,subscribe:!0})],N.prototype,"_api",2),r([Fr(),g({context:Ie,subscribe:!0})],N.prototype,"_connection",2),r([Zt()],N.prototype,"entityid",2),r([Zt()],N.prototype,"url",2),r([Zt({attribute:"poster-url"})],N.prototype,"posterUrl",2),r([Zt({attribute:!1})],N.prototype,"aspectRatio",2),r([Zt({attribute:!1})],N.prototype,"fitMode",2),r([Zt({type:Boolean,attribute:"controls"})],N.prototype,"controls",2),r([Zt({type:Boolean,attribute:"muted"})],N.prototype,"muted",2),r([Zt({type:Boolean,attribute:"autoplay"})],N.prototype,"autoPlay",2),r([Zt({type:Boolean,attribute:"playsinline"})],N.prototype,"playsInline",2),r([Zt({type:Boolean,attribute:"allow-exoplayer"})],N.prototype,"allowExoPlayer",2),r([Qb("video")],N.prototype,"_videoEl",2),r([Fr()],N.prototype,"_error",2),r([Fr()],N.prototype,"_errorIsFatal",2),N=r([Xb("ha-hls-player")],N);v();import{css as ty,html as _d,LitElement as iy,nothing as vd}from"lit";import{customElement as ry,property as Fn,query as xd,state as Ed}from"lit/decorators.js";import{live as oy}from"lit/directives/live.js";import{styleMap as ny}from"lit/directives/style-map.js";var ay=250,sy=15,dt=class extends iy{constructor(){super(...arguments);this._loaded=!1;this._canCopy=!1;this._copyingFrame=!1;this._stopVideo=()=>{clearInterval(this._drawInterval),this._drawInterval=void 0,this._stream?.getTracks().forEach(e=>e.stop()),this._stream=void 0,this._videoEl&&(this._videoEl.srcObject=null)}}get videoElement(){return this._canCopy?this._videoEl:void 0}get pictureSize(){let e=this._imageEl;return e?.naturalWidth?{width:e.naturalWidth,height:e.naturalHeight}:void 0}async requestPictureInPicture(){let e=this._videoEl;if(!(!this._canCopy||!e))try{this._stream||(this._copyFrame(),this._stream=this._canvas.captureStream(),e.srcObject=this._stream,this._drawInterval=window.setInterval(()=>this._copyFrame(),1e3/sy)),await e.play(),await e.requestPictureInPicture()}catch(t){throw this._stopVideo(),t}}restart(){this.hasUpdated&&(this._imageEl?.removeAttribute("src"),this._loaded=!1,this._canCopy=!1,this.requestUpdate(),this._startLoadCheck())}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this._loaded&&this._startLoadCheck()}disconnectedCallback(){super.disconnectedCallback(),this._stopLoadCheck(),this._stopVideo()}firstUpdated(){this._startLoadCheck()}render(){if(!this.src)return vd;let e=ny({aspectRatio:this.aspectRatio,objectFit:this.fitMode});return _d`
      ${this._loaded?vd:_d`<div class="placeholder"></div>`}
      <img
        id="stream"
        class=${this._loaded?"":"loading"}
        .src=${oy(this.src)}
        alt=${this.alt??""}
        style=${e}
        draggable="false"
        @load=${this._checkLoaded}
        @error=${this._stopLoadCheck}
      />
      <video
        muted
        playsinline
        disableremoteplayback
        aria-hidden="true"
        @leavepictureinpicture=${this._stopVideo}
      ></video>
    `}_startLoadCheck(){this._stopLoadCheck(),this._loadCheckInterval=window.setInterval(()=>this._checkLoaded(),ay)}_stopLoadCheck(){clearInterval(this._loadCheckInterval),this._loadCheckInterval=void 0}_checkLoaded(){this._imageEl?.naturalWidth&&(this._canCopy=this._testCopy(),this._setLoaded())}_setLoaded(){this._stopLoadCheck(),this._loaded||(this._loaded=!0,p(this,"load"))}_testCopy(){let e=this._imageEl;try{return this._drawFrame(e,e.naturalWidth,e.naturalHeight),this._canvas.getContext("2d")?.getImageData(0,0,1,1),!0}catch{return!1}}async _copyFrame(){let e=this._imageEl;if(!(this._copyingFrame||!e?.naturalWidth)){this._copyingFrame=!0;try{let t=await createImageBitmap(e);this._drawFrame(t,t.width,t.height),t.close()}catch{}finally{this._copyingFrame=!1}}}_drawFrame(e,t,o){this._canvas||(this._canvas=document.createElement("canvas"));let a=this._canvas;(a.width!==t||a.height!==o)&&(a.width=t,a.height=o),a.getContext("2d")?.drawImage(e,0,0)}};dt.styles=ty`
    :host {
      display: block;
      position: relative;
    }

    img {
      display: block;
      width: 100%;
      max-height: var(--video-max-height, calc(100vh - 97px));
      object-fit: contain;
      user-select: none;
      -webkit-user-select: none;
    }

    /* Keeps the room of a picture until the first frame, so nothing jumps */
    .placeholder {
      aspect-ratio: 16 / 9;
      max-height: var(--video-max-height, calc(100vh - 97px));
    }

    /* Shows over the placeholder as soon as the browser draws a frame, some
       browsers don't load a stream they don't show */
    img.loading {
      position: absolute;
      inset: 0;
      height: 100%;
    }

    /* Only plays for picture in picture, kept rendered so it can play */
    video {
      position: absolute;
      top: 0;
      left: 0;
      width: 1px;
      height: 1px;
      opacity: 0;
      pointer-events: none;
    }
  `,r([Fn()],dt.prototype,"src",2),r([Fn()],dt.prototype,"alt",2),r([Fn({attribute:!1})],dt.prototype,"aspectRatio",2),r([Fn({attribute:!1})],dt.prototype,"fitMode",2),r([Ed()],dt.prototype,"_loaded",2),r([Ed()],dt.prototype,"_canCopy",2),r([xd("#stream")],dt.prototype,"_imageEl",2),r([xd("video")],dt.prototype,"_videoEl",2),dt=r([ry("ha-mjpeg-player")],dt);L();He();v();import{css as hy,html as zs,LitElement as fy,nothing as gy}from"lit";import{customElement as by,property as Ai,query as yy,state as $o}from"lit/decorators.js";import{ifDefined as _y}from"lit/directives/if-defined.js";import{styleMap as vy}from"lit/directives/style-map.js";rr();F();So();$i();import{css as ly,html as cy,LitElement as dy,nothing as py}from"lit";import{property as wd}from"lit/decorators.js";var or=class extends dy{defaultLabel(){return"Loading"}static get observedAttributes(){return[...super.observedAttributes,"aria-hidden"]}attributeChangedCallback(n,e,t){super.attributeChangedCallback(n,e,t),n==="aria-hidden"&&this.requestUpdate()}render(){return cy`
      <svg
        part="spinner base"
        role="progressbar"
        aria-label=${this.accessibleLabel||this.defaultLabel()}
        aria-hidden=${this.getAttribute("aria-hidden")??py}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}static{this.styles=ly`
    :host {
      --indicator-color: var(
        --ha-spinner-indicator-color,
        var(--primary-color, var(--ha-color-fill-primary-loud-resting, #009ac7))
      );
      --track-color: var(
        --ha-spinner-divider-color,
        var(--divider-color, var(--ha-color-border-neutral-quiet, #e6e6e6))
      );
      --track-width: 4px;
      --speed: 3.5s;
      --_size: var(
        --hac-spinner-size,
        var(--_preset-size, var(--ha-spinner-size, 48px))
      );
      box-sizing: border-box;
      flex: none;
      display: inline-flex;
      width: var(--_size);
      height: var(--_size);
    }

    :host([hidden]) {
      display: none !important;
    }

    :host([size="tiny"]) {
      --_preset-size: 16px;
    }

    :host([size="small"]) {
      --_preset-size: 28px;
    }

    :host([size="medium"]) {
      --_preset-size: 48px;
    }

    :host([size="large"]) {
      --_preset-size: 68px;
    }

    svg {
      width: 100%;
      height: 100%;
      aspect-ratio: 1;
      animation: spin var(--speed) linear infinite;
    }

    .track,
    .indicator {
      --_width: var(--hac-spinner-track-width, var(--track-width));
      --_radius: calc(var(--_size) / 2 - var(--_width) / 2);
      --_circumference: calc(var(--_radius) * 2 * 3.141592654);
      cx: calc(var(--_size) / 2);
      cy: calc(var(--_size) / 2);
      r: var(--_radius);
      fill: none;
      stroke-width: var(--_width);
    }

    .track {
      stroke: var(--hac-spinner-track-color, var(--track-color));
    }

    .indicator {
      stroke: var(--hac-spinner-indicator-color, var(--indicator-color));
      stroke-linecap: round;
      stroke-dasharray:
        calc(0.597 * var(--_circumference)), calc(0.796 * var(--_circumference));
      stroke-dashoffset: calc(-0.04 * var(--_circumference));
      animation: dash 1.5s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      svg,
      .indicator {
        animation: none;
      }
    }

    /* Keep the track and the arc apart in forced colors mode */
    @media (forced-colors: active) {
      svg {
        forced-color-adjust: none;
      }
      .track {
        stroke: GrayText;
      }
      .indicator {
        stroke: CanvasText;
      }
    }

    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }

    @keyframes dash {
      0% {
        stroke-dasharray:
          calc(0.008 * var(--_circumference)),
          calc(1.194 * var(--_circumference));
        stroke-dashoffset: 0;
      }
      50% {
        stroke-dasharray:
          calc(0.716 * var(--_circumference)),
          calc(1.194 * var(--_circumference));
        stroke-dashoffset: calc(-0.278 * var(--_circumference));
      }
      100% {
        stroke-dasharray:
          calc(0.716 * var(--_circumference)),
          calc(1.194 * var(--_circumference));
        stroke-dashoffset: calc(-0.987 * var(--_circumference));
      }
    }
  `}};r([wd({reflect:!0})],or.prototype,"size",2),r([wd({attribute:"accessible-label"})],or.prototype,"accessibleLabel",2);He();import{customElement as uy,state as my}from"lit/decorators.js";var Do=class extends or{defaultLabel(){return this._localize?.("ui.common.loading")||super.defaultLabel()}};r([my(),B()],Do.prototype,"_localize",2),Do=r([uy("ha-spinner")],Do);Or();var xy=6e4,Ey=2e4,wy=3e4,Sy=1,Cy=1e3,ce=class extends fy{constructor(){super(...arguments);this.controls=!1;this.muted=!1;this.autoPlay=!1;this.playsInline=!1;this._timerRunning=!1;this._microphoneConnecting=!1;this._microphoneDenied=!1;this._microphoneRequest=0;this._candidatesList=[];this._cleanUpCount=0;this._retries=0;this._hasPlayed=!1;this._handleVisibilityChange=()=>{if(!document.pictureInPictureElement)if(document.hidden){if(Si&&!Rn(this)){this._cleanUp();return}this._hiddenCleanupTimeout=window.setTimeout(()=>{this._hiddenCleanupTimeout=void 0,this._cleanUp()},Si?1e3:xy)}else this._hiddenCleanupTimeout?(clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0):this._restartWebRtc()};this._startNegotiation=async()=>{let e=this._peerConnection;if(!e)return;let t={offerToReceiveAudio:!0,offerToReceiveVideo:!0};this._logEvent("start createOffer",t);let o=await e.createOffer(t);if(this._peerConnection!==e||(this._logEvent("end createOffer",o),this._logEvent("start setLocalDescription"),await e.setLocalDescription(o),this._peerConnection!==e||!this.entityid))return;this._logEvent("end setLocalDescription");let a="";for(;this._candidatesList.length;){let l=this._candidatesList.pop();l&&(a+=`a=${l.candidate}\r
`)}let s=o.sdp+a;this._logEvent("start webRtcOffer",s),this._startConnectTimeout(Ey),this._unsub=ed(this._connection,this.entityid,s,l=>this._handleOfferEvent(e,l)),this._unsub.catch(l=>{this._peerConnection===e&&(this._unsub=void 0,this._failStart({type:"start_failed",message:l.message}))})};this._iceConnectionStateChanged=()=>{this._logEvent("ice connection state change",this._peerConnection?.iceConnectionState);let e=this._peerConnection?.iceConnectionState;e==="connected"||e==="completed"?(clearTimeout(this._connectTimeout),this._connectTimeout=void 0):e==="failed"&&this._retryOrFail({type:"no_connection"})};this._handleIceCandidate=e=>{!this.entityid||!e.candidate?.candidate||(this._logEvent("local ice candidate",e.candidate?.candidate,e.candidate?.sdpMLineIndex),this._sessionId?Ts(this._api,this.entityid,this._sessionId,e.candidate.toJSON()):this._candidatesList.push(e.candidate))};this._addTrack=async e=>{this._remoteStream&&(this._remoteStream.addTrack(e.track),this.hasUpdated||await this.updateComplete,this._videoEl.srcObject=this._remoteStream)}}get microphoneState(){return this._microphoneDenied?"denied":this._microphoneConnecting||this._retryMicrophoneTrack?"connecting":this._localReturnAudioTrack?"on":"off"}get videoElement(){return this._videoEl??void 0}get microphoneTrack(){return this._localReturnAudioTrack}async toggleMicrophone(){if(this._localReturnAudioTrack||this._microphoneConnecting||this._retryMicrophoneTrack){this._microphoneRequest++,this._localReturnAudioTrack?.stop(),this._localReturnAudioTrack=void 0,this._retryMicrophoneTrack?.stop(),this._retryMicrophoneTrack=void 0,this._microphoneConnecting=!1,this._fireMicrophoneChanged(),await this._microphoneSender?.replaceTrack(null).catch(()=>{});return}if(this._microphoneDenied)return;let e=++this._microphoneRequest;this._microphoneConnecting=!0,this._fireMicrophoneChanged();let t=await this._getMicrophoneTrack();if(e!==this._microphoneRequest||!this.isConnected){t?.stop();return}if(!t){this._logEvent("unable to add audio send track"),this._microphoneConnecting=!1,this._fireMicrophoneChanged();return}if(this._logEvent("found microphone to use for audio return track"),this._microphoneSender){let o=this._microphoneSender;try{await o.replaceTrack(t)}catch{t.stop(),e===this._microphoneRequest&&(this._microphoneConnecting=!1,this._fireMicrophoneChanged());return}if(e!==this._microphoneRequest){t.stop();return}this._localReturnAudioTrack=t,this._microphoneConnecting=!1,this._fireMicrophoneChanged();return}this._captureReconnectFrame(),await this._startWebRtc(t)}_captureReconnectFrame(){let e=this._videoEl;if(!e?.videoWidth||!e.videoHeight)return;let t=document.createElement("canvas");t.width=e.videoWidth,t.height=e.videoHeight,t.getContext("2d")?.drawImage(e,0,0),this._reconnectPoster=t.toDataURL("image/jpeg")}_fireMicrophoneChanged(){p(this,"microphone-changed",{state:this.microphoneState})}render(){return this._error?zs`<ha-alert alert-type="error">
        ${this._localize(`ui.components.web-rtc-player.${this._error.type}`,{message:this._error.message??""})}
      </ha-alert>`:zs`
      <video
        id="remote-stream"
        ?autoplay=${this.autoPlay}
        .muted=${this.muted}
        ?playsinline=${this.playsInline}
        ?controls=${this.controls}
        poster=${_y(this._reconnectPoster??this.posterUrl)}
        @loadeddata=${this._loadedData}
        @resize=${this._videoResized}
        style=${vy({height:this.aspectRatio==null?"100%":"auto",aspectRatio:this.aspectRatio,objectFit:this.fitMode})}
      ></video>
      ${this._reconnectPoster?zs`<div class="reconnecting">
              <ha-spinner size="medium"></ha-spinner>
            </div>`:gy}
    `}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.entityid&&this._restartWebRtc(),document.addEventListener("visibilitychange",this._handleVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._handleVisibilityChange),clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0,this._cleanUp()}willUpdate(e){super.willUpdate(e),e.has("entityid")&&this._restartWebRtc()}_restartWebRtc(){this._retries=0,this._hasPlayed=!1,this._startWebRtc()}async _startWebRtc(e){if(this._cleanUp(),e&&(this._localReturnAudioTrack=e,this._microphoneConnecting=!0,this._fireMicrophoneChanged()),typeof RTCPeerConnection>"u"){this._error={type:"not_supported"},p(this,"streams",{hasAudio:!1,hasVideo:!1});return}if(!this._api||!this._connection||!this.entityid||!this.isConnected)return;this._error=void 0,this._startTimer();let t=this._cleanUpCount;this._logEvent("start clientConfig");let o;try{o=await id(this._api,this.entityid)}catch(a){t===this._cleanUpCount&&this._failStart({type:"start_failed",message:a.message});return}t===this._cleanUpCount&&(this._clientConfig=o,this._logEvent("end clientConfig",this._clientConfig),this._peerConnection=new RTCPeerConnection(this._clientConfig.configuration),this._clientConfig.dataChannel&&this._peerConnection.createDataChannel(this._clientConfig.dataChannel),this._peerConnection.onnegotiationneeded=this._startNegotiation,this._peerConnection.onicecandidate=this._handleIceCandidate,this._peerConnection.oniceconnectionstatechange=this._iceConnectionStateChanged,this._peerConnection.onsignalingstatechange=a=>{a.target.signalingState==="stable"?this._logEvent("ICE negotiation complete"):this._logEvent("Signaling state changed",a.target.signalingState)},this._remoteStream=new MediaStream,this._peerConnection.ontrack=this._addTrack,this._localReturnAudioTrack?this._microphoneSender=this._peerConnection.addTransceiver(this._localReturnAudioTrack,{direction:"sendrecv"}).sender:this._peerConnection.addTransceiver("audio",{direction:"recvonly"}),this._peerConnection.addTransceiver("video",{direction:"recvonly"}))}_startConnectTimeout(e){clearTimeout(this._connectTimeout),this._connectTimeout=window.setTimeout(()=>{this._connectTimeout=void 0,this._logEvent("connect timeout"),this._retryOrFail({type:"no_connection"})},e)}_retryOrFail(e){if(this._retries>=Sy||e.type==="no_connection"&&!this._hasPlayed||this._localReturnAudioTrack&&this._microphoneConnecting&&this._retries===0){this._failStart(e);return}this._retries++,this._logEvent("retry",this._retries,e),this._captureReconnectFrame();let t=this._localReturnAudioTrack;this._localReturnAudioTrack=void 0,this._cleanUp(),t&&(this._retryMicrophoneTrack=t,this._fireMicrophoneChanged()),this._retryTimeout=window.setTimeout(()=>{this._retryTimeout=void 0;let o=this._retryMicrophoneTrack;this._retryMicrophoneTrack=void 0,this._startWebRtc(o)},Cy)}async _handleOfferEvent(e,t){if(!(this._peerConnection!==e||!this.entityid)){if(t.type==="session"&&(this._sessionId=t.session_id,this._candidatesList.forEach(o=>Ts(this._api,this.entityid,t.session_id,o.toJSON())),this._candidatesList=[]),t.type==="answer"){let o=e.iceConnectionState;o!=="connected"&&o!=="completed"&&this._startConnectTimeout(wy),this._logEvent("answer",t.answer),this._handleAnswer(e,t)}if(t.type==="candidate"){this._logEvent("remote ice candidate",t.candidate);try{let o=t.candidate.sdpMid||t.candidate.sdpMLineIndex!=null?new RTCIceCandidate(t.candidate):new RTCIceCandidate({candidate:t.candidate.candidate,sdpMid:"0"});await e.addIceCandidate(o)}catch(o){console.error(o)}}t.type==="error"&&this._retryOrFail({type:"start_failed",message:t.message})}}async _handleAnswer(e,t){if(["stable","closed"].includes(e.signalingState))return;let o=new RTCSessionDescription({type:"answer",sdp:t.answer});try{this._logEvent("start setRemoteDescription",o),await e.setRemoteDescription(o)}catch(a){if(this._peerConnection!==e)return;this._failStart({type:"connect_failed",message:a.message})}this._logEvent("end setRemoteDescription")}async _getMicrophoneTrack(){try{return(await navigator.mediaDevices.getUserMedia({audio:!0})).getAudioTracks()[0]}catch(e){if(e instanceof DOMException&&e.name==="NotAllowedError"){this._microphoneDenied=!0;return}zt(this,{message:this._localize("ui.components.web-rtc-player.microphone_failed",{message:e instanceof Error?e.message:String(e)})});return}}_failStart(e){if(this._localReturnAudioTrack&&this._microphoneConnecting&&this._retries===0){zt(this,{message:this._localize("ui.components.web-rtc-player.microphone_connect_failed",{message:e.message??""})}),this._startWebRtc();return}this._error=e,this._reconnectPoster=void 0,this._cleanUp(),p(this,"streams",{hasAudio:!1,hasVideo:!1})}_cleanUp(){this._cleanUpCount++,this._microphoneRequest++,clearTimeout(this._connectTimeout),this._connectTimeout=void 0,clearTimeout(this._retryTimeout),this._retryTimeout=void 0,this._remoteStream&&(this._remoteStream.getTracks().forEach(t=>{t.stop()}),this._remoteStream=void 0),(this._localReturnAudioTrack||this._microphoneConnecting||this._retryMicrophoneTrack)&&(this._localReturnAudioTrack?.stop(),this._localReturnAudioTrack=void 0,this._retryMicrophoneTrack?.stop(),this._retryMicrophoneTrack=void 0,this._microphoneConnecting=!1,this._fireMicrophoneChanged());let e=this._videoEl;e&&(e.srcObject=null,e.removeAttribute("src"),e.load()),this._peerConnection&&(this._peerConnection.close(),this._peerConnection.onnegotiationneeded=null,this._peerConnection.onicecandidate=null,this._peerConnection.oniceconnectionstatechange=null,this._peerConnection.onicegatheringstatechange=null,this._peerConnection.ontrack=null,this._peerConnection.onsignalingstatechange=null,this._peerConnection=void 0,this._microphoneSender=void 0,this._logEvent("stopped"),this._stopTimer()),this._unsub?.then(t=>t(),()=>{}),this._unsub=void 0,this._sessionId=void 0,this._candidatesList=[]}_loadedData(){let t=this._videoEl.srcObject,o={hasAudio:!!t?.getAudioTracks().length,hasVideo:!!t?.getVideoTracks().length};p(this,"load"),p(this,"streams",o),this._logEvent("loadedData",o),this._stopTimer(),this._retries=0,this._hasPlayed=!0,this._microphoneConnecting&&this._localReturnAudioTrack&&(this._microphoneConnecting=!1,this._fireMicrophoneChanged())}_videoResized(){this._videoEl.videoWidth&&this._videoEl.videoHeight&&(this._reconnectPoster=void 0)}_startTimer(){}_stopTimer(){}_logEvent(e,...t){}};ce.styles=hy`
    :host,
    video {
      display: block;
    }

    :host {
      position: relative;
    }

    video {
      width: 100%;
      max-height: var(--video-max-height, calc(100vh - 97px));
    }

    /* Scrolls in a player that is only as high as its picture */
    ha-alert {
      display: block;
      max-height: 100%;
      overflow: auto;
    }

    .reconnecting {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: rgba(0, 0, 0, 0.4);
      --ha-spinner-indicator-color: white;
    }
  `,r([$o(),g({context:fe,subscribe:!0})],ce.prototype,"_api",2),r([$o(),g({context:Ie,subscribe:!0})],ce.prototype,"_connection",2),r([$o(),B()],ce.prototype,"_localize",2),r([Ai()],ce.prototype,"entityid",2),r([Ai({attribute:!1})],ce.prototype,"aspectRatio",2),r([Ai({attribute:!1})],ce.prototype,"fitMode",2),r([Ai({type:Boolean,attribute:"controls"})],ce.prototype,"controls",2),r([Ai({type:Boolean,attribute:"muted"})],ce.prototype,"muted",2),r([Ai({type:Boolean,attribute:"autoplay"})],ce.prototype,"autoPlay",2),r([Ai({type:Boolean,attribute:"playsinline"})],ce.prototype,"playsInline",2),r([Ai({attribute:"poster-url"})],ce.prototype,"posterUrl",2),r([$o()],ce.prototype,"_error",2),r([$o()],ce.prototype,"_reconnectPoster",2),r([yy("#remote-stream")],ce.prototype,"_videoEl",2),ce=r([by("ha-web-rtc-player")],ce);var O=class extends ky{constructor(){super(...arguments);this.controls=!1;this.muted=!1;this.allowExoPlayer=!1;this.mjpegVideo=!1;this.measurePoster=!1;this._connected=!1;this._loadedStreams=new Set;this._hlsInApp=!1;this._webRtcFailed=!1;this._mjpegImageFailed=!1;this._capabilitiesRequest=0;this._thumbnailApi=Td((e,t)=>({callWS:e.callWS,hassUrl:t.hassUrl}));this._streams=Td((e,t,o)=>Kc({supportedTypes:e,hlsStreams:t,webRtcStreams:o}))}willUpdate(e){let t=e.has("stateObj")&&this.stateObj&&e.get("stateObj")?.entity_id!==this.stateObj.entity_id,o=e.get("_config"),a=e.has("_config")&&this._config&&this.stateObj&&o&&this._config.config.state===Sd&&o.config?.state!==Sd,s=e.get("stateObj"),l=!t&&this.stateObj!==void 0&&s?.state===De&&!this._unavailable;(t||a||l)&&(this._unavailable?this._clearCapabilities():(this._getCapabilities(),this._getPosterUrl())),s&&s.attributes.access_token!==this.stateObj?.attributes.access_token&&(this._mjpegImageFailed=!1);let c=e.get("_connection");c&&!c.connected&&this._connection.connected&&this._restartMjpeg()}get _unavailable(){return this.stateObj?.state===De}get microphoneTrack(){return this._webRtcPlayer?.microphoneTrack}get videoElement(){return this._visiblePlayer?.videoElement}get pictureSize(){let e=this._visiblePlayer;if(e&&e===this._mjpegPlayer)return this._mjpegPlayer.pictureSize;let t=e?.videoElement;return t?.videoWidth?{width:t.videoWidth,height:t.videoHeight}:void 0}async requestPictureInPicture(){let e=this._visiblePlayer;if(e&&"requestPictureInPicture"in e){await e.requestPictureInPicture();return}await this.videoElement?.requestPictureInPicture()}async toggleMicrophone(){await this._webRtcPlayer?.toggleMicrophone()}connectedCallback(){super.connectedCallback(),this._connected=!0,this.hasUpdated&&this._resetStreams()}disconnectedCallback(){super.disconnectedCallback(),this._connected=!1}updated(e){super.updated(e),e.has("_capabilities")&&p(this,"camera-capabilities-changed",{capabilities:this._capabilities});let t=this._currentStreams(),o=t.find(s=>s.visible)?.type;o!==this._visibleStreamType&&(this._visibleStreamType=o,p(this,"stream-type-changed",{type:o}));let a=this._computeStatus(t,o);(!this._status||a.type!==this._status.type||a.connecting!==this._status.connecting||a.upgrading!==this._status.upgrading||a.hasAudio!==this._status.hasAudio||a.inApp!==this._status.inApp||a.unavailable!==this._status.unavailable||a.disconnected!==this._status.disconnected)&&(this._status=a,p(this,"camera-stream-status-changed",a))}_computeStatus(e,t){let o=t===ke&&this._loadedStreams.has(ke),a=t==="hls"&&this._hlsInApp;return!this._connection.connected&&!o?{connecting:!1,hasAudio:!1,inApp:a,disconnected:"home_assistant",unavailable:this._unavailable}:this._unavailable?{connecting:!1,hasAudio:!1,unavailable:!0}:this._webRtcFailed?{connecting:!1,hasAudio:!1,disconnected:"stream_failed"}:{...Gc(e,this._loadedStreams,this._hlsStreams,this._webRtcStreams),inApp:a}}render(){if(!this.stateObj)return On;let e=this._currentStreams();return zr`${Dy(e,t=>t.type+this.stateObj.entity_id,t=>this._renderStream(t))}`}_renderStream(e){if(!this.stateObj)return On;if(e.type===di){let t=Zc(this.stateObj),o=this._connected?t&&this._connection.hassUrl(t):this._posterUrl;return o?this.mjpegVideo?zr`<ha-mjpeg-player
          .src=${o}
          .alt=${`Preview of the ${this._formatters?.formatEntityName(this.stateObj)??""} camera.`}
          .aspectRatio=${this.aspectRatio}
          .fitMode=${this.fitMode}
          @load=${this._handleMjpegLoad}
        ></ha-mjpeg-player>`:this._mjpegImageFailed?zr`<ha-camera-placeholder
          style=${Cd({aspectRatio:this.aspectRatio??16/9})}
        ></ha-camera-placeholder>`:zr`<img
        .src=${o}
        style=${Cd({aspectRatio:this.aspectRatio,objectFit:this.fitMode})}
        alt=${`Preview of the ${this._formatters?.formatEntityName(this.stateObj)??""} camera.`}
        @load=${this._handleImageLoad}
        @error=${this._handleImageError}
      />`:On}return e.type==="hls"?zr`<ha-hls-player
        autoplay
        playsinline
        .allowExoPlayer=${this.allowExoPlayer}
        .muted=${this.muted}
        .controls=${this.controls}
        .entityid=${this.stateObj.entity_id}
        .posterUrl=${this._posterUrl}
        @streams=${this._handleHlsStreams}
        @load=${this._handleHlsLoad}
        @exoplayer-changed=${this._handleExoPlayerChanged}
        class=${e.visible?"":"hidden"}
        .aspectRatio=${this.aspectRatio}
        .fitMode=${this.fitMode}
      ></ha-hls-player>`:e.type===ke?zr`<ha-web-rtc-player
        autoplay
        playsinline
        .muted=${this.muted}
        .controls=${this.controls}
        .entityid=${this.stateObj.entity_id}
        .posterUrl=${this._posterUrl}
        @streams=${this._handleWebRtcStreams}
        @load=${this._handleWebRtcLoad}
        class=${e.visible?"":"hidden"}
        .aspectRatio=${this.aspectRatio}
        .fitMode=${this.fitMode}
      ></ha-web-rtc-player>`:On}_currentStreams(){return this._unavailable?[]:this._streams(this._capabilities?.frontend_stream_types,this._hlsStreams,this._webRtcStreams)}_clearCapabilities(){return this._capabilities=void 0,this._resetStreams(),++this._capabilitiesRequest}async _getCapabilities(){let e=this._clearCapabilities();if(!wi(this.stateObj,2)){this._capabilities={frontend_stream_types:[],two_way_audio:!1};return}let t=await td(this._api,this.stateObj.entity_id);e===this._capabilitiesRequest&&(this._capabilities=t)}_resetStreams(){this._hlsStreams=void 0,this._webRtcStreams=void 0,this._loadedStreams=new Set,this._hlsInApp=!1,this._webRtcFailed=!1,this._mjpegImageFailed=!1,this._mjpegPlayer?.restart()}_restartMjpeg(){this._setLoaded(di,!1),this._mjpegImageFailed=!1,this._mjpegPlayer?.restart()}_setLoaded(e,t){if(this._loadedStreams.has(e)===t)return;let o=new Set(this._loadedStreams);t?o.add(e):o.delete(e),this._loadedStreams=o}async _getPosterUrl(){let e=this.stateObj.entity_id,t;try{t=await Xc(this._thumbnailApi(this._api,this._connection),e,this.clientWidth,this.clientHeight)}catch{}if(!this.measurePoster){this.stateObj?.entity_id===e&&(this._posterUrl=t);return}let o=t?await zc(t):void 0;this.stateObj?.entity_id===e&&(this._posterUrl=t,p(this,"camera-poster-size-changed",{size:o?.naturalWidth?{width:o.naturalWidth,height:o.naturalHeight}:void 0},{bubbles:!1,composed:!1}))}_handleImageLoad(){this._setLoaded(di,!0),p(this,"load")}_handleImageError(){this._mjpegImageFailed=!0,this._setLoaded(di,!1)}_handleMjpegLoad(){this._setLoaded(di,!0)}_handleHlsLoad(){this._setLoaded("hls",!0)}_handleExoPlayerChanged(e){this._hlsInApp=e.detail.active}_handleWebRtcLoad(){this._webRtcFailed=!1,this._setLoaded(ke,!0)}_handleHlsStreams(e){this._hlsStreams=e.detail,e.detail.hasVideo||this._setLoaded("hls",!1)}_handleWebRtcStreams(e){if(!e.detail.hasVideo&&!e.detail.hasAudio&&this._capabilities?.frontend_stream_types.length===1&&typeof RTCPeerConnection<"u"){this._webRtcFailed=!0,this._setLoaded(ke,!1);return}this._webRtcStreams=e.detail,e.detail.hasVideo||this._setLoaded(ke,!1)}};O.styles=Ty`
    :host,
    img,
    ha-mjpeg-player {
      display: block;
    }

    img,
    ha-camera-placeholder {
      width: 100%;
    }

    ha-camera-placeholder {
      background-color: var(--ha-color-fill-neutral-normal-resting);
    }

    ha-web-rtc-player {
      width: 100%;
      height: 100%;
    }

    ha-hls-player {
      width: 100%;
      height: 100%;
    }

    .hidden {
      display: none;
    }
  `,r([pt(),g({context:re,subscribe:!0})],O.prototype,"_config",2),r([pt(),g({context:fe,subscribe:!0})],O.prototype,"_api",2),r([pt(),g({context:Ie,subscribe:!0})],O.prototype,"_connection",2),r([pt(),g({context:Rr,subscribe:!0})],O.prototype,"_formatters",2),r([Mi({attribute:!1})],O.prototype,"stateObj",2),r([Mi({attribute:!1})],O.prototype,"aspectRatio",2),r([Mi({attribute:!1})],O.prototype,"fitMode",2),r([Mi({type:Boolean,attribute:"controls"})],O.prototype,"controls",2),r([Mi({type:Boolean,attribute:"muted"})],O.prototype,"muted",2),r([Mi({type:Boolean,attribute:"allow-exoplayer"})],O.prototype,"allowExoPlayer",2),r([Mi({type:Boolean,attribute:"mjpeg-video"})],O.prototype,"mjpegVideo",2),r([Mi({type:Boolean,attribute:"measure-poster"})],O.prototype,"measurePoster",2),r([pt()],O.prototype,"_posterUrl",2),r([pt()],O.prototype,"_connected",2),r([pt()],O.prototype,"_capabilities",2),r([pt()],O.prototype,"_hlsStreams",2),r([pt()],O.prototype,"_webRtcStreams",2),r([pt()],O.prototype,"_loadedStreams",2),r([pt()],O.prototype,"_hlsInApp",2),r([pt()],O.prototype,"_webRtcFailed",2),r([pt()],O.prototype,"_mjpegImageFailed",2),r([Ps("ha-web-rtc-player")],O.prototype,"_webRtcPlayer",2),r([Ps("ha-mjpeg-player")],O.prototype,"_mjpegPlayer",2),r([Ps("ha-hls-player:not(.hidden), ha-web-rtc-player:not(.hidden), ha-mjpeg-player")],O.prototype,"_visiblePlayer",2),O=r([Iy("ha-camera-stream")],O);zn();Ao();po();Xe();Jr();ee();cn();v();Lr();ct();import{css as vT,html as Lf,LitElement as xT,nothing as ET}from"lit";import{customElement as wT,property as ST,query as Ff,queryAll as CT,state as go}from"lit/decorators.js";import Of from"deep-clone-simple";L();v();js();import"@home-assistant/webawesome/dist/components/dialog/dialog.js";import{mdiClose as aT}from"@mdi/js";import{css as sT,html as fo,LitElement as lT,nothing as cT}from"lit";import{customElement as dT,eventOptions as pT,property as Rt,query as $f,state as Xa}from"lit/decorators.js";import{ifDefined as Af}from"lit/directives/if-defined.js";var If=!1;try{If=window.localStorage.getItem("disableViewTransition")==="true"}catch{}var iT=i=>(i instanceof DOMException||i instanceof Error)&&i.name==="AbortError",kf=i=>{if(!iT(i))throw i},mo=i=>{if(!document.startViewTransition||If)return i(!1),Promise.resolve();let n=!1;try{let e=document.startViewTransition(()=>{n=!0,i(!0)});return e.ready.catch(kf),e.finished.catch(kf)}catch(e){return console.warn("View transition failed, falling back to direct execution.",e),n?Promise.reject(e):(i(!1),Promise.resolve())}};F();zo();Jt();Wn();import{css as rT,html as bn,LitElement as oT}from"lit";import{customElement as nT,property as Df}from"lit/decorators.js";var ho=class extends oT{constructor(){super(...arguments);this.subtitlePosition="below";this.showBorder=!1}render(){let e=bn`<div class="header-title">
      <slot name="title"></slot>
    </div>`,t=bn`<div class="header-subtitle">
      <slot name="subtitle"></slot>
    </div>`;return bn`
      <header class="header">
        <div class="header-bar">
          <section class="header-navigation-icon">
            <slot name="navigationIcon"></slot>
          </section>
          <section class="header-content">
            ${this.subtitlePosition==="above"?bn`${t}${e}`:bn`${e}${t}`}
          </section>
          <section class="header-action-items">
            <slot name="actionItems"></slot>
          </section>
        </div>
        <slot></slot>
      </header>
    `}static get styles(){return[rT`
        :host {
          display: block;
        }
        :host([show-border]) {
          border-bottom: 1px solid
            var(--mdc-dialog-scroll-divider-color, rgba(0, 0, 0, 0.12));
        }
        .header-bar {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 0 var(--ha-space-1);
          box-sizing: border-box;
        }
        .header-content {
          flex: 1;
          padding: 10px var(--ha-space-1);
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: var(--ha-space-12);
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: var(--ha-dialog-header-white-space, nowrap);
        }
        .header-title {
          height: var(
            --ha-dialog-header-title-height,
            calc(var(--ha-font-size-xl) + var(--ha-space-1))
          );
          font-size: var(--ha-font-size-xl);
          line-height: var(--ha-line-height-condensed);
          font-weight: var(--ha-font-weight-medium);
          color: var(--ha-dialog-header-title-color, var(--primary-text-color));
        }
        .header-subtitle {
          font-size: var(--ha-font-size-m);
          line-height: var(--ha-line-height-normal);
          color: var(
            --ha-dialog-header-subtitle-color,
            var(--secondary-text-color)
          );
        }
        @media all and (min-width: 450px) and (min-height: 500px) {
          .header-bar {
            padding: 0 var(--ha-space-2);
          }
        }
        .header-navigation-icon {
          flex: none;
          min-width: var(--ha-space-2);
          height: 100%;
          display: flex;
          flex-direction: row;
        }
        .header-action-items {
          flex: none;
          min-width: var(--ha-space-2);
          height: 100%;
          display: flex;
          flex-direction: row;
        }
      `]}};r([Df({type:String,attribute:"subtitle-position"})],ho.prototype,"subtitlePosition",2),r([Df({type:Boolean,reflect:!0,attribute:"show-border"})],ho.prototype,"showBorder",2),ho=r([nT("ha-dialog-header")],ho);Xe();var Y=class extends Li(lT){constructor(){super(...arguments);this.open=!1;this.type="standard";this.width="medium";this.preventScrimClose=!1;this.headerSubtitlePosition="below";this.flexContent=!1;this.withoutHeader=!1;this._open=!1;this._bodyScrolled=!1;this._handleShow=async e=>{e.eventPhase===Event.AT_TARGET&&(this._open=!0,Ri(e.currentTarget,!0),p(this,"opened"),await this.updateComplete,requestAnimationFrame(()=>{if(this._hassConfig?.auth.external&&Hr(this._hassConfig.auth.external)){let t=this._autofocusElement();t&&(t.id||(t.id="ha-dialog-autofocus"),this._hassConfig.auth.external.fireMessage({type:"focus_element",payload:{element_id:t.id}}));return}this._autofocusElement()?.focus()}))};this._handleAfterShow=e=>{e.eventPhase===Event.AT_TARGET&&p(this,"after-show")};this._handleAfterHide=e=>{e.eventPhase===Event.AT_TARGET&&(this._open=!1,this._setFullscreen(!1),Ri(e.currentTarget,!1),p(this,"closed"))}}connectedCallback(){super.connectedCallback(),this.addEventListener("dialog-set-fullscreen",this._handleFullscreenChanged)}get scrollableElement(){return this.bodyContainer}updated(e){super.updated(e),e.has("open")&&(this._open=this.open)}render(){return fo`
      <wa-dialog
        .open=${this._open}
        .lightDismiss=${!this.preventScrimClose}
        without-header
        .label=${this.accessibleLabel??this.headerTitle??""}
        aria-labelledby=${Af(this.ariaLabelledBy)}
        aria-describedby=${Af(this.ariaDescribedBy)}
        @keydown=${this._handleKeyDown}
        @wa-hide=${this._handleHide}
        @wa-show=${this._handleShow}
        @wa-after-show=${this._handleAfterShow}
        @wa-after-hide=${this._handleAfterHide}
      >
        ${this.withoutHeader?cT:fo`<slot name="header">
                <ha-dialog-header
                  .subtitlePosition=${this.headerSubtitlePosition}
                  .showBorder=${this._bodyScrolled}
                >
                  <slot name="headerNavigationIcon" slot="navigationIcon">
                    <ha-icon-button
                      data-dialog="close"
                      .label=${this._i18n?.localize?.("ui.common.close")??"Close"}
                      .path=${aT}
                    ></ha-icon-button>
                  </slot>
                  ${this.headerTitle!==void 0?fo`<span
                          slot="title"
                          class="title"
                          id="ha-dialog-title"
                        >
                          ${this.headerTitle}
                        </span>`:fo`<slot name="headerTitle" slot="title"></slot>`}
                  ${this.headerSubtitle!==void 0?fo`<span slot="subtitle"
                          >${this.headerSubtitle}</span
                        >`:fo`<slot
                          name="headerSubtitle"
                          slot="subtitle"
                        ></slot>`}
                  <slot name="headerActionItems" slot="actionItems"></slot>
                </ha-dialog-header>
              </slot>`}
        <div class="content-wrapper">
          <div class="body ha-scrollbar" @scroll=${this._handleBodyScroll}>
            <slot></slot>
          </div>
          ${this.renderScrollableFades()}
        </div>
        <slot name="footer" slot="footer"></slot>
      </wa-dialog>
    `}_autofocusElement(){let e=this.querySelector("[autofocus]");if(e)return e;for(let t of this.querySelectorAll("slot"))for(let o of t.assignedElements({flatten:!0})){if(o.matches("[autofocus]"))return o;let a=o.querySelector("[autofocus]");if(a)return a}return null}disconnectedCallback(){this.removeEventListener("dialog-set-fullscreen",this._handleFullscreenChanged),this._setFullscreen(!1),this._dialog&&Ri(this._dialog,!1),super.disconnectedCallback(),this._open=!1}_handleFullscreenChanged(e){if(!this._open){this._setFullscreen(e.detail);return}mo(()=>{this._setFullscreen(e.detail)})}_setFullscreen(e){this.toggleAttribute("fullscreen",e)}_handleBodyScroll(e){this._bodyScrolled=e.target.scrollTop>0}_handleKeyDown(e){e.key==="Escape"&&(this.preventScrimClose&&e.preventDefault(),e.stopPropagation(),e.currentTarget.open=!1)}_handleHide(e){if(e.eventPhase!==Event.AT_TARGET)return;let t=e.detail?.source===e.target.dialog;this.preventScrimClose&&t&&this.open&&e.preventDefault()}static get styles(){return[...super.styles,Qt,sT`
        wa-dialog {
          --full-width: var(
            --ha-dialog-width-full,
            min(95vw, var(--safe-width))
          );
          --width: min(var(--ha-dialog-width-md, 580px), var(--full-width));
          --spacing: var(--dialog-content-padding, var(--ha-space-6));
          --show-duration: var(--ha-dialog-show-duration, 200ms);
          --hide-duration: var(--ha-dialog-hide-duration, 200ms);
          --wa-color-surface-raised: var(
            --ha-dialog-surface-background,
            var(--card-background-color, var(--ha-color-surface-default))
          );
          --wa-panel-border-radius: var(
            --ha-dialog-border-radius,
            var(--ha-border-radius-3xl)
          );
          max-width: var(--ha-dialog-max-width, var(--safe-width));
        }
        @media (prefers-reduced-motion: reduce) {
          wa-dialog {
            --show-duration: 0ms;
            --hide-duration: 0ms;
          }
        }

        :host([width="small"]) wa-dialog {
          --width: min(var(--ha-dialog-width-sm, 320px), var(--full-width));
        }

        :host([width="large"]) wa-dialog {
          --width: min(var(--ha-dialog-width-lg, 1024px), var(--full-width));
        }

        :host([width="full"]) wa-dialog,
        :host([fullscreen]) wa-dialog {
          --width: var(--full-width);
        }

        :host([fullscreen]) wa-dialog::part(dialog) {
          min-height: var(--safe-height);
          max-height: var(--safe-height);
          margin-top: 0;
          transform: none;
        }

        :host([fullscreen]) .content-wrapper {
          overflow: hidden;
        }

        :host([fullscreen]) .body {
          overflow: hidden;
          padding: 0;
        }

        wa-dialog::part(dialog) {
          backdrop-filter: var(--ha-dialog-surface-backdrop-filter, none);
          box-shadow: var(--dialog-box-shadow, var(--wa-shadow-l));
          color: var(--primary-text-color);
          min-width: var(--width, var(--full-width));
          max-width: var(--width, var(--full-width));
          transition: var(--ha-dialog-width-transition, none);
          max-height: var(
            --ha-dialog-max-height,
            calc(var(--safe-height) - var(--ha-space-20))
          );
          min-height: var(--ha-dialog-min-height);
          margin-top: var(--dialog-surface-margin-top, auto);
          /* Used to offset the dialog from the safe areas when space is limited */
          transform: translate(
            calc(
              var(--safe-area-offset-left, 0px) - var(
                  --safe-area-offset-right,
                  0px
                )
            ),
            calc(
              var(--safe-area-offset-top, 0px) - var(
                  --safe-area-offset-bottom,
                  0px
                )
            )
          );
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        wa-dialog::part(dialog)::backdrop {
          backdrop-filter: var(
            --ha-dialog-scrim-backdrop-filter,
            var(--dialog-backdrop-filter, none)
          );
          background-color: var(--mdc-dialog-scrim-color, none);
        }

        @media all and (max-width: 450px), all and (max-height: 500px) {
          :host([type="standard"]) {
            --ha-dialog-border-radius: 0;
          }

          :host([type="standard"]) wa-dialog {
            /* Make the container fill the whole screen width and not the safe width */
            --full-width: var(--ha-dialog-width-full, 100vw);
            --width: var(--full-width);
          }

          :host([type="standard"]) wa-dialog::part(dialog) {
            /* Make the dialog fill the whole screen height and not the safe height */
            min-height: var(--ha-dialog-min-height, 100vh);
            min-height: var(--ha-dialog-min-height, 100dvh);
            max-height: var(--ha-dialog-max-height, 100vh);
            max-height: var(--ha-dialog-max-height, 100dvh);
            margin-top: 0;
            margin-bottom: 0;
            /* Use safe area as padding instead of the container size */
            padding-top: var(--safe-area-inset-top);
            padding-bottom: var(--safe-area-inset-bottom);
            padding-left: var(--safe-area-inset-left);
            padding-right: var(--safe-area-inset-right);
            /* Reset the transform to center the dialog */
            transform: none;
          }
        }

        .header-title-container {
          display: flex;
          align-items: center;
        }

        .header-title {
          margin: 0;
          margin-bottom: 0;
          color: var(--ha-dialog-header-title-color, var(--primary-text-color));
          font-size: var(
            --ha-dialog-header-title-font-size,
            var(--ha-font-size-2xl)
          );
          line-height: var(
            --ha-dialog-header-title-line-height,
            var(--ha-line-height-condensed)
          );
          font-weight: var(
            --ha-dialog-header-title-font-weight,
            var(--ha-font-weight-normal)
          );
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          margin-right: var(--ha-space-3);
        }

        wa-dialog::part(body) {
          padding: 0;
          display: flex;
          flex-direction: column;
          max-width: 100%;
          overflow: hidden;
        }

        .content-wrapper {
          position: relative;
          flex: 1;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }

        .body {
          position: var(--dialog-content-position, relative);
          padding: var(
            --dialog-content-padding,
            0 var(--ha-space-6) var(--ha-space-6) var(--ha-space-6)
          );
          overflow: auto;
          flex-grow: 1;
        }
        :host([flexcontent]) .body {
          max-width: 100%;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        wa-dialog::part(footer) {
          padding: 0;
        }

        ::slotted([slot="footer"]) {
          display: flex;
          padding: var(--ha-space-3) var(--ha-space-4) var(--ha-space-4)
            var(--ha-space-4);
          gap: var(--ha-space-3);
          justify-content: flex-end;
          align-items: center;
          width: 100%;
        }
      `]}};r([Rt({attribute:"aria-labelledby"})],Y.prototype,"ariaLabelledBy",2),r([Rt({attribute:"aria-describedby"})],Y.prototype,"ariaDescribedBy",2),r([Rt({type:Boolean,reflect:!0})],Y.prototype,"open",2),r([Rt({reflect:!0})],Y.prototype,"type",2),r([Rt({type:String,reflect:!0,attribute:"width"})],Y.prototype,"width",2),r([Rt({type:Boolean,reflect:!0,attribute:"prevent-scrim-close"})],Y.prototype,"preventScrimClose",2),r([Rt({attribute:"header-title"})],Y.prototype,"headerTitle",2),r([Rt({attribute:!1})],Y.prototype,"accessibleLabel",2),r([Rt({attribute:"header-subtitle"})],Y.prototype,"headerSubtitle",2),r([Rt({type:String,attribute:"header-subtitle-position"})],Y.prototype,"headerSubtitlePosition",2),r([Rt({type:Boolean,reflect:!0,attribute:"flexcontent"})],Y.prototype,"flexContent",2),r([Rt({type:Boolean,attribute:"without-header"})],Y.prototype,"withoutHeader",2),r([Xa()],Y.prototype,"_open",2),r([$f(".body")],Y.prototype,"bodyContainer",2),r([$f("wa-dialog")],Y.prototype,"_dialog",2),r([Xa(),g({context:I,subscribe:!0})],Y.prototype,"_i18n",2),r([Xa(),g({context:re,subscribe:!0})],Y.prototype,"_hassConfig",2),r([Xa()],Y.prototype,"_bodyScrolled",2),r([pT({passive:!0})],Y.prototype,"_handleBodyScroll",1),Y=r([dT("ha-dialog")],Y);import{css as uT,html as mT,LitElement as hT}from"lit";import{customElement as fT}from"lit/decorators.js";var Qa=class extends hT{render(){return mT`
      <footer>
        <slot name="secondaryAction"></slot>
        <slot name="primaryAction"></slot>
      </footer>
    `}static get styles(){return[uT`
        footer {
          display: flex;
          gap: var(--ha-space-3);
          justify-content: flex-end;
          align-items: center;
          width: 100%;
        }
      `]}};Qa=r([fT("ha-dialog-footer")],Qa);po();v();Fa();import{provide as bT}from"@lit/context";import yT from"deep-clone-simple";import{state as _T}from"lit/decorators.js";var Mf=(i,n)=>{if(i===n)return!0;if(i&&n&&typeof i=="object"&&typeof n=="object"){if(i.constructor!==n.constructor)return!1;let e,t;if(Array.isArray(i)){if(t=i.length,t!==n.length)return!1;for(e=t;e--!==0;)if(i[e]!==n[e])return!1;return!0}if(i instanceof Map&&n instanceof Map){if(i.size!==n.size)return!1;for(e of i.entries())if(!n.has(e[0]))return!1;for(e of i.entries())if(e[1]!==n.get(e[0]))return!1;return!0}if(i instanceof Set&&n instanceof Set){if(i.size!==n.size)return!1;for(e of i.entries())if(!n.has(e[0]))return!1;return!0}if(ArrayBuffer.isView(i)&&ArrayBuffer.isView(n)){if(t=i.length,t!==n.length)return!1;for(e=t;e--!==0;)if(i[e]!==n[e])return!1;return!0}if(i.constructor===RegExp)return i.source===n.source&&i.flags===n.flags;if(i.valueOf!==Object.prototype.valueOf)return i.valueOf()===n.valueOf();if(i.toString!==Object.prototype.toString)return i.toString()===n.toString();let o=Object.keys(i);if(t=o.length,t!==Object.keys(n).length)return!1;for(e=t;e--!==0;)if(!Object.prototype.hasOwnProperty.call(n,o[e]))return!1;for(e=t;e--!==0;){let a=o[e];if(i[a]!==n[a])return!1}return!0}return i!==i&&n!==n};import{createContext as gT}from"@lit/context";var uc="__default__",Rf=gT("dirtyState");var Ja=new Map,mc=()=>{let i=Array.from(Ja.values()).some(Boolean);i!==window.isDirtyState&&(window.isDirtyState=i,p(window,"dirty-state-changed",{isDirty:i}))},es=()=>i=>{class n extends i{constructor(){super(...arguments);this._dirtySlices=new Map;this._dirtyCompareFn=Ut;this._dirtyCloneFn=o=>o;this._dirtyStateContext=this._buildContextValue()}_normalizeEffective(o){return this._effectiveNormalize?this._effectiveNormalize(o):o}_buildContextValue(){let o=Array.from(this._dirtySlices.values());return{isDirty:o.some(({initial:a,current:s})=>!this._dirtyCompareFn(a,s)),isEffectiveDirty:o.some(({normalizedInitial:a,current:s})=>!this._dirtyCompareFn(a,this._normalizeEffective(s))),setState:(a,s)=>{this._writeSlice(s,a)},markClean:()=>{this._markDirtyStateClean()}}}_publishContext(){this._dirtyStateContext=this._buildContextValue()}get _blocksReload(){return this.isDirtyState}connectedCallback(){super.connectedCallback(),Ja.set(this,this._blocksReload),mc()}updated(o){super.updated(o),this.isConnected&&(Ja.set(this,this._blocksReload),mc())}disconnectedCallback(){Ja.delete(this),mc(),super.disconnectedCallback()}_writeSlice(o,a){let s=this._dirtySlices.get(o);if(!s){let l=this._dirtyCloneFn(a);this._dirtySlices.set(o,{initial:l,current:a,normalizedInitial:this._normalizeEffective(l)}),this._publishContext();return}this._dirtyCompareFn(s.current,a)||(s.current=a,this._publishContext())}_initDirtyTracking(o,a,s){switch(this._effectiveNormalize=s,o.type){case"deep":{let l={compareKeyOrder:o.compareKeyOrder};this._dirtyCompareFn=(c,u)=>Ut(c,u,l),this._dirtyCloneFn=c=>yT(c);break}case"shallow":this._dirtyCompareFn=(l,c)=>Mf(l,c),this._dirtyCloneFn=l=>l;break;default:this._dirtyCompareFn=o.compare,this._dirtyCloneFn=l=>l}if(this._dirtySlices.clear(),a!==void 0){let l=this._dirtyCloneFn(a);this._dirtySlices.set(uc,{initial:l,current:a,normalizedInitial:this._normalizeEffective(l)})}this._publishContext()}_updateDirtyState(o){this._writeSlice(uc,o)}_markDirtyStateClean(){for(let o of this._dirtySlices.values())o.initial=this._dirtyCloneFn(o.current),o.normalizedInitial=this._normalizeEffective(o.initial);this._publishContext()}_discardDirtyStateChanges(){for(let o of this._dirtySlices.values())o.current=this._dirtyCloneFn(o.initial);this._publishContext()}get isDirtyState(){return this._dirtyStateContext.isDirty}get isEffectiveDirtyState(){return this._dirtyStateContext.isEffectiveDirty}}return r([bT({context:Rf}),_T()],n.prototype,"_dirtyStateContext",2),n};Jt();var Ye=class extends es()(xT){constructor(){super(...arguments);this._data={};this._initialData={};this._open=!1;this._stack=[];this._handleNestedShowDialog=e=>{if(e.detail.dialogTag!=="dialog-form"||e.currentTarget!==this._form)return;let t=e.detail.dialogParams;if(!t.submit||!t.cancel)return;e.stopPropagation();let o=Wi();this._stack=[...this._stack,{params:this._params,initialData:this._initialData,data:this._data,scrollTop:this._dialog?.bodyContainer.scrollTop??0,focusTarget:o??void 0,error:this._error}],this._params=t,this._data=t.data||{},this._initialData=Of(this._data),this._error=void 0,this._resetDirtyTracking(),this._focusActiveForm(t)}}async showDialog(e){this._params=e,this._data=e.data||{},this._initialData=Of(this._data),this._open=!0,this._error=void 0,this._resetDirtyTracking()}closeDialog(){return this._open=!1,!0}_initialDirtyState(){return[...this._stack.map(e=>e.initialData),this._initialData]}_currentDirtyState(){return[...this._stack.map(e=>e.data),this._data]}_resetDirtyTracking(){this._initDirtyTracking({type:"deep"},this._initialDirtyState()),this._updateDirtyState(this._currentDirtyState())}_popStack(){if(!this._stack.length)return;let e=this._stack[this._stack.length-1];return this._stack=this._stack.slice(0,-1),this._params=e.params,this._initialData=e.initialData,this._data=e.data,this._error=e.error,this._resetDirtyTracking(),e}async _afterFormRender(){await this.updateComplete,await this._form?.updateComplete,await Gt()}async _waitForSelectorElements(){let e=this._form?.shadowRoot?.querySelectorAll("ha-selector");e?.length&&await Promise.all(Array.from(e,o=>"updateComplete"in o?o.updateComplete:void 0));let t=this._undefinedCustomElements(this._form);t.length&&(await Promise.all(t.map(o=>customElements.whenDefined(o))),await Gt())}_undefinedCustomElements(e){let t=new Set,o=a=>{a instanceof Element&&a.shadowRoot&&o(a.shadowRoot);for(let s of a.children)s.localName.includes("-")&&!customElements.get(s.localName)&&t.add(s.localName),o(s)};return e&&o(e),[...t]}_focusFirstControl(e=this._form){if(!e)return;let t=o=>{if(o instanceof Element&&o.shadowRoot){let a=t(o.shadowRoot);if(a)return a}for(let a of o.children){if(a instanceof HTMLElement&&a.matches("input, textarea, select, button"))return a;let s=t(a);if(s)return s}};t(e)?.focus()}async _focusActiveForm(e){await this._afterFormRender(),!(!this.isConnected||!this._open||this._params!==e)&&(await this._waitForSelectorElements(),!(!this.isConnected||!this._open||this._params!==e)&&this._focusFirstControl())}async _restoreFocusAndScroll(e,t,o){await this._afterFormRender(),!(!this.isConnected||!this._open||this._params!==t||!this._dialog)&&(o instanceof HTMLElement&&o.isConnected?o.focus():this._focusFirstControl(),this._dialog.bodyContainer.scrollTop=e)}_dialogClosed(){if(!this._closeState){this._params?.cancel?.();for(let e=this._stack.length-1;e>=0;e--)this._stack[e].params.cancel?.()}this._closeState!=="submitted"&&this._discardDirtyStateChanges(),this._closeState=void 0,this._stack=[],this._params=void 0,this._initialData={},this._data={},this._open=!1,this._error=void 0,p(this,"dialog-closed",{dialog:this.localName})}_submit(){if(this._form&&!this._form.reportValidity()){this._error={base:this.hass.localize("ui.components.form.validation_failed")};return}let e=this._params?.validate?.(this._data);if(e&&Object.keys(e).length){this._error=e;return}let t=this._params?.submit,o=this._data,a=this._popStack();if(!a){this._closeState="submitted",t?.(o),this._markDirtyStateClean(),this.closeDialog();return}t(o),this._restoreFocusAndScroll(a.scrollTop,a.params,a.focusTarget)}_cancel(){let e=this._params?.cancel,t=this._popStack();if(!t){this._closeState="canceled",e?.(),this.closeDialog();return}e(),this._restoreFocusAndScroll(t.scrollTop,t.params,t.focusTarget)}_valueChanged(e){let t=Array.from(this._forms).indexOf(e.currentTarget);if(t===-1)return;let o=e.detail.value;if(t===this._stack.length){this._data=o,this._error=void 0,this._updateDirtyState(this._currentDirtyState());return}t<this._stack.length&&(this._stack=this._stack.map((a,s)=>s===t?{...a,data:o,error:void 0}:a),this._updateDirtyState(this._currentDirtyState()))}render(){if(!this._params||!this.hass)return ET;let e=this._params,t=[...this._stack,{params:e,initialData:this._initialData,data:this._data,error:this._error}];return Lf`
      <ha-dialog
        .open=${this._open}
        header-title=${e.title}
        .preventScrimClose=${this.isDirtyState}
        @closed=${this._dialogClosed}
      >
        ${t.map((o,a)=>{let s=a===t.length-1;return Lf`
            <ha-form
              ?hidden=${!s}
              ?autofocus=${s}
              .hass=${this.hass}
              .computeLabel=${o.params.computeLabel}
              .computeHelper=${o.params.computeHelper}
              .data=${o.data}
              .schema=${o.params.schema}
              .error=${o.error}
              @value-changed=${this._valueChanged}
              @show-dialog=${this._handleNestedShowDialog}
            >
            </ha-form>
          `})}
        <ha-dialog-footer slot="footer">
          <ha-button
            slot="secondaryAction"
            appearance="plain"
            @click=${this._cancel}
          >
            ${e.cancelText||this.hass.localize("ui.common.cancel")}
          </ha-button>
          <ha-button slot="primaryAction" @click=${this._submit}>
            ${e.submitText||this.hass.localize("ui.common.save")}
          </ha-button>
        </ha-dialog-footer>
      </ha-dialog>
    `}};Ye.styles=[jn,vT``],r([ST({attribute:!1})],Ye.prototype,"hass",2),r([go()],Ye.prototype,"_params",2),r([go()],Ye.prototype,"_data",2),r([go()],Ye.prototype,"_open",2),r([go()],Ye.prototype,"_closeState",2),r([go()],Ye.prototype,"_stack",2),r([go()],Ye.prototype,"_error",2),r([Ff("ha-dialog")],Ye.prototype,"_dialog",2),r([Ff("ha-form:not([hidden])")],Ye.prototype,"_form",2),r([CT("ha-form")],Ye.prototype,"_forms",2),Ye=r([wT("dialog-form")],Ye);import{mdiMicrophone as ak,mdiMicrophoneOff as sk}from"@mdi/js";import{css as lk,html as Ir,LitElement as ck,nothing as ss}from"lit";import{customElement as dk,property as pk,query as Jf,state as Dr}from"lit/decorators.js";import{ifDefined as uk}from"lit/directives/if-defined.js";var zf=(i,n)=>{let e=new AudioContext;e.resume().catch(()=>{});let t=e.createAnalyser();t.fftSize=512,e.createMediaStreamSource(new MediaStream([i])).connect(t);let o=new Float32Array(t.fftSize),a=0,s=-1,l=0,c=()=>{t.getFloatTimeDomainData(o);let u=0;for(let b of o)u+=b*b;let m=20*Math.log10(Math.sqrt(u/o.length)),f=Math.min(1,Math.max(0,(m+60)/50));a=Math.max(f,a*.95);let h=Math.round(a*20)/20;h!==s&&(s=h,n(h)),l=requestAnimationFrame(c)};return c(),()=>{cancelAnimationFrame(l),e.close()}};L();He();v();L();import{mdiClose as TT}from"@mdi/js";import{createContext as kT,provide as IT}from"@lit/context";import{css as DT,html as ai,LitElement as $T,nothing as AT}from"lit";import{customElement as MT,property as rt,state as Nf}from"lit/decorators.js";var Pf=(i,n)=>{let e=matchMedia(i),t=o=>n(o.matches);return e.addEventListener("change",t),n(e.matches),()=>e.removeEventListener("change",t)};F();Ys();Xe();var hc=kT("adaptiveDialogMode"),RT="(max-width: 870px), (max-height: 500px)",se=class extends $T{constructor(){super(...arguments);this.open=!1;this.type="standard";this.width="medium";this.preventScrimClose=!1;this.headerSubtitlePosition="below";this.allowModeChange=!1;this.withoutHeader=!1;this.hideCloseButton=!1;this.flexContent=!1;this.mode="dialog";this._modeSet=!1}connectedCallback(){super.connectedCallback(),this._unsubMediaQuery=Pf(RT,e=>{(!this._modeSet||this.allowModeChange)&&(this.mode=e?"bottom-sheet":"dialog",this._modeSet=!0)})}get _defaultAriaLabelledBy(){return this.ariaLabelledBy||(this.headerTitle!==void 0?"ha-dialog-title":void 0)}_renderCloseButton(e){return this.hideCloseButton?ai`<span slot=${e}></span>`:ai`
      <slot name="headerNavigationIcon" slot=${e}>
        <ha-icon-button
          data-dialog="close"
          .label=${this._i18n?.localize?.("ui.common.close")??"Close"}
          .path=${TT}
        ></ha-icon-button>
      </slot>
    `}_renderHeaderContent(){return ai`
      <ha-dialog-header .subtitlePosition=${this.headerSubtitlePosition}>
        ${this._renderCloseButton("navigationIcon")}
        ${this.headerTitle!==void 0?ai`<span slot="title" class="title" id="ha-dialog-title">
                ${this.headerTitle}
              </span>`:ai`<slot name="headerTitle" slot="title"></slot>`}
        ${this.headerSubtitle!==void 0?ai`<span slot="subtitle">${this.headerSubtitle}</span>`:ai`<slot name="headerSubtitle" slot="subtitle"></slot>`}
        <slot name="headerActionItems" slot="actionItems"></slot>
      </ha-dialog-header>
    `}disconnectedCallback(){super.disconnectedCallback(),this._unsubMediaQuery?.(),this._unsubMediaQuery=void 0,this._modeSet=!1}render(){return this.mode==="bottom-sheet"?ai`
        <ha-bottom-sheet
          .accessibleLabel=${this.accessibleLabel??this.headerTitle}
          .ariaLabelledBy=${this.ariaLabelledBy}
          .ariaDescribedBy=${this.ariaDescribedBy}
          .flexContent=${this.flexContent}
          .open=${this.open}
          .preventScrimClose=${this.preventScrimClose}
        >
          ${this.withoutHeader?AT:ai`
                  <slot name="header" slot="header"
                    >${this._renderHeaderContent()}</slot
                  >
                `}
          <slot></slot>
          <slot name="footer" slot="footer"></slot>
        </ha-bottom-sheet>
      `:ai`
      <ha-dialog
        .open=${this.open}
        .type=${this.type}
        .width=${this.width}
        .preventScrimClose=${this.preventScrimClose}
        .ariaLabelledBy=${this.ariaLabelledBy}
        .ariaDescribedBy=${this.ariaDescribedBy}
        .headerTitle=${this.headerTitle}
        .accessibleLabel=${this.accessibleLabel}
        .headerSubtitle=${this.headerSubtitle}
        .headerSubtitlePosition=${this.headerSubtitlePosition}
        .flexContent=${this.flexContent}
        .withoutHeader=${this.withoutHeader}
      >
        ${this._renderCloseButton("headerNavigationIcon")}
        <slot name="headerTitle" slot="headerTitle"></slot>
        <slot name="headerSubtitle" slot="headerSubtitle"></slot>
        <slot name="headerActionItems" slot="headerActionItems"></slot>
        <slot></slot>
        <slot name="footer" slot="footer"></slot>
      </ha-dialog>
    `}static get styles(){return[DT`
        ha-bottom-sheet {
          --ha-bottom-sheet-border-radius: var(--ha-border-radius-2xl);
          --ha-bottom-sheet-surface-background: var(
            --ha-dialog-surface-background,
            var(--card-background-color, var(--ha-color-surface-default))
          );
          --ha-bottom-sheet-padding: 0 var(--safe-area-inset-right)
            var(--safe-area-inset-bottom) var(--safe-area-inset-left);
          --ha-bottom-sheet-content-padding: var(
            --dialog-content-padding,
            0 var(--ha-space-6) var(--ha-space-6) var(--ha-space-6)
          );
        }
      `]}};r([rt({attribute:"aria-labelledby"})],se.prototype,"ariaLabelledBy",2),r([rt({attribute:"aria-describedby"})],se.prototype,"ariaDescribedBy",2),r([rt({type:Boolean,reflect:!0})],se.prototype,"open",2),r([rt({reflect:!0})],se.prototype,"type",2),r([rt({type:String,reflect:!0,attribute:"width"})],se.prototype,"width",2),r([rt({type:Boolean,reflect:!0,attribute:"prevent-scrim-close"})],se.prototype,"preventScrimClose",2),r([rt({attribute:"header-title"})],se.prototype,"headerTitle",2),r([rt({attribute:!1})],se.prototype,"accessibleLabel",2),r([rt({attribute:"header-subtitle"})],se.prototype,"headerSubtitle",2),r([rt({type:String,attribute:"header-subtitle-position"})],se.prototype,"headerSubtitlePosition",2),r([rt({type:Boolean,attribute:"allow-mode-change"})],se.prototype,"allowModeChange",2),r([rt({type:Boolean,attribute:"without-header"})],se.prototype,"withoutHeader",2),r([rt({type:Boolean,attribute:"hide-close-button"})],se.prototype,"hideCloseButton",2),r([rt({type:Boolean,reflect:!0,attribute:"flexcontent"})],se.prototype,"flexContent",2),r([IT({context:hc}),Nf()],se.prototype,"mode",2),r([Nf(),g({context:I,subscribe:!0})],se.prototype,"_i18n",2),se=r([MT("ha-adaptive-dialog")],se);ct();He();import{ResizeController as HT}from"@lit-labs/observers/resize-controller.js";import{mdiFullscreen as BT,mdiFullscreenExit as WT,mdiMagnifyMinusOutline as qT,mdiPictureInPictureBottomRight as jT,mdiPictureInPictureBottomRightOutline as KT,mdiPlay as GT,mdiVolumeHigh as YT,mdiVolumeOff as ZT}from"@mdi/js";import{css as XT,html as si,LitElement as QT,nothing as Bt}from"lit";import{customElement as JT,property as os,query as ns,state as ot}from"lit/decorators.js";import{classMap as yo}from"lit/directives/class-map.js";import{styleMap as as}from"lit/directives/style-map.js";var gc=class{constructor(n=window.localStorage){this._storage={};this._listeners={};this.storage=n,this.storage===window.localStorage&&window.addEventListener("storage",e=>{e.key&&this.hasKey(e.key)&&(this._storage[e.key]=e.newValue?JSON.parse(e.newValue):e.newValue,this._listeners[e.key]&&this._listeners[e.key].forEach(t=>t(e.oldValue?JSON.parse(e.oldValue):e.oldValue,this._storage[e.key])))})}addFromStorage(n){if(!this._storage[n]){let e=this.storage.getItem(n);e&&(this._storage[n]=JSON.parse(e))}}subscribeChanges(n,e){let t=this._listeners[n];return t?t.push(e):this._listeners[n]=[e],()=>{this.unsubscribeChanges(n,e)}}unsubscribeChanges(n,e){if(!(n in this._listeners))return;let t=this._listeners[n].indexOf(e);t!==-1&&this._listeners[n].splice(t,1)}hasKey(n){return n in this._storage}getValue(n){return n in this._storage||this.addFromStorage(n),this._storage[n]}setValue(n,e){let t=this._storage[n];this._storage[n]=e;try{e===void 0?this.storage.removeItem(n):this.storage.setItem(n,JSON.stringify(e))}catch{}finally{this._listeners[n]&&this._listeners[n].forEach(o=>o(t,e))}}},fc={},LT=(i="localStorage")=>(i in fc||(fc[i]=new gc(window[i])),fc[i]);function Vf(i){return(n,e)=>{if(typeof e=="object")throw new Error("This decorator does not support this compilation type.");let t=LT(i.storage),o=i.key||String(e);t.addFromStorage(o);let a=i.subscribe!==!1?f=>t.subscribeChanges(o,(h,b)=>{f.requestUpdate(e,h)}):void 0,s=()=>t.hasKey(o)?i.deserializer?i.deserializer(t.getValue(o)):t.getValue(o):void 0,l=(f,h)=>{let b;i.state&&(b=s()),t.setValue(o,i.serializer?i.serializer(h):h),i.state&&f.requestUpdate(e,b)},c=n.performUpdate;if(n.performUpdate=function(){this.__initialized=!0,c.call(this)},i.subscribe){let f=n.connectedCallback,h=n.disconnectedCallback,b=new WeakMap;n.connectedCallback=function(){f.call(this);let R=this;if(R.__unbsubLocalStorage||(R.__unbsubLocalStorage=a?.(this)),b.has(R)){let P=b.get(R);b.delete(R),P!==t.getValue(o)&&R.requestUpdate(e,P)}},n.disconnectedCallback=function(){h.call(this);let R=this;R.__unbsubLocalStorage?.(),R.__unbsubLocalStorage=void 0,b.set(R,t.getValue(o))}}let u=Object.getOwnPropertyDescriptor(n,e),m;if(u===void 0)m={get(){return s()},set(f){(this.__initialized||s()===void 0)&&l(this,f)},configurable:!0,enumerable:!0};else{let f=u.set;m={...u,get(){return s()},set(h){(this.__initialized||s()===void 0)&&l(this,h),f?.call(this,h)}}}Object.defineProperty(n,e,m)}}cn();v();ee();import{mdiAppleKeyboardCommand as x5}from"@mdi/js";import{html as w5}from"lit";var Uf=/Mac/i.test(navigator.userAgent);var Hf=i=>Uf?"\u2318":i("ui.dialogs.shortcuts.keys.ctrl");Lr();So();v();var Bf=(i,n)=>p(i,"show-dialog",{dialogTag:"dialog-camera-stream-info",dialogImport:()=>Promise.resolve().then(()=>_(y(),1)),dialogParams:n});Xe();ee();He();import{css as FT,html as OT,LitElement as zT,nothing as PT}from"lit";import{customElement as NT,property as VT,state as UT}from"lit/decorators.js";var Tr=class extends zT{render(){let n=this.status;if(!n)return PT;let e=n.disconnected?"disconnected":n.unavailable?"unavailable":n.connecting||!n.type?"connecting":"live";return OT`
      <button type="button" class=${e} aria-describedby="details">
        <span class="dot"></span>
        <span class="label"
          >${this._localize(`ui.components.camera-player.${e}`)}</span
        >
      </button>
      <span id="details" hidden
        >${this._localize("ui.components.camera-player.show_details")}</span
      >
    `}};Tr.styles=FT`
    :host {
      display: inline-flex;
    }

    /* Readable on a dark and on a bright picture */
    button {
      display: inline-flex;
      align-items: center;
      gap: var(--ha-space-1);
      height: 28px;
      padding-inline: var(--ha-space-2);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: var(--ha-border-radius-pill);
      background-color: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--ha-color-white);
      font-family: inherit;
      font-size: var(--ha-font-size-s);
      font-weight: var(--ha-font-weight-medium);
      line-height: 1;
      cursor: pointer;
    }

    button:focus-visible {
      outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width)
        var(--ha-color-white);
      outline-offset: var(--wa-focus-ring-offset);
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: var(--ha-border-radius-circle);
      background-color: var(--ha-color-green-60);
    }

    .connecting .dot {
      background-color: rgba(255, 255, 255, 0.8);
      animation: pulse 1.2s ease-in-out infinite;
    }

    .unavailable .dot {
      background-color: rgba(255, 255, 255, 0.5);
    }

    .disconnected .dot {
      background-color: var(--ha-color-red-60);
    }

    @keyframes pulse {
      50% {
        opacity: 0.3;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .connecting .dot {
        animation: none;
      }
    }
  `,r([UT(),B()],Tr.prototype,"_localize",2),r([VT({attribute:!1})],Tr.prototype,"status",2),Tr=r([NT("ha-camera-stream-badge")],Tr);var bo={scale:1,x:0,y:0},is=5,kr=i=>i.scale>1,bc=({width:i,height:n},e)=>{if(!e?.width||!e.height||!i||!n)return{width:i,height:n,picture:{x:0,y:0,width:i,height:n}};let t=Math.min(i/e.width,n/e.height),o=e.width*t,a=e.height*t;return{width:i,height:n,picture:{x:(i-o)/2,y:(n-a)/2,width:o,height:a}}},Wf=(i,n,e,t,o)=>{let a=o*n;if(a<=e)return(e-a)/2-t*n;let s=e-(t+o)*n,l=0-t*n;return Math.min(l,Math.max(s,i))},ts=({scale:i,x:n,y:e},t,o=is)=>{let a=Math.min(Math.max(i,1),o);if(a===1)return bo;let{picture:s}=t;return{scale:a,x:Wf(n,a,t.width,s.x,s.width),y:Wf(e,a,t.height,s.y,s.height)}},rs=(i,n,e,t,o=is)=>{let a=Math.min(Math.max(n,1),o),s=a/i.scale;return ts({scale:a,x:e.x-(e.x-i.x)*s,y:e.y-(e.y-i.y)*s},t,o)},yc=(i,n,e,t,o=is)=>ts({...i,x:i.x+n,y:i.y+e},t,o),qf=(i,n,e,t=is)=>{let{scale:o}=i,a=n.picture,s=e.picture;if(!kr(i)||!a.width||!a.height)return ts(i,e,t);let l=((n.width/2-i.x)/o-a.x)/a.width,c=((n.height/2-i.y)/o-a.y)/a.height;return ts({scale:o,x:e.width/2-(s.x+l*s.width)*o,y:e.height/2-(s.y+c*s.height)*o},e,t)},jf=({scale:i,x:n,y:e},{width:t,height:o,picture:a})=>{if(!a.width||!a.height)return{x:0,y:0,width:1,height:1};let s=Math.max(0,(-n/i-a.x)/a.width),l=Math.min(1,((t-n)/i-a.x)/a.width),c=Math.max(0,(-e/i-a.y)/a.height),u=Math.min(1,((o-e)/i-a.y)/a.height);return{x:s,y:c,width:l-s,height:u-c}};var ek=3e3,tk=1500,ik=10,rk=300,ok=.0025,Kf=64,nk=16/9,z=class extends QT{constructor(){super(...arguments);this.allowExoPlayer=!1;this.keepAwake=!1;this.fill=!1;this._status={connecting:!0,hasAudio:!1};this._streamInfoCallbacks=new Set;this._muted=!1;this._controlsVisible=!0;this._zoom=bo;this._gesture=!1;this._fullscreen=!1;this._pictureInPicture=!1;this._wheelHint=!1;this._paused=!1;this._playingBeforeFullscreen=!1;this._pointers=new Map;this._multiPointer=!1;this._zoomViewport=bc({width:0,height:0});this._viewportResize=new HT(this,{target:null,skipInitial:!0,callback:()=>this._refitZoom()});this._inputChanged=e=>{this._lastInput=e.type==="keydown"?"keyboard":e.pointerType};this._videoRequest=0;this._wakeLockRequest=0;this._wheelListener={handleEvent:e=>this._wheel(e),passive:!1};this._visibilityChanged=()=>{this._requestWakeLock(),this._resumeAfterEnteringFullscreen()};this._requestWakeLock=async()=>{if(!this.keepAwake||!this.isConnected||this._wakeLock||document.visibilityState!=="visible"||!("wakeLock"in navigator))return;let e=++this._wakeLockRequest;try{let t=await navigator.wakeLock.request("screen");if(e!==this._wakeLockRequest){t.release();return}this._wakeLock=t,t.addEventListener("release",()=>{this._wakeLock===t&&(this._wakeLock=void 0)})}catch{}};this._showControls=()=>{this._controlsVisible=!0,this._scheduleHideControls()};this._subscribeStreamInfo=e=>(this._streamInfoCallbacks.add(e),e(this._streamInfo()),()=>{this._streamInfoCallbacks.delete(e)});this._updatePaused=()=>{let e=this._video;this._paused=!!(e?.paused&&(e.srcObject||e.currentSrc)),this._resumeAfterEnteringFullscreen()};this._pictureInPictureChanged=e=>{this._pictureInPicture=e.type==="enterpictureinpicture"};this._fullscreenChanged=()=>{let e=this.shadowRoot?.fullscreenElement??("webkitFullscreenElement"in document?document.webkitFullscreenElement:null);this._fullscreen=!!(this._player&&e===this._player),this._resumeAfterEnteringFullscreen()};this._updatePictureSize=()=>{let e=this._stream?.pictureSize;e&&(e.width!==this._pictureSize?.width||e.height!==this._pictureSize.height)&&(this._pictureSize=e,this._storeAspectRatio(e.width/e.height)),this._refitZoom()};this._refitZoom=()=>{let e=this._zoomViewport;if(!kr(this._zoom)||!this._viewport||!e.width)return;let{viewport:t}=this._measureViewport();!t.width||!t.height||(this._zoom=qf(this._zoom,e,t))}}get microphoneTrack(){return this._stream?.microphoneTrack}async toggleMicrophone(){await this._stream?.toggleMicrophone()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._visibilityChanged),this.hasUpdated&&this._requestWakeLock(),document.addEventListener("fullscreenchange",this._fullscreenChanged),document.addEventListener("webkitfullscreenchange",this._fullscreenChanged);let e={capture:!0,passive:!0};document.addEventListener("keydown",this._inputChanged,e),document.addEventListener("pointerdown",this._inputChanged,e),this._controlsVisible&&this._scheduleHideControls()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._visibilityChanged),this._releaseWakeLock(),document.removeEventListener("fullscreenchange",this._fullscreenChanged),document.removeEventListener("webkitfullscreenchange",this._fullscreenChanged),document.removeEventListener("keydown",this._inputChanged,!0),document.removeEventListener("pointerdown",this._inputChanged,!0),clearTimeout(this._controlsTimeout),clearTimeout(this._wheelHintTimeout),this._streamInfoCallbacks.clear(),this._unbindVideo(this._video),this._video=void 0,this._pointers.clear()}willUpdate(e){super.willUpdate(e);let t=e.get("stateObj");t&&t.entity_id!==this.stateObj?.entity_id&&(this._zoom=bo,this._pictureSize=void 0,this._posterSize=void 0)}firstUpdated(){this._viewport&&this._viewportResize.observe(this._viewport)}updated(e){super.updated(e);let t=this._aspectRatio();if(t!==this._firedAspectRatio&&(this._firedAspectRatio=t,p(this,"camera-aspect-ratio-changed",{aspectRatio:t})),e.has("keepAwake")&&(this.keepAwake?this._requestWakeLock():this._releaseWakeLock()),e.has("_video")&&(this._unbindVideo(e.get("_video")),this._bindVideo(this._video)),e.has("_status")||e.has("_capabilities")){let o=this._streamInfo();this._streamInfoCallbacks.forEach(a=>a(o))}}render(){if(!this.stateObj)return Bt;let e=this._status,t=!!e.inApp,o=!t&&kr(this._zoom),a=this._controlsVisible||e.connecting||!!e.unavailable||!!e.disconnected;return si`
      <div
        class=${yo({player:!0,fullscreen:this._fullscreen,idle:!this._controlsVisible})}
        @pointermove=${this._pointerMove}
        @pointerleave=${this._pointerLeave}
        @focusin=${this._showControls}
      >
        <div
          class=${yo({viewport:!0,zoomed:o,"camera-player-zoomed":o,gesture:this._gesture})}
          style=${as({aspectRatio:this._fullscreen||this.fill?void 0:String(this._aspectRatio())})}
          @pointerdown=${this._pointerDown}
          @pointerup=${this._pointerUp}
          @pointercancel=${this._pointerCancel}
          @lostpointercapture=${this._pointerCancel}
          @dblclick=${this._doubleClick}
          @dragstart=${this._preventDrag}
          @wheel=${this._wheelListener}
        >
          <ha-camera-stream
            .stateObj=${this.stateObj}
            .allowExoPlayer=${this.allowExoPlayer}
            .muted=${this._muted}
            mjpeg-video
            measure-poster
            style=${as({"--picture-aspect-ratio":this.fill?String(this._aspectRatio()):void 0,transform:o?`translate(${this._zoom.x}px, ${this._zoom.y}px) scale(${this._zoom.scale})`:void 0})}
            @camera-stream-status-changed=${this._statusChanged}
            @load=${this._updateVideo}
            @camera-capabilities-changed=${this._capabilitiesChanged}
            @camera-poster-size-changed=${this._posterSizeChanged}
          ></ha-camera-stream>
          ${e.unavailable?si`<ha-camera-placeholder></ha-camera-placeholder>`:Bt}
        </div>
        ${t?Bt:this._renderControls(e,o,a)}
      </div>
    `}_renderControls(e,t,o){return si`
      ${this._paused&&!e.connecting&&!e.unavailable&&!e.disconnected?si`<ha-icon-button
              class="control pinned play"
              .label=${this._localize("ui.components.camera-player.play")}
              .path=${GT}
              @click=${this._ensurePlaying}
            ></ha-icon-button>`:Bt}
      <div class=${yo({overlay:!0,visible:this._controlsVisible})}>
        <div class="row">
          <ha-camera-stream-badge
            class=${yo({visible:o})}
            .status=${e}
            @click=${this._showStreamInfo}
          ></ha-camera-stream-badge>
          <div class="group">
            ${this._wheelHint?si`<span class="wheel-hint" aria-hidden="true">
                    ${this._localize("ui.components.camera-player.zoom_hint",{modifier:Hf(this._localize)})}
                  </span>`:Bt}
            ${t?this._renderMinimap():Bt}
            ${t?si`<ha-icon-button
                    class="control"
                    .label=${this._localize("ui.components.camera-player.reset_zoom")}
                    .path=${qT}
                    @click=${this._resetZoom}
                  ></ha-icon-button>`:Bt}
          </div>
        </div>
        <div class="row">
          <div class="group">
            ${e.hasAudio?si`<ha-icon-button
                    class=${yo({control:!0,pinned:this._muted})}
                    .label=${this._localize(this._muted?"ui.components.camera-player.unmute":"ui.components.camera-player.mute")}
                    .path=${this._muted?ZT:YT}
                    @click=${this._toggleMute}
                  ></ha-icon-button>`:Bt}
          </div>
          <div class="group">
            ${this._supportsPictureInPicture()?si`<ha-icon-button
                    class="control"
                    .label=${this._localize(this._pictureInPicture?"ui.components.camera-player.exit_picture_in_picture":"ui.components.camera-player.picture_in_picture")}
                    .path=${this._pictureInPicture?KT:jT}
                    @click=${this._togglePictureInPicture}
                  ></ha-icon-button>`:Bt}
            ${this._supportsFullscreen()?si`<ha-icon-button
                    class="control"
                    .label=${this._localize(this._fullscreen?"ui.components.camera-player.exit_fullscreen":"ui.components.camera-player.fullscreen")}
                    .path=${this._fullscreen?WT:BT}
                    @click=${this._toggleFullscreen}
                  ></ha-icon-button>`:Bt}
          </div>
        </div>
      </div>
    `}_renderMinimap(){let{width:e,height:t}=this._zoomViewport.picture;if(!e||!t)return Bt;let o=Math.max(e,t),a=jf(this._zoom,this._zoomViewport);return si`<div
      class=${yo({minimap:!0,gesture:this._gesture})}
      style=${as({width:`${Kf*e/o}px`,height:`${Kf*t/o}px`})}
      aria-hidden="true"
    >
      <div
        class="area"
        style=${as({left:`${a.x*100}%`,top:`${a.y*100}%`,width:`${a.width*100}%`,height:`${a.height*100}%`})}
      ></div>
    </div>`}_releaseWakeLock(){this._wakeLockRequest++,this._wakeLock?.release(),this._wakeLock=void 0}_scheduleHideControls(){clearTimeout(this._controlsTimeout),this._controlsTimeout=window.setTimeout(()=>{if(this._controlsTimeout=void 0,this._lastInput==="mouse"&&this._overlay?.querySelector(".control:hover, ha-camera-stream-badge:hover")||this._hasKeyboardFocus()){this._scheduleHideControls();return}this._controlsVisible=!1},ek)}_hasKeyboardFocus(){return!!(this._lastInput==="keyboard"&&this.shadowRoot&&Wi(this.shadowRoot)?.matches(":focus-visible"))}_hideControls(){clearTimeout(this._controlsTimeout),this._controlsTimeout=void 0,this._controlsVisible=!1}_statusChanged(e){let t=this._status;this._status=e.detail,(e.detail.inApp||e.detail.unavailable)&&(this._zoom=bo),(t.connecting!==e.detail.connecting||t.unavailable!==e.detail.unavailable||t.disconnected!==e.detail.disconnected)&&this._showControls(),(t.connecting!==e.detail.connecting||t.type!==e.detail.type)&&this._updateVideo()}_capabilitiesChanged(e){this._capabilities=e.detail.capabilities}_aspectRatio(){if(this._pictureSize)return this._pictureSize.width/this._pictureSize.height;let e=this.stateObj&&this._storedAspectRatios?.[this.stateObj.entity_id];return e||(this._posterSize?this._posterSize.width/this._posterSize.height:nk)}_posterSizeChanged(e){this._posterSize=e.detail.size}_streamInfo(){return{status:this._status,supportedTypes:this._capabilities?.frontend_stream_types}}_showStreamInfo(){Bf(this,{subscribe:this._subscribeStreamInfo})}async _updateVideo(){let e=++this._videoRequest;await Gt(),e===this._videoRequest&&(this._video=this._stream?.videoElement,this._updatePictureSize(),await this.updateComplete,this._status.connecting||this._ensurePlaying())}async _ensurePlaying(){let e=this._video;if(!(!e||!e.paused||!e.srcObject&&!e.currentSrc))try{await e.play()}catch(t){t instanceof DOMException&&t.name==="NotAllowedError"&&(this._muted=!0,e.muted=!0,await e.play().catch(()=>{e===this._video&&(this._paused=!0)}))}}_bindVideo(e){if(!e){this._pictureInPicture=!1,this._paused=!1;return}for(let t of["play","pause","emptied"])e.addEventListener(t,this._updatePaused);e.addEventListener("resize",this._updatePictureSize),this._paused=!1,e.addEventListener("enterpictureinpicture",this._pictureInPictureChanged),e.addEventListener("leavepictureinpicture",this._pictureInPictureChanged),this._pictureInPicture=!1}_unbindVideo(e){for(let t of["play","pause","emptied"])e?.removeEventListener(t,this._updatePaused);e?.removeEventListener("resize",this._updatePictureSize),e?.removeEventListener("enterpictureinpicture",this._pictureInPictureChanged),e?.removeEventListener("leavepictureinpicture",this._pictureInPictureChanged)}_toggleMute(){this._muted=!this._muted,this._muted||this._ensurePlaying()}_supportsPictureInPicture(){return!!(this._video&&document.pictureInPictureEnabled&&!this._video.disablePictureInPicture)}async _togglePictureInPicture(){try{this._pictureInPicture?await document.exitPictureInPicture():await this._stream?.requestPictureInPicture()}catch{}}_supportsFullscreen(){let e=this._video;return document.fullscreenEnabled||"webkitFullscreenEnabled"in document&&!!document.webkitFullscreenEnabled||!!e?.webkitSupportsFullscreen}_resumeAfterEnteringFullscreen(){Si&&this._playingBeforeFullscreen&&this._paused&&document.visibilityState==="visible"&&Ms()&&(this._playingBeforeFullscreen=!1,this._ensurePlaying())}async _toggleFullscreen(){let e=this._player;if(e)try{if(this._fullscreen){document.exitFullscreen?await document.exitFullscreen():"webkitExitFullscreen"in document&&document.webkitExitFullscreen();return}this._playingBeforeFullscreen=!!(this._video&&!this._video.paused),pd(),e.requestFullscreen?await e.requestFullscreen():"webkitRequestFullscreen"in e?e.webkitRequestFullscreen():this._video?.webkitEnterFullscreen?.()}catch{ud()}}_storeAspectRatio(e){let t=this.stateObj?.entity_id;!t||this._storedAspectRatios?.[t]===e||(this._storedAspectRatios={...this._storedAspectRatios,[t]:e})}_measureViewport(){let e=this._viewport.getBoundingClientRect();return this._zoomViewport=bc({width:e.width,height:e.height},this._stream?.pictureSize??this._pictureSize??this._posterSize),{rect:e,viewport:this._zoomViewport}}_canZoom(){return!this._status.inApp&&!this._status.unavailable}_resetZoom(){this._zoom=bo}_wheel(e){if(!this._viewport||!this._canZoom())return;if(!e.ctrlKey&&!e.metaKey){this._showWheelHint();return}e.preventDefault(),this._hideWheelHint();let{rect:t,viewport:o}=this._measureViewport(),a=e.deltaMode===WheelEvent.DOM_DELTA_LINE?e.deltaY*33:e.deltaY,s=Math.max(-100,Math.min(100,a));this._zoom=rs(this._zoom,this._zoom.scale*Math.exp(-s*ok),{x:e.clientX-t.left,y:e.clientY-t.top},o)}_showWheelHint(){this._wheelHint=!0,clearTimeout(this._wheelHintTimeout),this._wheelHintTimeout=window.setTimeout(()=>{this._wheelHint=!1},tk)}_hideWheelHint(){clearTimeout(this._wheelHintTimeout),this._wheelHint=!1}_preventDrag(e){e.preventDefault()}_doubleClick(e){if(!this._viewport||!this._canZoom())return;if(kr(this._zoom)){this._resetZoom();return}let{rect:t,viewport:o}=this._measureViewport();this._zoom=rs(this._zoom,2,{x:e.clientX-t.left,y:e.clientY-t.top},o)}_pointerDown(e){this._status.inApp||e.pointerType==="mouse"&&e.button!==0||(this._pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,startTime:e.timeStamp,type:e.pointerType}),e.currentTarget.setPointerCapture(e.pointerId),this._pointers.size>1&&(this._multiPointer=!0),(this._multiPointer||kr(this._zoom))&&(this._gesture=!0))}_pointerMove(e){e.pointerType==="mouse"&&!this._pointers.size&&(this._hasKeyboardFocus()||(this._lastInput="mouse"),this._showControls());let t=this._pointers.get(e.pointerId);if(!t||!this._viewport||!this._canZoom())return;let{rect:o,viewport:a}=this._measureViewport();if(this._pointers.size===2){let[c,u]=[...this._pointers.values()],m=Math.hypot(c.x-u.x,c.y-u.y),f={x:(c.x+u.x)/2,y:(c.y+u.y)/2};t.x=e.clientX,t.y=e.clientY;let h=Math.hypot(c.x-u.x,c.y-u.y),b={x:(c.x+u.x)/2,y:(c.y+u.y)/2};if(!m)return;let R=rs(this._zoom,this._zoom.scale*h/m,{x:f.x-o.left,y:f.y-o.top},a);this._zoom=yc(R,b.x-f.x,b.y-f.y,a);return}let s=e.clientX-t.x,l=e.clientY-t.y;t.x=e.clientX,t.y=e.clientY,this._pointers.size===1&&kr(this._zoom)&&(this._zoom=yc(this._zoom,s,l,a))}_pointerUp(e){let t=this._pointers.get(e.pointerId),o=this._multiPointer;this._pointerCancel(e),!(!t||o||!(Math.hypot(e.clientX-t.startX,e.clientY-t.startY)<ik&&e.timeStamp-t.startTime<rk))&&(t.type!=="mouse"&&this._controlsVisible?this._hideControls():this._showControls())}_pointerCancel(e){this._pointers.delete(e.pointerId),this._pointers.size||(this._gesture=!1,this._multiPointer=!1)}_pointerLeave(e){e.pointerType==="mouse"&&!this._pointers.size&&!this._hasKeyboardFocus()&&this._hideControls()}};z.styles=XT`
    :host {
      display: block;
    }

    .player {
      position: relative;
      overflow: hidden;
      background-color: black;
    }

    /* Clear of notches and rounded corners, the picture in the middle */
    .player.fullscreen {
      --safe-top: env(safe-area-inset-top, 0px);
      --safe-right: env(safe-area-inset-right, 0px);
      --safe-bottom: env(safe-area-inset-bottom, 0px);
      --safe-left: env(safe-area-inset-left, 0px);
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      padding: var(--safe-top) var(--safe-right) var(--safe-bottom)
        var(--safe-left);
      --video-max-height: calc(100dvh - var(--safe-top) - var(--safe-bottom));
    }

    .player.fullscreen ha-camera-stream {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .player.fullscreen .overlay {
      padding: calc(var(--ha-space-2) + var(--safe-top))
        calc(var(--ha-space-2) + var(--safe-right))
        calc(var(--ha-space-2) + var(--safe-bottom))
        calc(var(--ha-space-2) + var(--safe-left));
    }

    .player.fullscreen.idle {
      cursor: none;
    }

    :host([fill]) {
      position: relative;
      flex: 1;
      min-height: 0;
    }

    :host([fill]) .player {
      position: absolute;
      inset: 0;
    }

    :host([fill]) .viewport {
      height: 100%;
      max-height: none;
      container-type: size;
      --video-max-height: 100%;
    }

    /* As large as the picture fits in the middle, zoomed from the corner of
       the viewport like a stream that fills it */
    :host([fill]) ha-camera-stream {
      --picture-width: min(100cqw, 100cqh * var(--picture-aspect-ratio));
      --picture-height: min(100cqh, 100cqw / var(--picture-aspect-ratio));
      position: absolute;
      top: calc((100cqh - var(--picture-height)) / 2);
      left: calc((100cqw - var(--picture-width)) / 2);
      width: var(--picture-width);
      height: var(--picture-height);
      transform-origin: calc((var(--picture-width) - 100cqw) / 2)
        calc((var(--picture-height) - 100cqh) / 2);
    }

    .viewport {
      position: relative;
      overflow: hidden;
      max-height: var(--video-max-height, calc(100vh - 97px));
      /* As wide as the player also when its height is limited, which the
         aspect ratio would otherwise limit the width with, so the zoomed in
         picture and gestures reach into the bars next to it */
      width: 100%;
      /* Scrolls the page until zoomed in, pinches are handled here */
      touch-action: pan-x pan-y;
      /* From the poster's or a default size to the stream's */
      transition: aspect-ratio var(--ha-animation-duration-normal) ease-out;
    }

    .player.fullscreen .viewport {
      width: 100%;
      height: 100%;
    }

    .viewport.zoomed {
      touch-action: none;
      cursor: grab;
    }

    .viewport.zoomed.gesture {
      cursor: grabbing;
    }

    /* Sized by the viewport, a video without a picture yet would be only
       as high as an empty video */
    ha-camera-stream {
      width: 100%;
      height: 100%;
      transform-origin: 0 0;
      transition: transform var(--ha-animation-duration-fast) ease-out;
    }

    ha-camera-placeholder {
      position: absolute;
      inset: 0;
      color: rgba(255, 255, 255, 0.5);
    }

    .viewport.gesture ha-camera-stream {
      transition: none;
      will-change: transform;
    }

    .overlay {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: var(--ha-space-2);
      /* Taps between the controls reach the video below */
      pointer-events: none;
    }

    .row,
    .group {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--ha-space-2);
    }

    .control,
    .minimap,
    ha-camera-stream-badge {
      opacity: 0;
      transition: opacity var(--ha-animation-duration-normal) ease-in-out;
    }

    .overlay.visible .control,
    .overlay.visible .minimap,
    .control.pinned,
    ha-camera-stream-badge.visible {
      opacity: 1;
      pointer-events: auto;
    }

    /* Readable on a dark and on a bright picture */
    .control {
      --ha-icon-button-size: 40px;
      --mdc-icon-size: 22px;
      color: var(--ha-color-white);
      background-color: rgba(0, 0, 0, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: var(--ha-border-radius-circle);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }

    .play {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 1;
      --ha-icon-button-size: 64px;
      --mdc-icon-size: 40px;
    }

    .minimap {
      position: relative;
      flex: none;
      box-sizing: border-box;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: var(--ha-border-radius-sm);
      background-color: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      animation: fade-in var(--ha-animation-duration-fast) ease-out;
    }

    .minimap .area {
      position: absolute;
      box-sizing: border-box;
      border: 1.5px solid var(--ha-color-white);
      border-radius: 2px;
      background-color: rgba(255, 255, 255, 0.2);
      transition:
        left var(--ha-animation-duration-fast) ease-out,
        top var(--ha-animation-duration-fast) ease-out,
        width var(--ha-animation-duration-fast) ease-out,
        height var(--ha-animation-duration-fast) ease-out;
    }

    .minimap.gesture .area {
      transition: none;
    }

    /* Where the reset zoom button comes once zoomed in */
    .wheel-hint {
      display: inline-flex;
      align-items: center;
      height: 28px;
      padding-inline: var(--ha-space-3);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: var(--ha-border-radius-pill);
      background-color: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--ha-color-white);
      font-size: var(--ha-font-size-s);
      font-weight: var(--ha-font-weight-medium);
      white-space: nowrap;
      animation: fade-in var(--ha-animation-duration-fast) ease-out;
    }

    @keyframes fade-in {
      from {
        opacity: 0;
      }
    }
  `,r([ot(),B()],z.prototype,"_localize",2),r([os({attribute:!1})],z.prototype,"stateObj",2),r([os({type:Boolean,attribute:"allow-exoplayer"})],z.prototype,"allowExoPlayer",2),r([os({type:Boolean,attribute:"keep-awake"})],z.prototype,"keepAwake",2),r([os({type:Boolean,reflect:!0})],z.prototype,"fill",2),r([ot()],z.prototype,"_status",2),r([ot()],z.prototype,"_capabilities",2),r([ot()],z.prototype,"_video",2),r([ot()],z.prototype,"_muted",2),r([ot()],z.prototype,"_controlsVisible",2),r([ot()],z.prototype,"_zoom",2),r([ot()],z.prototype,"_pictureSize",2),r([ot()],z.prototype,"_posterSize",2),r([Vf({key:"cameraAspectRatios",state:!0,subscribe:!1})],z.prototype,"_storedAspectRatios",2),r([ot()],z.prototype,"_gesture",2),r([ot()],z.prototype,"_fullscreen",2),r([ot()],z.prototype,"_pictureInPicture",2),r([ot()],z.prototype,"_wheelHint",2),r([ot()],z.prototype,"_paused",2),r([ns("ha-camera-stream")],z.prototype,"_stream",2),r([ns(".player")],z.prototype,"_player",2),r([ns(".viewport")],z.prototype,"_viewport",2),r([ns(".overlay")],z.prototype,"_overlay",2),z=r([JT("ha-camera-player")],z);ee();el();rr();F();pi();var Gf=["microphone_denied","server_unavailable","signaling_failed","connection_failed","timeout","interrupted","unsupported_stream_type","unknown"];var Yf=i=>!!i?.config.webrtc?.hasCameraMicrophoneStream,Zf=i=>Gf.includes(i),Xf=async(i,n)=>{let{session_id:e}=await i.sendMessage({type:"webrtc/stream/start",payload:{stream_type:"microphone",entity_id:n}});return e},_c=(i,n)=>i.fireMessage({type:"webrtc/stream/stop",payload:{session_id:n}}),Qf=i=>{let n=e=>i(e.detail);return window.addEventListener("webrtc-stream-stopped",n),()=>window.removeEventListener("webrtc-stream-stopped",n)};Or();var mk="calc(var(--ha-space-4) * 2 + 40px)",Ze=class extends ck{constructor(){super(...arguments);this._attached=!1;this._microphoneState="off";this._supportsTwoWayAudio=!1;this._appMicrophoneRequest=0;this._appStreamStopped=e=>{e.session_id===this._appMicrophoneSession&&(this._clearAppMicrophoneSession(),this._microphoneState="off",e.code!=="interrupted"&&zt(this,{message:this._appErrorMessage(e)}))}}connectedCallback(){super.connectedCallback(),this._attached=!0}disconnectedCallback(){super.disconnectedCallback(),this._attached=!1,this._stopMicrophoneMeter(),this._resetMicrophone()}willUpdate(e){super.willUpdate(e);let t=e.get("stateObj");t&&t.entity_id!==this.stateObj?.entity_id&&this._resetMicrophone()}_resetMicrophone(){this._stopAppMicrophone(),this._microphoneState="off"}updated(e){if(super.updated(e),e.has("_supportsTwoWayAudio")&&p(this,"camera-controls-height-changed",{height:this._supportsTwoWayAudio?mk:void 0}),e.has("_microphoneState")){this._stopMicrophoneMeter();let t=this._cameraStream?.microphoneTrack;this._microphoneState==="on"&&t&&(this._stopAudioLevel=zf(t,o=>{this._microphoneMeter?.style.setProperty("--microphone-level",String(o))}))}}_stopMicrophoneMeter(){this._stopAudioLevel?.(),this._stopAudioLevel=void 0,this._microphoneMeter?.style.removeProperty("--microphone-level")}render(){return!this._attached||!this.stateObj?ss:Ir`
      <ha-camera-player
        .stateObj=${this.stateObj}
        allow-exoplayer
        keep-awake
        ?fill=${this._dialogMode==="bottom-sheet"}
        @microphone-changed=${this._microphoneChanged}
        @stream-type-changed=${this._streamTypeChanged}
        @camera-capabilities-changed=${this._capabilitiesChanged}
      ></ha-camera-player>
      ${this._supportsTwoWayAudio?this._renderMicrophoneButton():ss}
    `}get _useAppMicrophone(){return!window.isSecureContext&&Yf(this._config?.auth.external)}_microphoneDisabledReason(){if(!window.isSecureContext&&!this._useAppMicrophone)return this._localize("ui.dialogs.more_info_control.camera.microphone_not_secure");if(this._streamType!==ke)return this._localize("ui.dialogs.more_info_control.camera.microphone_webrtc_only");if(this._microphoneState==="denied")return this._localize("ui.dialogs.more_info_control.camera.microphone_denied")}_renderMicrophoneButton(){let e=this._microphoneDisabledReason(),t=this._microphoneState==="on"||this._microphoneState==="connecting",o=!t&&(e!==void 0||this.stateObj.state===De),a=Ir`
      <ha-button
        .appearance=${t?"accent":"filled"}
        .disabled=${o}
        @click=${this._toggleMicrophone}
      >
        ${this._microphoneState==="connecting"?Ir`<ha-spinner slot="start" size="tiny"></ha-spinner>`:Ir`<ha-svg-icon
                slot="start"
                .path=${t?ak:sk}
              ></ha-svg-icon>`}
        ${this._localize(`ui.dialogs.more_info_control.camera.${t?"stop_talking":"start_talking"}`)}
      </ha-button>
    `;return Ir`
      <div class="buttons">
        <div
          id="microphone-button"
          class="microphone-meter"
          tabindex=${uk(o&&e?"0":void 0)}
        >
          ${this._microphoneState==="on"?Ir`<span class="microphone-waves"></span>`:ss}
          ${a}
        </div>
        ${o&&e?Ir`<ha-tooltip for="microphone-button"
                >${e}</ha-tooltip
              >`:ss}
      </div>
    `}_toggleMicrophone(){if(this._useAppMicrophone){this._toggleAppMicrophone();return}this._cameraStream?.toggleMicrophone()}async _toggleAppMicrophone(){if(this._appMicrophoneSession||this._microphoneState==="connecting"){this._stopAppMicrophone();return}let e=++this._appMicrophoneRequest;this._microphoneState="connecting";try{let t=await Xf(this._config.auth.external,this.stateObj.entity_id);if(e!==this._appMicrophoneRequest){_c(this._config.auth.external,t);return}this._appMicrophoneSession=t,this._unsubAppStreamStopped=Qf(this._appStreamStopped),this._microphoneState="on"}catch(t){if(e!==this._appMicrophoneRequest)return;this._microphoneState="off",zt(this,{message:this._appErrorMessage(t)})}}_appErrorMessage({code:e,message:t}){return e==="unknown"||!Zf(e)?this._localize("ui.dialogs.more_info_control.camera.app_microphone_error.unknown",{message:t}):this._localize(`ui.dialogs.more_info_control.camera.app_microphone_error.${e}`)}_stopAppMicrophone(){this._appMicrophoneRequest++,this._appMicrophoneSession&&(_c(this._config.auth.external,this._appMicrophoneSession),this._clearAppMicrophoneSession()),this._useAppMicrophone&&(this._microphoneState="off")}_clearAppMicrophoneSession(){this._appMicrophoneSession=void 0,this._unsubAppStreamStopped?.(),this._unsubAppStreamStopped=void 0}_streamTypeChanged(e){this._streamType=e.detail.type,e.detail.type!==ke&&!this._useAppMicrophone&&(this._microphoneState="off")}_capabilitiesChanged(e){this._supportsTwoWayAudio=e.detail.capabilities?.two_way_audio??!1}_microphoneChanged(e){this._useAppMicrophone||(this._microphoneState=e.detail.state)}};Ze.styles=lk`
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .buttons {
      display: flex;
      justify-content: flex-end;
      padding: var(--ha-space-4);
    }

    .microphone-meter {
      position: relative;
      isolation: isolate;
    }

    ha-spinner {
      --ha-spinner-indicator-color: currentColor;
    }

    .microphone-waves {
      position: absolute;
      inset: 0;
      z-index: -1;
      opacity: var(--microphone-level, 0);
      transition: opacity 150ms linear;
    }

    .microphone-waves::before,
    .microphone-waves::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: var(--ha-border-radius-pill);
      background-color: var(--ha-color-fill-primary-loud-resting);
      animation: microphone-wave 1.4s ease-out infinite;
    }

    .microphone-waves::after {
      animation-delay: 0.7s;
    }

    @keyframes microphone-wave {
      from {
        transform: scale(1);
        opacity: 0.4;
      }
      to {
        transform: scale(1.15, 1.6);
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .microphone-waves::before,
      .microphone-waves::after {
        animation: none;
        transform: scale(1.08, 1.3);
      }
    }
  `,r([Dr(),B()],Ze.prototype,"_localize",2),r([Dr(),g({context:re,subscribe:!0})],Ze.prototype,"_config",2),r([pk({attribute:!1})],Ze.prototype,"stateObj",2),r([Dr()],Ze.prototype,"_attached",2),r([Dr(),g({context:hc,subscribe:!0})],Ze.prototype,"_dialogMode",2),r([Dr()],Ze.prototype,"_microphoneState",2),r([Dr()],Ze.prototype,"_streamType",2),r([Dr()],Ze.prototype,"_supportsTwoWayAudio",2),r([Jf("ha-camera-player")],Ze.prototype,"_cameraStream",2),r([Jf(".microphone-meter")],Ze.prototype,"_microphoneMeter",2),Ze=r([dk("more-info-camera")],Ze);Mo();v();Ui();Qn();L();de();br();import"@home-assistant/webawesome/dist/components/divider/divider.js";import{mdiBackupRestore as Hk,mdiChartBoxOutline as Bk,mdiClose as Wk,mdiCodeBraces as qk,mdiCogOutline as jk,mdiContentDuplicate as Kk,mdiDevices as Gk,mdiDotsVertical as Pg,mdiDownload as Yk,mdiInformationOutline as Zk,mdiLinkVariant as Xk,mdiPencil as Qk,mdiPencilOff as Jk,mdiPencilOutline as eI,mdiPlusBoxMultipleOutline as Ng,mdiTransitConnectionVariant as tI}from"@mdi/js";import{css as iI,html as H,LitElement as rI,nothing as at}from"lit";import{customElement as oI,property as Vg,query as Ug,state as st}from"lit/decorators.js";import{cache as nI}from"lit/directives/cache.js";import{classMap as Hg}from"lit/directives/class-map.js";import{keyed as aI}from"lit/directives/keyed.js";import{styleMap as sI}from"lit/directives/style-map.js";cn();Ui();Lr();var eg={},vc=[];var tg;var hk=async(i,n)=>{if(!(i in eg))return!0;let e=await eg[i].element;return e&&e.closeDialog?e.closeDialog(n)!==!1:!0};var ig=()=>{if(tg){let{pathname:i,search:n}=te.location;tg={pathname:i,search:n}}},rg=async()=>{for(let i=vc.length-1;i>=0;i--)if(!(!vc[i]||await hk(vc[i].dialogTag)))return!1;return!0};v();Ui();Ui();var ls=()=>te.location.pathname;var fk=500,ng=()=>te.history.state,ag=i=>{te.history.replaceState({...te.history.state,...i},"")},Ec=i=>{te.history.replaceState(te.history.state,"",i),ig(),cg()};var sg=async i=>{let{history:n}=te;return!n.state?.dialog||Date.now()-i>=fk?!0:await rg()?(await new Promise(t=>{setTimeout(t)}),sg(i)):(console.warn("Navigation blocked, because dialog refused to close"),!1)},gk=new Set;var bk=()=>[...gk].filter(i=>i.isDirty()),cs,xc=0,lg=()=>({path:ls(),from:te.history.state?.from});var yk=lg(),cg=()=>{yk=lg()};var _k=()=>{let i=bk();return i.length?(cs||(cs=(async()=>{try{for(let n of i)if(!await n.prompt())return!1;return!0}finally{cs=void 0}})()),cs):Promise.resolve(!0)},og=(i,n)=>{let e=typeof i=="object"?i:void 0;return n===void 0?e??null:{...e,from:n}},vk=async(i,n)=>{let e=n?.keepDialogs||!1;if(!await(e||sg(Date.now())))return!1;let o=n?.replace||!1,{history:a}=te;if(o&&e)a.replaceState(a.state,"",i);else if(o){let{root:s,from:l}=a.state??{},c=s?{root:!0}:n?.data;a.replaceState(og(c,l),"",i)}else a.pushState(og(n?.data,ls()),"",i);return cg(),p(te,"location-changed",{replace:o}),xc+=1,!0},wc=async(i,n)=>{if(i!==ls()){let e=xc;if(!await _k()||xc!==e)return!1}return vk(i,n)};var dg=["info","history","settings","related","add_to","details"],Sc=i=>i!==void 0&&dg.includes(i);var pg="more-info-entity-id",ug="more-info-view",mg=i=>{let n=typeof i=="string"?new URLSearchParams(i):i instanceof URLSearchParams?i:new URLSearchParams(i),e=n.get(pg)||void 0,t=n.get(ug)||void 0;return{entityId:e,view:Sc(t)?t:void 0}},hg=(i,n)=>{let e=new URL(i,window.location.origin);return e.searchParams.set(pg,n.entityId),e.searchParams.set(ug,n.view),`${e.pathname}${e.search}${e.hash}`};mr();zn();Ao();Xe();Ui();Xe();He();import{mdiChevronLeft as xk,mdiChevronRight as Ek}from"@mdi/js";import{html as wk,LitElement as fg}from"lit";import{customElement as Sk,property as _o,state as gg}from"lit/decorators.js";var Et=class extends fg{constructor(){super(...arguments);this.disabled=!1;this._icon=te.document.dir==="rtl"?Ek:xk}render(){return wk`
      <ha-icon-button
        .disabled=${this.disabled}
        .label=${this.label||this._localize("ui.common.back")||"Back"}
        .path=${this._icon}
        .href=${this.href}
        .target=${this.target}
        .rel=${this.rel}
        .download=${this.download}
      ></ha-icon-button>
    `}};Et.shadowRootOptions={...fg.shadowRootOptions,delegatesFocus:!0},r([_o({type:Boolean})],Et.prototype,"disabled",2),r([_o()],Et.prototype,"label",2),r([_o()],Et.prototype,"href",2),r([_o()],Et.prototype,"target",2),r([_o()],Et.prototype,"rel",2),r([_o()],Et.prototype,"download",2),r([gg()],Et.prototype,"_icon",2),r([gg(),B()],Et.prototype,"_localize",2),Et=r([Sk("ha-icon-button-prev")],Et);rr();F();de();mi();Lo();import{createCollection as eG}from"home-assistant-js-websocket";import bg from"memoize-one";var yg=(i,n)=>i({type:"config/entity_registry/get",entity_id:n});var _g=(i,n,e)=>i({type:"config/entity_registry/update",entity_id:n,...e});var nG=bg(i=>{let n={};for(let e of i)n[e.entity_id]=e;return n}),aG=bg(i=>{let n={};for(let e of i)n[e.id]=e;return n});pi();zo();Jt();Or();Jl();$n();de();an();de();br();pi();xr();xr();import nt from"memoize-one";xr();import{timeZonesNames as Tk}from"@vvo/tzdb";var kk=i=>!!i&&(i==="UTC"||i==="Etc/UTC"||Tk.includes(i)),vg=[globalThis.__haNativeTimeZone,Intl.DateTimeFormat?.().resolvedOptions?.().timeZone].find(kk);var Ik=vg??"UTC",V=(i,n)=>i==="local"&&vg?Ik:n;var fG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{weekday:"long",month:"long",day:"numeric",timeZone:V(i.time_zone,n)}));var gG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{year:"numeric",month:"long",day:"numeric",timeZone:V(i.time_zone,n)}));var bG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{year:"numeric",month:"short",day:"numeric",timeZone:V(i.time_zone,n)}));var yG=nt((i,n)=>{let e=i.date_format==="system"?void 0:i.language;return i.date_format==="language"||i.date_format==="system"?new Intl.DateTimeFormat(e,{year:"numeric",month:"numeric",day:"numeric",timeZone:V(i.time_zone,n)}):new Intl.DateTimeFormat(e,{year:"numeric",month:"numeric",day:"numeric",timeZone:V(i.time_zone,n)})});var _G=nt((i,n)=>new Intl.DateTimeFormat(i.language,{day:"numeric",month:"short",timeZone:V(i.time_zone,n)}));var vG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{month:"long",year:"numeric",timeZone:V(i.time_zone,n)}));var xG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{month:"long",timeZone:V(i.time_zone,n)}));var EG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{month:"short",timeZone:V(i.time_zone,n)}));var wG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{year:"numeric",timeZone:V(i.time_zone,n)}));var SG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{weekday:"long",timeZone:V(i.time_zone,n)}));var CG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{weekday:"short",timeZone:V(i.time_zone,n)}));var TG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{weekday:"short",month:"short",day:"numeric",timeZone:V(i.time_zone,n)}));var kG=nt((i,n)=>new Intl.DateTimeFormat(i.language,{weekday:"short",month:"short",day:"numeric",year:"numeric",timeZone:V(i.time_zone,n)}));var IG=nt(i=>new Intl.DateTimeFormat(i,{month:"long",year:"numeric",timeZone:"UTC"}));import vo from"memoize-one";import yn from"memoize-one";xr();import Dk from"memoize-one";var he=Dk(i=>{if(i.time_format==="language"||i.time_format==="system"){let n=i.time_format==="language"?i.language:void 0;return new Date("January 1, 2023 22:00:00").toLocaleString(n).includes("10")}return i.time_format==="12"});var zG=yn((i,n)=>new Intl.DateTimeFormat(i.language,{hour:"numeric",minute:"2-digit",hourCycle:he(i)?"h12":"h23",timeZone:V(i.time_zone,n)}));var PG=yn((i,n)=>new Intl.DateTimeFormat(i.language,{hour:he(i)?"numeric":"2-digit",minute:"2-digit",second:"2-digit",hourCycle:he(i)?"h12":"h23",timeZone:V(i.time_zone,n)}));var NG=yn((i,n)=>new Intl.DateTimeFormat(i.language,{hour:he(i)?"numeric":"2-digit",minute:"2-digit",second:"2-digit",fractionalSecondDigits:3,hourCycle:he(i)?"h12":"h23",timeZone:V(i.time_zone,n)}));var VG=yn((i,n)=>new Intl.DateTimeFormat(i.language,{weekday:"long",hour:he(i)?"numeric":"2-digit",minute:"2-digit",hourCycle:he(i)?"h12":"h23",timeZone:V(i.time_zone,n)}));var UG=yn((i,n)=>new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"2-digit",hour12:!1,timeZone:V(i.time_zone,n)}));var YG=vo((i,n)=>new Intl.DateTimeFormat(i.language,{year:"numeric",month:"long",day:"numeric",hour:he(i)?"numeric":"2-digit",minute:"2-digit",hourCycle:he(i)?"h12":"h23",timeZone:V(i.time_zone,n)}));var ZG=vo(()=>new Intl.DateTimeFormat(void 0,{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}));var XG=vo((i,n)=>new Intl.DateTimeFormat(i.language,{year:"numeric",month:"short",day:"numeric",hour:he(i)?"numeric":"2-digit",minute:"2-digit",hourCycle:he(i)?"h12":"h23",timeZone:V(i.time_zone,n)}));var QG=vo((i,n)=>new Intl.DateTimeFormat(i.language,{month:"short",day:"numeric",hour:he(i)?"numeric":"2-digit",minute:"2-digit",hourCycle:he(i)?"h12":"h23",timeZone:V(i.time_zone,n)}));var JG=vo((i,n)=>new Intl.DateTimeFormat(i.language,{month:"short",day:"numeric",hour:he(i)?"numeric":"2-digit",minute:"2-digit",second:"2-digit",hourCycle:he(i)?"h12":"h23",timeZone:V(i.time_zone,n)}));var e3=vo((i,n)=>new Intl.DateTimeFormat(i.language,{year:"numeric",month:"long",day:"numeric",hour:he(i)?"numeric":"2-digit",minute:"2-digit",second:"2-digit",hourCycle:he(i)?"h12":"h23",timeZone:V(i.time_zone,n)}));Ol();Ql();Ma();de();var xg=["absolute_humidity","apparent_power","aqi","area","atmospheric_pressure","battery","blood_glucose_concentration","carbon_dioxide","carbon_monoxide","conductivity","current","data_rate","data_size","distance","duration","energy","energy_distance","energy_storage","frequency","gas","humidity","illuminance","irradiance","moisture","monetary","nitrogen_dioxide","nitrogen_monoxide","nitrous_oxide","ozone","ph","pm1","pm10","pm25","pm4","power","power_factor","precipitation","precipitation_intensity","pressure","radon","reactive_energy","reactive_power","signal_strength","sound_pressure","speed","sulphur_dioxide","temperature","temperature_delta","volatile_organic_compounds","volatile_organic_compounds_parts","voltage","volume","volume_flow_rate","volume_storage","water","weight","wind_direction","wind_speed"];var Cc=i=>i!=null&&xg.includes(i);on();Sl();mr();_a();xr();import{getWeekStartByLocale as D3}from"weekstart";var Ak=["counter","input_number","number"],Mk=i=>Ak.includes(i),Rk=i=>"unit_of_measurement"in i||"state_class"in i;var Tc=(i,n,e,t=!1)=>t||Mk(i)||n!=null&&Rk(n.attributes)||n!=null&&i==="sensor"&&Cc(n.attributes.device_class)||e!=null;on();de();Xt();pi();var Eg=["counter","proximity"];var Sg=["camera","configurator"],kc=["scene","automation"],Ic=["script"],wg=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],Cg=["camera","update"],$r=["alarm_control_panel","automation","calendar","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","timer_list","update","vacuum","valve","water_heater","weather"],Tg=["input_number","input_select","input_text","number","scene","select","text","update"],kg=["camera","configurator"],ds=(i,n)=>Ii(i.config,"history")&&!kg.includes(C(n)),ps=(i,n)=>{if(!Ii(i.config,"logbook"))return!1;let e=i.states[n];if(!e)return!1;let t=C(n);return!(Eg.includes(t)||t==="sensor"&&Tc(t,e,void 0)||kg.includes(t))},Ig=i=>{let n=C(i.entity_id);if(n==="group"){let e=Ca(i);return e!=null&&e!=="group"&&wg.includes(e)}return wg.includes(n)};var us=()=>{};de();import{css as Nk,html as xo,LitElement as Vk,nothing as zg}from"lit";import{customElement as Uk,property as vn}from"lit/decorators.js";Mo();br();Xt();ya();import{css as Fk,html as Ag,LitElement as Ok,nothing as Dc}from"lit";import{customElement as zk,property as _n,state as Pk}from"lit/decorators.js";import Mg from"memoize-one";an();var Dg=()=>{};Xt();var $g=i=>{let n=$e(i);return Lk(n)},Lk=i=>$r.includes(i)?i:Tg.includes(i)?"hidden":"default";var Wt=class extends Ok{constructor(){super(...arguments);this._lightMainControl="brightness";this._getEntityMemberIds=Mg((e,t,o)=>{if($e(e)!=="group")return Nu(e,t)?.filter(a=>!o[a]?.hidden)});this._entitiesSectionConfig=Mg((e,t)=>{let o=this.hass,a=e.map(P=>{if(o.entities[P]?.hidden)return null;let $=o.states[P];if(!$)return null;let Ne=to($,o).entity,{area:lt,device:jt}=$u($,o.entities,o.devices,o.areas,o.floors),ci=lt?.area_id,er=jt?.id;return{entityId:P,entityName:Ne,areaId:ci,deviceId:er}}).filter(Boolean),l=new Set(a.map(P=>P.entityName)).size===1,u=new Set(a.map(P=>P.areaId)).size===1,f=new Set(a.map(P=>P.deviceId)).size===1,h=[];f||h.push({type:"device"}),(!l||f)&&h.push({type:"entity"});let b=["state"];return u||b.push("area_name"),{type:"grid",cards:a.map(({entityId:P})=>{let S=[],$={entity_id:P};return(void 0)(o,$)?S.push({type:"cover-position"}):t==="color"&&(void 0)(o,$)?S.push({type:"light-color"}):t==="color_temp"&&(void 0)(o,$)?S.push({type:"light-color-temp"}):(void 0)(o,$)&&S.push({type:"light-brightness"}),{type:"tile",entity:P,name:h,state_content:b,features_position:"inline",features:S,grid_options:{columns:12}}})}})}firstUpdated(e){super.firstUpdated(e),this.addEventListener("light-main-control-changed",t=>{this._lightMainControl=t.detail.control})}render(){let e;if(!this.stateObj||!this.hass)return Dc;if(this.stateObj.attributes&&"custom_ui_more_info"in this.stateObj.attributes)e=this.stateObj.attributes.custom_ui_more_info;else{let o=$g(this.stateObj);Dg(o),e=o==="hidden"?void 0:`more-info-${o}`}if(!e)return Dc;let t=this._getEntityMemberIds(this.stateObj,this.entry,this.hass.entities);return Ag`
      ${ui(e,{hass:this.hass,stateObj:this.stateObj,entry:this.entry,editMode:this.editMode,data:this.data})}
      ${t?.length?Ag`
              <hui-section
                .hass=${this.hass}
                .config=${this._entitiesSectionConfig(t,this._lightMainControl)}
              >
              </hui-section>
            `:Dc}
    `}};Wt.styles=Fk`
    hui-section {
      width: 100%;
      display: block;
      margin-top: var(--ha-space-4);
    }
  `,r([_n({attribute:!1})],Wt.prototype,"hass",2),r([_n({attribute:!1})],Wt.prototype,"stateObj",2),r([_n({attribute:!1})],Wt.prototype,"entry",2),r([_n({attribute:!1})],Wt.prototype,"editMode",2),r([_n({attribute:!1})],Wt.prototype,"data",2),r([Pk()],Wt.prototype,"_lightMainControl",2),Wt=r([zk("more-info-content")],Wt);var li=class extends Vk{render(){let n=this.entityId,e=this.hass.states[n],t=this.hass.entities[n],o=C(n),a=e&&Ig(e),s=a||Cg.includes(o);return xo`
      <div class="container" data-domain=${o}>
        ${e?zg:xo`<ha-alert alert-type="warning">
                ${this.entry?.disabled_by?this.hass.localize("ui.dialogs.entity_registry.editor.entity_disabled"):this.hass.localize("ui.dialogs.entity_registry.editor.unavailable")}
              </ha-alert>`}
        ${e?.attributes.restored&&t?xo`<ha-alert alert-type="warning">
                ${this.hass.localize("ui.dialogs.more_info_control.restored.no_longer_provided",{integration:t.platform})}
              </ha-alert>`:zg}
        <div class="content">
          ${Sg.includes(o)||a?"":xo`
                  <state-card-content
                    in-dialog
                    .stateObj=${e}
                  ></state-card-content>
                `}
          ${$r.includes(o)||!ds(this.hass,n)?"":xo`<ha-more-info-history
                  .hass=${this.hass}
                  .entityId=${this.entityId}
                ></ha-more-info-history>`}
          ${$r.includes(o)||!ps(this.hass,n)?"":xo`<ha-more-info-logbook
                  .hass=${this.hass}
                  .entityId=${this.entityId}
                ></ha-more-info-logbook>`}
          <more-info-content
            ?full-height=${s}
            .stateObj=${e}
            .hass=${this.hass}
            .entry=${this.entry}
            .editMode=${this.editMode}
            .data=${this.data}
          ></more-info-content>
        </div>
      </div>
    `}};li.styles=Nk`
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
      height: 100%;
    }
    .container {
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .content {
      display: flex;
      flex-direction: column;
      flex: 1;
      padding: var(--ha-space-6);
      padding-bottom: max(var(--safe-area-inset-bottom), var(--ha-space-6));
    }

    [data-domain="camera"] .content {
      padding: 0;
    }

    more-info-content {
      position: relative;
      display: flex;
      flex-direction: column;
    }
    more-info-content[full-height] {
      flex: 1;
    }

    state-card-content,
    ha-more-info-history,
    ha-more-info-logbook:not(:last-child) {
      display: block;
      margin-bottom: var(--ha-space-4);
    }

    ha-more-info-history,
    ha-more-info-logbook {
      margin-inline: calc(var(--ha-space-6) * -1);
    }

    ha-alert {
      display: block;
    }
  `,r([vn({attribute:!1})],li.prototype,"hass",2),r([vn({attribute:!1})],li.prototype,"entityId",2),r([vn({attribute:!1})],li.prototype,"entry",2),r([vn({attribute:!1})],li.prototype,"editMode",2),r([vn({attribute:!1})],li.prototype,"data",2),li=r([Uk("ha-more-info-info")],li);var Lt="info",lI=["area","parent_device","device","entity"],Z=class extends es()(Li(rI)){constructor(){super(...arguments);this.large=!1;this._fill=!1;this._open=!1;this._parentEntityIds=[];this._currView=Lt;this._initialView=Lt;this._childViewStack=[];this._infoEditMode=!1;this._detailsYamlMode=!1;this._isEscapeEnabled=!0;this.scrollFadeThreshold=24;this._enableEscapeKeyClose=()=>{this._isEscapeEnabled=!0};this._disableEscapeKeyClose=()=>{this._isEscapeEnabled=!1}}get _childView(){return this._childViewStack[this._childViewStack.length-1]}get scrollableElement(){return this._contentElement||null}showDialog(e){if(e.entityId!==this._entityId&&(this._cameraAspectRatio=void 0,this._cameraControlsHeight=void 0),this._entityId=e.entityId,!this._entityId){this.closeDialog();return}let t=e.view||e.tab||Lt;this._data=e.data,this._returnUrl=e.returnUrl,this._currView=t,this._initialView=t,this._childViewStack=[],this._infoEditMode=!1,this._detailsYamlMode=!1,this.large=e.large??!1,this._fill=!1,this._open=!0,this._loadEntityRegistryEntry()}async _loadEntityRegistryEntry(){if(this._entityId)try{this._entry=await yg(this.hass.callWS,this._entityId)}catch{this._entry=null}}closeDialog(){let e=this._dialogElement?.shadowRoot?.querySelector("ha-dialog");e&&p(e,"dialog-set-fullscreen",!1),this._open=!1}_dialogClosed(){this._returnUrl&&mg(te.location.search).entityId===this._entityId&&Ec(this._returnUrl),this._entityId=void 0,this._parentEntityIds=[],this._entry=void 0,this._infoEditMode=!1,this._detailsYamlMode=!1,this._initialView=Lt,this._currView=Lt,this._childViewStack=[],this._returnUrl=void 0,this._cameraAspectRatio=void 0,this._cameraControlsHeight=void 0,this._isEscapeEnabled=!0,window.removeEventListener("dialog-closed",this._enableEscapeKeyClose),window.removeEventListener("show-dialog",this._disableEscapeKeyClose),p(this,"dialog-closed",{dialog:this.localName})}_shouldShowEditIcon(e,t){return t?!!(kc.includes(e)&&t.attributes.id||Ic.includes(e)||e==="person"&&t.attributes.editable!=="false"):!1}_shouldShowHistory(e){return $r.includes(e)&&(ds(this.hass,this._entityId)||ps(this.hass,this._entityId))}_shouldShowAddEntityTo(){return!!this.hass.user?.is_admin||!!this.hass.auth.external?.config.hasEntityAddTo}_getDeviceId(){return this.hass.entities[this._entityId]?.device_id??null}_setView(e){ag({dialogParams:{...ng()?.dialogParams,view:e}}),this._currView=e,this._syncUrl()}_syncUrl(){!this._returnUrl||!this._entityId||Ec(hg(this._returnUrl,{entityId:this._entityId,view:this._currView}))}_goBack(){if(this._childView){let e=this._dialogElement?.shadowRoot?.querySelector("ha-dialog");e&&p(e,"dialog-set-fullscreen",!1),this._childViewStack=this._childViewStack.slice(0,-1),this._detailsYamlMode=!1;return}if(this._initialView!==Lt&&this._currView===this._initialView){this._resetInitialView();return}if(this._initialView!==this._currView){this._setView(this._initialView);return}this._parentEntityIds.length>0&&(this._entityId=this._parentEntityIds.pop(),this._currView=Lt,this._loadEntityRegistryEntry(),this._syncUrl())}_resetInitialView(){this._initialView=Lt,this._setView(Lt)}_goToHistory(){this._setView("history")}_goToSettings(){this._setView("settings")}_computeViewTitle(){switch(this._currView){case"details":return this.hass.localize("ui.dialogs.more_info_control.details");case"related":return this.hass.localize("ui.dialogs.more_info_control.related");case"add_to":return this.hass.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return this._childView?.viewTitle||this.hass.localize("ui.dialogs.more_info_control.settings");default:return this._childView?.viewTitle}}_showChildView(e){this._pushChildView(e.detail)}_pushChildView(e){e.viewImport&&e.viewImport(),e.viewHeaderImport&&e.viewHeaderImport(),this._childViewStack=[...this._childViewStack,e]}_goToDevice(){let e=this._getDeviceId();e&&(wc(`/config/devices/device/${e}`),this.closeDialog())}_goToEdit(){let e=this.hass.states[this._entityId],t=C(this._entityId),o=e.entity_id;if((kc.includes(t)||t==="person")&&(o=e.attributes.id),Ic.includes(t)){if(!this._entry)return;o=this._entry.unique_id}wc(`/config/${t}/edit/${o}`),this.closeDialog()}_toggleInfoEditMode(){mo(()=>{this._infoEditMode=!this._infoEditMode})}_toggleDetailsYamlMode(){let e=this._dialogElement?.shadowRoot?.querySelector("ha-dialog");e&&p(e,"dialog-set-fullscreen",!1),this._detailsYamlMode=!this._detailsYamlMode}_handleToggleInfoEditModeEvent(e){mo(()=>{this._infoEditMode=e.detail})}_goToRelated(){this._setView("related")}_getFavoritesContext(){let e=this._entityId,t=e&&this.hass.states[e];if(!(!this._entry||!t))return{host:this,hass:this.hass,entry:this._entry,stateObj:t}}_handleMenuAction(e){switch(e.detail?.item?.value){case"device":this._goToDevice();break;case"edit":this._goToEdit();break;case"toggle_edit":this._toggleInfoEditMode();break;case"reset_favorites":this._resetFavorites();break;case"copy_favorites":this._copyFavorites();break;case"related":this._goToRelated();break;case"add_to":this._setView("add_to");break;case"info":this._resetInitialView();break;case"details":this._setView("details");break;case"download_snapshot":this._downloadSnapshot();break;default:break}}async _resetFavorites(){let e=this._getFavoritesContext();if(!e)return;let t=us(e.stateObj);if(!t)return;let o=t.getLabels(this.hass);if(!await(void 0)(this,{title:o.reset,text:o.resetText,dismissText:this.hass.localize("ui.common.cancel"),confirmText:this.hass.localize("ui.common.reset"),destructive:!0}))return;let a=await _g(this.hass.callWS,e.entry.entity_id,{options_domain:t.domain,options:t.getResetOptions(e.stateObj)});this._entry=a.entity_entry}async _copyFavorites(){let e=this._getFavoritesContext();if(!e)return;let t=us(e.stateObj);t&&await t.copy(e)}_goToAddEntityTo(){this._setView("add_to")}async _downloadSnapshot(){try{await Qc(this._api,this._entityId)}catch{zt(this,{message:this.hass.localize("ui.dialogs.more_info_control.camera.failed_to_download")})}}_breadcrumbClick(e){e.stopPropagation(),this._setView("related")}render(){if(!this._entityId)return at;let e=this._entityId,t=this.hass.states[e],o=C(e),a=this.hass.user.is_admin,s=this._getDeviceId(),l=s&&this.hass.devices[s].entry_type||"device",c=this._currView===Lt&&!this._childView,u=c&&this._parentEntityIds.length===0&&!this._childView,m=t?to(t,this.hass):this._entry?Tl(this._entry,this.hass):void 0,f=(m?lI.map(Kt=>m[Kt]):[e]).filter(Kt=>!!Kt),h=this.hass.localize("ui.dialogs.more_info_control.add_to.item"),b=o==="camera"?H`
            <ha-dropdown-item
              value="download_snapshot"
              .disabled=${t?.state===De}
            >
              <ha-svg-icon slot="icon" .path=${Yk}></ha-svg-icon>
              ${this.hass.localize("ui.dialogs.more_info_control.camera.download_snapshot")}
            </ha-dropdown-item>
          `:at,R=this._computeViewTitle(),P=f[f.length-1]||e;R||f.pop();let S=R||P,$=this._entry&&t?{host:this,hass:this.hass,entry:this._entry,stateObj:t}:void 0,Ne=$?us($.stateObj):void 0,lt=Ne?.getLabels(this.hass),jt=!!(Ne&&$),ci=$&&Ne?!Ne.hasCustomFavorites($.entry):!1,er=$&&Ne?.canCopy?!Ne.canCopy($.entry):!1,tr=Nt(this.hass.language,this.hass.translationMetadata.translations),le=this._childView?H`
          <div class="child-view">
            ${ui(this._childView.viewTag,{hass:this.hass,entry:this._entry,params:this._childView.viewParams})}
          </div>
        `:at,Ar=o==="camera"&&c?this._cameraAspectRatio:void 0;return H`
      <ha-adaptive-dialog
        .open=${this._open}
        .width=${this._fill?"full":this.large||Ar?"large":"medium"}
        class=${Hg({camera:o==="camera"})}
        style=${sI({"--more-info-camera-controls-height":this._cameraControlsHeight,"--ha-dialog-width-lg":Ar?`clamp(var(--ha-dialog-width-md, 580px), calc(var(--video-max-height) * ${Ar}), 1920px)`:void 0})}
        @camera-aspect-ratio-changed=${this._cameraAspectRatioChanged}
        @camera-controls-height-changed=${this._cameraControlsHeightChanged}
        .accessibleLabel=${S}
        @closed=${this._dialogClosed}
        @opened=${this._handleOpened}
        @show-child-view=${this._showChildView}
        .preventScrimClose=${(this._currView==="settings"||this._childView)&&this.isDirtyState||!this._isEscapeEnabled}
        flexcontent
      >
        ${u?H`
                <ha-icon-button
                  slot="headerNavigationIcon"
                  @click=${this.closeDialog}
                  .label=${this.hass.localize("ui.common.close")}
                  .path=${Wk}
                ></ha-icon-button>
              `:H`
                <ha-icon-button-prev
                  slot="headerNavigationIcon"
                  @click=${this._goBack}
                  .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
                ></ha-icon-button-prev>
              `}
        <span slot="headerTitle" @click=${this._enlarge} class="title">
          ${f.length>0?a?H`
                    <button class="breadcrumb" @click=${this._breadcrumbClick}>
                      ${f.join(tr?" \u25C2 ":" \u25B8 ")}
                    </button>
                  `:H`
                    <p class="breadcrumb">
                      ${f.join(tr?" \u25C2 ":" \u25B8 ")}
                    </p>
                  `:at}
          <p class="main">${S}</p>
        </span>
        ${c?H`
                ${this._shouldShowHistory(o)?H`
                        <ha-icon-button
                          slot="headerActionItems"
                          .label=${this.hass.localize("ui.dialogs.more_info_control.history")}
                          .path=${Bk}
                          @click=${this._goToHistory}
                        ></ha-icon-button>
                      `:at}
                ${a?H`
                        <ha-icon-button
                          slot="headerActionItems"
                          .label=${this.hass.localize("ui.dialogs.more_info_control.settings")}
                          .path=${jk}
                          @click=${this._goToSettings}
                        ></ha-icon-button>
                        <ha-dropdown
                          slot="headerActionItems"
                          @closed=${Pi}
                          @wa-select=${this._handleMenuAction}
                          placement="bottom-end"
                        >
                          <ha-icon-button
                            slot="trigger"
                            .label=${this.hass.localize("ui.common.menu")}
                            .path=${Pg}
                          ></ha-icon-button>

                          ${o==="camera"?H`
                                  ${b}
                                  <wa-divider></wa-divider>
                                `:at}
                          ${this._shouldShowAddEntityTo()?H`
                                  <ha-dropdown-item value="add_to">
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${Ng}
                                    ></ha-svg-icon>
                                    ${h}
                                  </ha-dropdown-item>

                                  <wa-divider></wa-divider>
                                `:at}
                          ${jt?H`
                                  <ha-dropdown-item value="toggle_edit">
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${this._infoEditMode?Jk:Qk}
                                    ></ha-svg-icon>
                                    ${this._infoEditMode?this.hass.localize("ui.dialogs.more_info_control.exit_edit_mode"):lt?.editMode}
                                  </ha-dropdown-item>
                                  <ha-dropdown-item
                                    value="reset_favorites"
                                    .disabled=${ci}
                                  >
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${Hk}
                                    ></ha-svg-icon>
                                    ${lt?.reset}
                                  </ha-dropdown-item>
                                  <ha-dropdown-item
                                    value="copy_favorites"
                                    .disabled=${er}
                                  >
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${Kk}
                                    ></ha-svg-icon>
                                    ${lt?.copy}
                                  </ha-dropdown-item>
                                  <wa-divider></wa-divider>
                                `:at}
                          ${s?H`
                                  <ha-dropdown-item value="device">
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${l==="service"?tI:Gk}
                                    ></ha-svg-icon>
                                    ${this.hass.localize(`ui.dialogs.more_info_control.${l}_info`)}
                                  </ha-dropdown-item>
                                `:at}
                          ${this._shouldShowEditIcon(o,t)?H`
                                  <ha-dropdown-item value="edit">
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${eI}
                                    ></ha-svg-icon>
                                    ${this.hass.localize(`ui.dialogs.more_info_control.edit_domain.${o}`)||this.hass.localize("ui.dialogs.more_info_control.edit")}
                                  </ha-dropdown-item>
                                `:at}
                          <ha-dropdown-item value="related">
                            <ha-svg-icon
                              slot="icon"
                              .path=${Xk}
                            ></ha-svg-icon>
                            ${this.hass.localize("ui.dialogs.more_info_control.related")}
                          </ha-dropdown-item>
                          <ha-dropdown-item value="details">
                            <ha-svg-icon
                              slot="icon"
                              .path=${Zk}
                            ></ha-svg-icon>
                            ${this.hass.localize("ui.dialogs.more_info_control.details")}
                          </ha-dropdown-item>
                        </ha-dropdown>
                      `:H`
                        ${this._shouldShowAddEntityTo()?H`
                                <ha-icon-button
                                  slot="headerActionItems"
                                  .label=${h}
                                  .path=${Ng}
                                  @click=${this._goToAddEntityTo}
                                ></ha-icon-button>
                              `:at}
                        ${o==="camera"?H`
                                <ha-dropdown
                                  slot="headerActionItems"
                                  @closed=${Pi}
                                  @wa-select=${this._handleMenuAction}
                                  placement="bottom-end"
                                >
                                  <ha-icon-button
                                    slot="trigger"
                                    .label=${this.hass.localize("ui.common.menu")}
                                    .path=${Pg}
                                  ></ha-icon-button>
                                  ${b}
                                </ha-dropdown>
                              `:at}
                      `}
              `:this._currView==="details"?H`
                  <ha-icon-button
                    slot="headerActionItems"
                    .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
                    .path=${qk}
                    @click=${this._toggleDetailsYamlMode}
                  ></ha-icon-button>
                `:this._childView?.viewHeaderTag?ui(this._childView.viewHeaderTag,{slot:"headerActionItems",hass:this.hass,params:this._childView.viewParams}):at}
        <div
          class=${Hg({"content-wrapper":!0,"settings-view":this._currView==="settings"})}
        >
          ${aI(this._entityId,H`
              <div
                class="content ha-scrollbar"
                tabindex="-1"
                @entity-entry-updated=${this._entryUpdated}
                @toggle-edit-mode=${this._handleToggleInfoEditModeEvent}
                @hass-more-info=${this._handleMoreInfoEvent}
              >
                ${this._currView==="settings"?H`
                        <div ?hidden=${!!this._childView}>
                          <ha-more-info-settings
                            .hass=${this.hass}
                            .entityId=${this._entityId}
                            .entry=${this._entry}
                          ></ha-more-info-settings>
                        </div>
                        ${le}
                      `:nI(this._childView?le:this._currView==="info"?H`
                                <ha-more-info-info
                                  .hass=${this.hass}
                                  .entityId=${this._entityId}
                                  .entry=${this._entry}
                                  .editMode=${this._infoEditMode}
                                  .data=${this._data}
                                ></ha-more-info-info>
                              `:this._currView==="history"?H`
                                  <ha-more-info-history-and-logbook
                                    .hass=${this.hass}
                                    .entityId=${this._entityId}
                                  ></ha-more-info-history-and-logbook>
                                `:this._currView==="related"?H`
                                    <ha-more-info-related
                                      .hass=${this.hass}
                                      .entry=${this._entry}
                                      .params=${{entityId:e}}
                                    ></ha-more-info-related>
                                  `:this._currView==="add_to"?H`
                                      <ha-more-info-add-to
                                        .entityId=${e}
                                        @add-to-action-selected=${this._goBack}
                                      ></ha-more-info-add-to>
                                    `:this._currView==="details"?H`
                                        <ha-more-info-details
                                          .hass=${this.hass}
                                          .entry=${this._entry}
                                          .params=${{entityId:e}}
                                          .yamlMode=${this._detailsYamlMode}
                                        ></ha-more-info-details>
                                      `:at)}
              </div>
            `)}
          ${this.renderScrollableFades()}
        </div>
      </ha-adaptive-dialog>
    `}firstUpdated(e){super.firstUpdated(e),this.addEventListener("close-dialog",()=>this.closeDialog()),this.addEventListener("close-child-view",()=>this._goBack())}updated(e){super.updated(e);let t=e.get("_currView");if(t==="settings"&&this._currView!=="settings"&&this._discardDirtyStateChanges(),t==="details"&&this._currView!=="details"){let o=this._dialogElement?.shadowRoot?.querySelector("ha-dialog");o&&p(o,"dialog-set-fullscreen",!1)}this._currView==="settings"&&this._entry&&(e.has("_currView")&&e.get("_currView")!=="settings"||e.has("_entry")&&!e.get("_entry"))&&this._initDirtyTracking({type:"deep"}),e.has("_currView")&&(this._infoEditMode=!1,this._detailsYamlMode=!1),e.has("_entityId")&&this._reportShownEntityToExternalApp(e.get("_entityId"))}_reportShownEntityToExternalApp(e){let t=this.hass.auth.external;t&&(this._entityId?t.fireMessage({type:"more_info/opened",payload:{entity_id:this._entityId}}):e&&t.fireMessage({type:"more_info/closed",payload:{entity_id:e}}))}_entryUpdated(e){this._entry=e.detail}_cameraAspectRatioChanged(e){this._cameraAspectRatio=e.detail.aspectRatio}_cameraControlsHeightChanged(e){this._cameraControlsHeight=e.detail.height}_enlarge(){mo(()=>{this._fill=!this._fill})}_handleOpened(){window.addEventListener("dialog-closed",this._enableEscapeKeyClose),window.addEventListener("show-dialog",this._disableEscapeKeyClose)}_handleMoreInfoEvent(e){e.stopPropagation();let t=e.detail.entityId;if(!t)return;let o=e.detail.view||e.detail.tab||Lt;if(t===this._entityId){this._infoEditMode=!1,this._detailsYamlMode=!1,this._setView(o);return}this._parentEntityIds=[...this._parentEntityIds,this._entityId],this._entityId=t,this._currView=o==="details"?o:Lt,this._initialView=o,this._infoEditMode=!1,this._detailsYamlMode=!1,this._childViewStack=[],this._loadEntityRegistryEntry(),this._syncUrl()}static get styles(){return[...super.styles,jn,Zd,Qt,iI`
        :host {
          --ha-bottom-sheet-height: calc(
            100vh - max(var(--safe-area-inset-top), 48px)
          );
          --ha-bottom-sheet-height: calc(
            100dvh - max(var(--safe-area-inset-top), 48px)
          );
          --ha-bottom-sheet-max-height: var(--ha-bottom-sheet-height);
        }

        ha-adaptive-dialog {
          --dialog-content-padding: 0;
        }

        /* The dialog's margin, its header of about 68px and the controls
           below the picture */
        ha-adaptive-dialog.camera {
          --video-max-height: calc(
            100vh - var(--ha-space-20) -
              68px - var(--more-info-camera-controls-height, 0px)
          );
          /* Along with the height of the picture */
          --ha-dialog-width-transition:
            min-width var(--ha-animation-duration-normal) ease-out,
            max-width var(--ha-animation-duration-normal) ease-out;
        }

        /* A custom property takes any value, so it can't fall back to the
           declaration before it. svh like the height limit of the dialog. */
        @supports (height: 1svh) {
          ha-adaptive-dialog.camera {
            --video-max-height: calc(
              100svh - var(--ha-space-20) -
                68px - var(--more-info-camera-controls-height, 0px)
            );
          }
        }

        .content-wrapper {
          flex: 1 1 auto;
          min-height: 0;
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .content {
          outline: none;
          flex: 1;
          overflow: auto;
          /* Keep the content width constant when the scrollbar toggles;
             otherwise width-dependent content can flicker at the overflow
             threshold (#53228). */
          scrollbar-gutter: stable;
        }

        .content-wrapper.settings-view .fade-bottom {
          bottom: calc(
            var(--ha-space-14) +
              max(var(--safe-area-inset-bottom), var(--ha-space-4))
          );
        }

        ha-more-info-history-and-logbook {
          padding: var(--ha-space-2) 0 var(--ha-space-6) 0;
          display: block;
        }

        .title {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          margin: 0 0 calc(var(--ha-space-2) * -1) 0;
        }

        .title p {
          margin: 0;
          min-width: 0;
          width: 100%;
          text-overflow: ellipsis;
          overflow: hidden;
        }

        .title .main {
          color: var(--primary-text-color);
          font-size: var(--ha-font-size-xl);
          line-height: var(--ha-line-height-condensed);
        }

        .title .breadcrumb {
          color: var(--secondary-text-color);
          font-size: var(--ha-font-size-m);
          font-family: var(--ha-font-family-heading, inherit);
          line-height: 16px;
          --mdc-icon-size: 16px;
          padding: var(--ha-space-1);
          margin: calc(var(--ha-space-1) * -1);
          margin-top: calc(var(--ha-space-2) * -1);
          background: none;
          border: none;
          outline: none;
          display: inline;
          border-radius: var(--ha-border-radius-md);
          transition: background-color 180ms ease-in-out;
          min-width: 0;
          max-width: 100%;
          text-overflow: ellipsis;
          overflow: hidden;
          text-align: left;
        }

        .title button.breadcrumb {
          cursor: pointer;
        }

        .title button.breadcrumb:focus-visible,
        .title button.breadcrumb:hover {
          background-color: rgba(var(--rgb-secondary-text-color), 0.08);
        }
      `]}};r([Vg({attribute:!1})],Z.prototype,"hass",2),r([g({context:fe,subscribe:!0})],Z.prototype,"_api",2),r([Vg({type:Boolean,reflect:!0})],Z.prototype,"large",2),r([st()],Z.prototype,"_fill",2),r([st()],Z.prototype,"_cameraAspectRatio",2),r([st()],Z.prototype,"_cameraControlsHeight",2),r([st()],Z.prototype,"_open",2),r([st()],Z.prototype,"_parentEntityIds",2),r([Ug(".content")],Z.prototype,"_contentElement",2),r([Ug("ha-adaptive-dialog")],Z.prototype,"_dialogElement",2),r([st()],Z.prototype,"_entityId",2),r([st()],Z.prototype,"_data",2),r([st()],Z.prototype,"_currView",2),r([st()],Z.prototype,"_initialView",2),r([st()],Z.prototype,"_childViewStack",2),r([st()],Z.prototype,"_entry",2),r([st()],Z.prototype,"_infoEditMode",2),r([st()],Z.prototype,"_detailsYamlMode",2),r([st()],Z.prototype,"_isEscapeEnabled",2),Z=r([oI("ha-more-info-dialog")],Z);import{css as $I,html as wn,nothing as AI}from"lit";import{customElement as MI,property as rb,state as RI}from"lit/decorators.js";import Wg from"@home-assistant/webawesome/dist/components/tab-group/tab-group.js";import{css as cI}from"lit";import{customElement as dI,property as hs}from"lit/decorators.js";var ms=class{constructor(n,{selector:e,enabled:t}){this.mouseIsDown=!1;this.scrolled=!1;this.scrolling=!1;this.scrollStartX=0;this.scrollLeft=0;this._enabled=!0;this._mouseDown=n=>{let e=this._scrollContainer;e&&(this.scrollStartX=n.pageX-e.offsetLeft,this.scrollLeft=e.scrollLeft,this.mouseIsDown=!0,this.scrolled=!1,window.addEventListener("mousemove",this._mouseMove),window.addEventListener("mouseup",this._mouseUp,{once:!0}))};this._mouseUp=()=>{this.mouseIsDown=!1,this.scrolling=!1,this._host.requestUpdate(),window.removeEventListener("mousemove",this._mouseMove)};this._mouseMove=n=>{if(!this.mouseIsDown)return;let e=this._scrollContainer;if(!e)return;let o=n.pageX-e.offsetLeft-this.scrollStartX;this.scrolled||(this.scrolled=Math.abs(o)>1,this.scrolling=this.scrolled,this._host.requestUpdate()),e.scrollLeft=this.scrollLeft-o};this._selector=e,this._host=n,this.enabled=t??!0,n.addController(this)}get enabled(){return this._enabled}set enabled(n){n!==this._enabled&&(this._enabled=n,this._enabled?this._attach():this._detach(),this._host.requestUpdate())}hostUpdated(){!this.enabled||this._scrollContainer||this._attach()}hostDisconnected(){this._detach()}_attach(){this._scrollContainer=this._host.renderRoot?.querySelector(this._selector),this._scrollContainer&&this._scrollContainer.addEventListener("mousedown",this._mouseDown)}_detach(){window.removeEventListener("mousemove",this._mouseMove),window.removeEventListener("mouseup",this._mouseUp),this._scrollContainer&&(this._scrollContainer.removeEventListener("mousedown",this._mouseDown),this._scrollContainer=void 0),this.scrolled=!1,this.scrolling=!1,this.mouseIsDown=!1,this.scrollStartX=0,this.scrollLeft=0}};v();var qg=300,jg=30,Qi=class extends Wg{constructor(){super(...arguments);this._dragScrollController=new ms(this,{selector:".nav"});this.tabTag="ha-tab-group-tab";this.tabOnly=!0;this.sortable=!1;this._handleTouchStart=e=>{let t=!!this.handleSelector&&e.composedPath().some(o=>o instanceof Element&&o.matches(this.handleSelector));this._sortable.option("delay",t?0:qg)};this._handleSortableStart=e=>{if(this._sortPlaceholder=document.createComment("sort-placeholder"),e.item.after(this._sortPlaceholder),this.querySelector(":scope > .sortable-fallback")?.remove(),getComputedStyle(this.nav).direction!=="rtl")return;let t={capture:!0,passive:!0};window.addEventListener("dragover",this._unblockRtlAutoScroll,t),window.addEventListener("touchmove",this._unblockRtlAutoScroll,t)};this._unblockRtlAutoScroll=e=>{let t="touches"in e?e.touches[0]?.clientX:e.clientX;if(t===void 0||this.nav.scrollLeft!==0)return;let o=this.nav.getBoundingClientRect().left;Math.abs(t-o)<=jg&&(this.nav.scrollLeft=-1)};this._handleSortableEnd=e=>{this._removeRtlAutoScrollListeners(),this._sortPlaceholder?.replaceWith(e.item),this._sortPlaceholder=void 0};this._handleSortableUpdate=e=>{p(this,"item-moved",{oldIndex:e.oldIndex,newIndex:e.newIndex})};this._handleKeyDown=e=>{if((e.key==="Enter"||e.key===" ")&&e.composedPath()[0]instanceof HTMLButtonElement&&e.target.closest(this.tabTag)){e.stopPropagation();return}(e.altKey||e.metaKey)&&e.stopPropagation(),this.sortable&&e.altKey&&!(e.ctrlKey||e.metaKey)&&!e.shiftKey&&(e.key==="ArrowUp"||e.key==="ArrowDown")&&this._moveTabWithKeyboard(e)}}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._handleKeyDown,!0),this.hasUpdated&&this.sortable&&this._createSortable()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._handleKeyDown,!0),this._destroySortable()}updated(e){super.updated(e),e.has("sortable")&&(this._dragScrollController.enabled=!this.sortable,this.sortable?this._createSortable():this._destroySortable())}async _createSortable(){if(this._sortable)return;let e=(await Promise.resolve().then(()=>(El(),xl))).default;if(this._sortable||!this.sortable||!this.isConnected)return;let t={draggable:this.tabTag,direction:this.placement==="start"||this.placement==="end"?"vertical":"horizontal",scroll:this.nav,forceAutoScrollFallback:!0,scrollSensitivity:jg,scrollSpeed:20,animation:150,delay:qg,delayOnTouchOnly:!0,supportPointer:!1,onStart:this._handleSortableStart,onEnd:this._handleSortableEnd,onUpdate:this._handleSortableUpdate};this._sortable=new e(this,t),this.addEventListener("touchstart",this._handleTouchStart,{capture:!0,passive:!0})}_destroySortable(){this._sortable?.destroy(),this._sortable=void 0,this.removeEventListener("touchstart",this._handleTouchStart,!0),this._removeRtlAutoScrollListeners()}_removeRtlAutoScrollListeners(){window.removeEventListener("dragover",this._unblockRtlAutoScroll,!0),window.removeEventListener("touchmove",this._unblockRtlAutoScroll,!0)}_moveTabWithKeyboard(e){let t=e.target.closest(this.tabTag);if(!t)return;let o=[...this.children].filter(l=>l.localName===this.tabTag),a=o.indexOf(t),s=a+(e.key==="ArrowUp"?-1:1);e.preventDefault(),!(a===-1||s<0||s>=o.length)&&p(this,"item-moved",{oldIndex:a,newIndex:s})}handleClick(e){this._dragScrollController.scrolled||super.handleClick(e)}static get styles(){return[Wg.styles,cI`
        :host {
          --track-width: 2px;
          --track-color: var(--ha-tab-track-color, var(--divider-color));
          --indicator-color: var(
            --ha-tab-indicator-color,
            var(--primary-color)
          );
          --wa-color-neutral-on-quiet: var(--indicator-color);
        }

        .tab-group-top ::slotted(ha-tab-group-tab[active]) {
          border-block-end: solid var(--track-width) var(--indicator-color);
          margin-block-end: calc(-1 * var(--track-width));
        }

        .tab-group-start ::slotted(ha-tab-group-tab[active]) {
          border-inline-end: solid var(--track-width) var(--indicator-color);
          margin-inline-end: calc(-1 * var(--track-width));
        }

        .tab-group-end ::slotted(ha-tab-group-tab[active]) {
          border-inline-start: solid var(--track-width) var(--indicator-color);
          margin-inline-start: calc(-1 * var(--track-width));
        }

        ::slotted(.sortable-ghost) {
          opacity: 0.4;
        }

        .scroll-button::part(base):hover {
          background-color: transparent;
        }
      `]}};r([hs({attribute:"tab-tag"})],Qi.prototype,"tabTag",2),r([hs({attribute:"tab-only",type:Boolean})],Qi.prototype,"tabOnly",2),r([hs({type:Boolean})],Qi.prototype,"sortable",2),r([hs({attribute:"handle-selector"})],Qi.prototype,"handleSelector",2),Qi=r([dI("ha-tab-group")],Qi);import Kg from"@home-assistant/webawesome/dist/components/tab/tab.js";import{css as pI}from"lit";import{customElement as uI}from"lit/decorators.js";var fs=class extends Kg{static get styles(){return[Kg.styles,pI`
        :host {
          font-size: var(--ha-font-size-m);
          --wa-color-brand-on-quiet: var(
            --ha-tab-active-text-color,
            var(--primary-color)
          );
          --wa-color-neutral-on-quiet: var(--wa-color-brand-on-quiet);
          opacity: 0.8;

          color: inherit;

          --wa-space-l: 16px;
        }

        :host([active]:not([disabled])) {
          opacity: 1;
        }

        @media (hover: hover) {
          :host(:hover:not([disabled]):not([active])) .tab {
            color: var(--wa-color-brand-on-quiet);
          }
        }
      `]}};fs=r([uI("ha-tab-group-tab")],fs);var Gg=i=>{let n=i?.entity;return typeof n=="string"?n:void 0};var $c=i=>customElements.get(i.replace("custom:",""));import{state as DI}from"lit/decorators.js";v();import{css as CI,html as qt,LitElement as TI,nothing as Ac}from"lit";import{property as bs,query as kI,state as Ei}from"lit/decorators.js";import{cache as II}from"lit/directives/cache.js";import{StructError as mI}from"superstruct";var Yg=(i,n)=>{if(!(n instanceof mI))return{warnings:[n.message],errors:void 0};let e=[],t=[];for(let o of n.failures())if(o.value===void 0)e.push(i("ui.errors.config.key_missing",{key:o.path.join(".")}));else if(o.type==="never")t.push(i("ui.errors.config.key_not_expected",{key:o.path.join(".")}));else{if(o.type==="union")continue;o.type==="enums"?t.push(i("ui.errors.config.key_wrong_type",{key:o.path.join("."),type_correct:o.message.replace("Expected ","").split(", ")[0],type_wrong:JSON.stringify(o.value)})):t.push(i("ui.errors.config.key_wrong_type",{key:o.path.join("."),type_correct:o.refinement||o.type,type_wrong:JSON.stringify(o.value)}))}return{warnings:t,errors:e}};Fa();import hI from"@home-assistant/webawesome/dist/components/animation/animation.js";import{customElement as fI,property as gI}from"lit/decorators.js";var xn=class extends hI{constructor(){super();this.play=!0;this.iterations=1,this.fill="both",this.name="fadeIn"}};r([gI({type:Boolean})],xn.prototype,"play",2),xn=r([fI("ha-fade-in")],xn);$i();pa();pa();import{css as bI}from"lit";import{customElement as yI}from"lit/decorators.js";var gs=class extends K{static get styles(){return[super.styles,bI`
        :host {
          display: inline-flex;
          /* As tall as the line, so from its top, or it can stick out of it
             and make the line taller */
          vertical-align: top;
          align-items: center;
          width: var(--ha-skeleton-text-width, 140px);
          max-width: 100%;
          height: 1.2em;
          height: 1lh;
          min-height: 0;
        }
        .indicator {
          height: 0.75em;
        }
      `]}};gs=r([yI("ha-skeleton-text")],gs);Hl();var En=class extends Error{constructor(n,e,t){super(n),this.name="GUISupportError",this.warnings=e,this.errors=t}};var ve=class extends TI{constructor(){super(...arguments);this.inDialog=!1;this._guiMode=!0;this._loading=!1;this._yamlError=!1;this._loadCount=0}get value(){return this._config}set value(e){this._config&&Ut(e,this._config,{compareSymbols:!0})||(this._config=e,this._errors=void 0,this._setConfig())}_setConfig(){if(!this._errors&&!this._yamlError)try{this._updateConfigElement()}catch(e){this._errors=[e.message]}this.updateComplete.then(()=>{p(this,"config-changed",{config:this.value,error:this._errors?.join(", "),guiModeAvailable:!(this.hasWarning||this.hasError||this._guiSupported===!1)})})}get hasWarning(){return this._warnings!==void 0&&this._warnings.length>0}get hasError(){return this._yamlError||this._errors!==void 0&&this._errors.length>0}get GUImode(){return this._guiMode}set GUImode(e){this._guiMode=e,this.updateComplete.then(()=>{p(this,"GUImode-changed",{guiMode:e,guiModeAvailable:!(this.hasWarning||this.hasError||this._guiSupported===!1)})})}async toggleMode(){this.GUImode||this._yamlEditor?.disableCodeEditorFullscreen(),this.GUImode=!this.GUImode,this.GUImode||(await this.updateComplete,this._yamlEditor?.focus())}focusYamlEditor(){this._configElement?.focusYamlEditor&&this._configElement.focusYamlEditor(),this._yamlEditor&&this._yamlEditor.focus()}async getConfigElement(){}async getConfigForm(){}renderConfigElement(){return qt`${this._configElement}`}_renderSubElement(){return qt`
      <hui-sub-element-editor
        .hass=${this.hass}
        .config=${this._subElementEditorConfig}
        @go-back=${this._goBack}
        @config-changed=${this._subElementChanged}
      >
      </hui-sub-element-editor>
    `}_subElementChanged(e){e.stopPropagation();let t=e.detail.config;this._subElementEditorConfig={...this._subElementEditorConfig,elementConfig:t},this._subElementEditorConfig.saveElementConfig?.(t)}_goBack(e){e.stopPropagation(),this._subElementEditorConfig=void 0}async _editSubElement(e){e.stopPropagation(),await Promise.resolve().then(()=>_(y(),1)),this._subElementEditorConfig={type:e.detail.type,elementConfig:e.detail.config,context:e.detail.context,saveElementConfig:e.detail.saveConfig}}_renderLoading(){return qt`
      <ha-fade-in .duration=${300} easing="ease-in">
        <div
          class="loading"
          role="progressbar"
          aria-label=${this.hass.localize("ui.common.loading")}
        >
          <div class="loading-field">
            <ha-skeleton-text></ha-skeleton-text>
            <ha-skeleton class="input"></ha-skeleton>
          </div>
          <div class="loading-field">
            <ha-skeleton-text></ha-skeleton-text>
            <div class="boxes">
              <ha-skeleton class="box"></ha-skeleton>
              <ha-skeleton class="box"></ha-skeleton>
              <ha-skeleton class="box"></ha-skeleton>
            </div>
          </div>
        </div>
      </ha-fade-in>
    `}render(){return qt`
      <div class="wrapper">
        ${this.GUImode?qt`
                <div
                  class="gui-editor"
                  @edit-sub-element=${this._editSubElement}
                >
                  ${this._loading?this._renderLoading():II(this._subElementEditorConfig?this._renderSubElement():this.renderConfigElement())}
                </div>
              `:qt`
                <div class="yaml-editor">
                  <ha-yaml-editor
                    .defaultValue=${this._config}
                    .inDialog=${this.inDialog}
                    @value-changed=${this._handleYAMLChanged}
                    @keydown=${this._ignoreKeydown}
                    dir="ltr"
                  ></ha-yaml-editor>
                </div>
              `}
        ${this._guiSupported===!1&&this._loading===!1?qt`
                <ha-alert
                  alert-type="info"
                  .title=${this.hass.localize("ui.errors.config.visual_editor_not_supported")}
                >
                  ${this.hass.localize("ui.errors.config.visual_editor_not_supported_reason_type")}
                  <br />
                  ${this.hass.localize("ui.errors.config.edit_in_yaml_supported")}
                </ha-alert>
              `:Ac}
        ${this._errors?.length?qt`
                <ha-alert
                  alert-type="error"
                  .title=${this.hass.localize("ui.errors.config.configuration_error")}
                >
                  <ul>
                    ${this._errors.map(e=>qt`<li>${e}</li>`)}
                  </ul>
                </ha-alert>
              `:Ac}
        ${this.hasWarning?qt`
                <ha-alert
                  alert-type="warning"
                  .title=${this.hass.localize("ui.errors.config.visual_editor_not_supported")}
                >
                  <ul>
                    ${this._warnings.map(e=>qt`<li>${e}</li>`)}
                  </ul>
                  ${this.hass.localize("ui.errors.config.edit_in_yaml_supported")}
                </ha-alert>
              `:Ac}
      </div>
    `}updated(e){super.updated(e),this._configElement&&e.has("hass")&&(this._configElement.hass=this.hass),this._configElement&&"lovelace"in this._configElement&&e.has("lovelace")&&(this._configElement.lovelace=this.lovelace),this._configElement&&e.has("context")&&(this._configElement.context=this.context)}_handleUIConfigChanged(e){if(e.stopPropagation(),!this.GUImode)return;let t=e.detail.config;Object.keys(t).forEach(o=>{t[o]===void 0&&delete t[o]}),this.value=t}_handleYAMLChanged(e){e.stopPropagation(),e.detail.isValid?(this._config=e.detail.value,this._errors=void 0,this._yamlError=!1):this._yamlError=!0,this._setConfig()}async unloadConfigElement(){this._configElement=void 0,this._guiSupported=void 0}async loadConfigElement(){if(this._configElement)return;this._loading=!0;let e=await this.getConfigElement();if(!e){let t=await this.getConfigForm();if(t){await Promise.resolve().then(()=>(ib(),tb)),e=document.createElement("hui-form-editor");let{schema:o,assertConfig:a,computeLabel:s,computeHelper:l}=t;e.schema=o,s&&(e.computeLabel=s),l&&(e.computeHelper=l),a&&(e.assertConfig=a)}}e?(e.hass=this.hass,"lovelace"in e&&(e.lovelace=this.lovelace),e.context=this.context,e.addEventListener("config-changed",t=>this._handleUIConfigChanged(t)),this._guiSupported=!0):this._guiSupported=!1,this._configElement=e}async _updateConfigElement(){if(!this.value)return;let e=++this._loadCount;try{if(this._errors=void 0,this._warnings=void 0,await this.loadConfigElement(),this._configElement)try{this._configElement.setConfig(this.value)}catch(t){let o=Yg(this.hass.localize,t);throw new En("Config is not supported",o.warnings,o.errors)}else this._guiSupported=!1,this.GUImode=!1}catch(t){if(e!==this._loadCount)return;t instanceof En?(this._warnings=t.warnings??[t.message],this._errors=t.errors||void 0):this._errors=[t.message],this.GUImode=!1}finally{e===this._loadCount&&(this._loading=!1)}}_ignoreKeydown(e){e.stopPropagation()}static{this.styles=CI`
    :host {
      display: flex;
    }
    .wrapper {
      width: 100%;
    }
    .gui-editor,
    .yaml-editor {
      padding: 8px 0px;
    }
    ha-code-editor {
      --code-mirror-max-height: calc(100vh - 245px);
    }
    .loading {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-6);
    }
    .loading-field {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-2);
    }
    .loading ha-skeleton-text {
      --ha-skeleton-text-width: 120px;
    }
    .loading .input {
      height: 56px;
    }
    .loading .boxes {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--ha-space-3);
    }
    .loading .box {
      height: 96px;
      --ha-skeleton-border-radius: var(
        --ha-card-border-radius,
        var(--ha-border-radius-lg)
      );
    }
  `}};r([bs({attribute:!1})],ve.prototype,"hass",2),r([bs({attribute:!1})],ve.prototype,"lovelace",2),r([bs({attribute:!1})],ve.prototype,"context",2),r([bs({type:Boolean,attribute:"in-dialog"})],ve.prototype,"inDialog",2),r([Ei()],ve.prototype,"_config",2),r([Ei()],ve.prototype,"_configElement",2),r([Ei()],ve.prototype,"_subElementEditorConfig",2),r([Ei()],ve.prototype,"_guiMode",2),r([Ei()],ve.prototype,"_errors",2),r([Ei()],ve.prototype,"_warnings",2),r([Ei()],ve.prototype,"_guiSupported",2),r([Ei()],ve.prototype,"_loading",2),r([Ei()],ve.prototype,"_yamlError",2),r([kI("ha-yaml-editor")],ve.prototype,"_yamlEditor",2);var Eo=class extends ve{get configElementType(){return this.value?this.value.type:void 0}async loadConfigElement(){if(this._configElementType!==this.configElementType){if(this.unloadConfigElement(),!this.configElementType)throw new Error(this.hass.localize("ui.errors.config.no_type_provided"));this._configElementType=this.configElementType}return super.loadConfigElement()}};r([DI()],Eo.prototype,"_configElementType",2);var LI=["config","visibility","layout"],Ji=class extends Eo{constructor(){super(...arguments);this.showVisibilityTab=!1;this._currTab=LI[0]}async getConfigElement(){let e=await $c(this.configElementType);if(e&&e.getConfigElement)return e.getConfigElement()}async getConfigForm(){let e=await $c(this.configElementType);if(e&&e.getConfigForm)return e.getConfigForm()}_configChanged(e){e.stopPropagation(),this.value=e.detail.value}get _showLayoutTab(){return!!this.sectionConfig&&(this.sectionConfig.type===void 0||this.sectionConfig.type==="grid")}renderConfigElement(){let e=["config"];if(this.showVisibilityTab&&e.push("visibility"),this._showLayoutTab&&e.push("layout"),e.length===1)return super.renderConfigElement();let t=AI;switch(this._currTab){case"config":t=wn`${super.renderConfigElement()}`;break;case"visibility":t=wn`
          <hui-card-visibility-editor
            .hass=${this.hass}
            .config=${this.value}
            .entityId=${this.value?Gg(this.value):void 0}
            @value-changed=${this._configChanged}
          ></hui-card-visibility-editor>
        `;break;case"layout":t=wn`
          <hui-card-layout-editor
            .hass=${this.hass}
            .config=${this.value}
            .sectionConfig=${this.sectionConfig}
            @value-changed=${this._configChanged}
          >
          </hui-card-layout-editor>
        `}return wn`
      <ha-tab-group @wa-tab-show=${this._handleTabChanged}>
        ${e.map(o=>wn`
            <ha-tab-group-tab
              slot="nav"
              .active=${this._currTab===o}
              panel=${o}
            >
              ${this.hass.localize(`ui.panel.lovelace.editor.edit_card.tab_${o}`)}
            </ha-tab-group-tab>
          `)}
      </ha-tab-group>
      ${t}
    `}_handleTabChanged(e){let t=e.detail.name;t!==this._currTab&&(this._currTab=t)}};Ji.styles=[Eo.styles,$I`
      .gui-editor,
      .yaml-editor {
        padding: 0;
      }

      ha-tab-group {
        margin-bottom: 16px;
      }

      ha-tab-group-tab {
        flex: 1;
      }

      ha-tab-group-tab::part(base) {
        width: 100%;
        justify-content: center;
      }
    `],r([rb({type:Boolean,attribute:"show-visibility-tab"})],Ji.prototype,"showVisibilityTab",2),r([rb({attribute:!1})],Ji.prototype,"sectionConfig",2),r([RI()],Ji.prototype,"_currTab",2),Ji=r([MI("hui-card-element-editor")],Ji);
