// Generated from home-assistant/frontend 20261125.7 (Apache-2.0) by update.ts.
var eo=Object.create;var Ft=Object.defineProperty;var Ci=Object.getOwnPropertyDescriptor;var to=Object.getOwnPropertyNames;var io=Object.getPrototypeOf,ro=Object.prototype.hasOwnProperty;var no=(t,r)=>()=>{try{return r||t((r={exports:{}}).exports,r),r.exports}catch(e){throw r=0,e}};var oo=(t,r,e,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let n of to(r))!ro.call(t,n)&&n!==e&&Ft(t,n,{get:()=>r[n],enumerable:!(i=Ci(r,n))||i.enumerable});return t};var Mi=(t,r,e)=>(e=t!=null?eo(io(t)):{},oo(r||!t||!t.__esModule?Ft(e,"default",{value:t,enumerable:!0}):e,t));var o=(t,r,e,i)=>{for(var n=i>1?void 0:i?Ci(r,e):r,a=t.length-1,s;a>=0;a--)(s=t[a])&&(n=(i?s(r,e,n):s(n))||n);return i&&n&&Ft(r,e,n),n};var qt=no(()=>{});import Di from"@home-assistant/webawesome/dist/components/button/button.js";import{css as ao}from"lit";import{customElement as so,property as lo}from"lit/decorators.js";var qe=class extends Di{constructor(){super(...arguments);this.variant="brand"}updated(e){super.updated(e),this.ariaPressed!=null?this.button.setAttribute("aria-pressed",this.ariaPressed):e.has("ariaPressed")&&this.button.removeAttribute("aria-pressed")}static get styles(){return[Di.styles,ao`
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
      `]}};o([lo({attribute:"aria-pressed"})],qe.prototype,"ariaPressed",2),qe=o([so("ha-button")],qe);import{STATE_RUNNING as cr}from"home-assistant-js-websocket";import{css as Da,html as Ce,LitElement as ka,nothing as lt}from"lit";import{customElement as Aa,property as ue,query as Zt,state as j}from"lit/decorators.js";import{repeat as Ra}from"lit/directives/repeat.js";import{styleMap as dr}from"lit/directives/style-map.js";import mr from"memoize-one";import{ContextEvent as co}from"@lit/context";var $t=class{constructor(r,e,i,n=!0){this._host=r;this._context=e;this._assign=i;this._subscribe=n;this._callback=(r,e)=>{this._unsubscribe&&this._unsubscribe!==e&&this._unsubscribe(),this._subscribe?this._unsubscribe=e:(e?.(),this._unsubscribe=void 0),this._assign(r)};this._host.addController(this)}hostConnected(){this._host.dispatchEvent(new co(this._context,this._host,this._callback,this._subscribe))}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}},mo=({context:t,subscribe:r=!1})=>(e,i)=>{if(typeof i=="object")throw new Error("This decorator does not support this compilation type.");e.constructor.addInitializer(n=>{new $t(n,t,a=>{n[i]=a},r)})},E=mo;var m=(t,r,e,i)=>{i=i||{},e=e??{};let n=new Event(r,{bubbles:i.bubbles===void 0?!0:i.bubbles,cancelable:!!i.cancelable,composed:i.composed===void 0?!0:i.composed});return n.detail=e,t.dispatchEvent(n),n};var ki=t=>new Promise(r=>{let e=new Image;e.onload=()=>r(e),e.onerror=()=>r(void 0),e.src=t});var Ai=(t,r)=>po(t.attributes,r),po=(t,r)=>(t.supported_features&r)!==0;var Ri=(t,r="_")=>{let e="\xE0\xE1\xE2\xE4\xE6\xE3\xE5\u0101\u0103\u0105\u0430\u0431\xE7\u0107\u010D\u0111\u010F\u0434\xE8\xE9\xEA\xEB\u0113\u0117\u0119\u011B\u0435\u0451\u044D\u0444\u011F\u01F5\u0433\u1E27\xEE\xEF\xED\u012B\u012F\xEC\u0131\u0130\u0438\u0439\u043A\u0142\u043B\u1E3F\u043C\xF1\u0144\u01F9\u0148\u043D\xF4\xF6\xF2\xF3\u0153\xF8\u014D\xF5\u0151\u043E\u1E55\u043F\u0155\u0159\u0440\xDF\u015B\u0161\u015F\u0219\u0441\u0165\u021B\u0442\xFB\xFC\xF9\xFA\u016B\u01D8\u016F\u0171\u0173\u0443\u0432\u1E83\u1E8D\xFF\xFD\u044B\u017E\u017A\u017C\u0437\xB7",i=`aaaaaaaaaaabcccdddeeeeeeeeeeefggghiiiiiiiiijkllmmnnnnnoooooooooopprrrsssssstttuuuuuuuuuuvwxyyyzzzz${r}`,n=new RegExp(e.split("").join("|"),"g"),a={\u0436:"zh",\u0445:"kh",\u0446:"ts",\u0447:"ch",\u0448:"sh",\u0449:"shch",\u044E:"iu",\u044F:"ia"},s;return t===""?s="":(s=t.toString().toLowerCase().replace(n,l=>i.charAt(e.indexOf(l))).replace(/[а-я]/g,l=>a[l]||"").replace(/(\d),(?=\d)/g,"$1").replace(/[^a-z0-9]+/g,r).replace(new RegExp(`(${r})\\1+`,"g"),"$1").replace(new RegExp(`^${r}+`),"").replace(new RegExp(`${r}+$`),""),s===""&&(s="unknown")),s};var Li=async(t,r,e,i,n,...a)=>{let s=i[t];s||(s=i[t]={});let l=s[n];if(l)return l;let c=e(i,n,...a);return s[n]=c,c.then(()=>setTimeout(()=>{s[n]=void 0},r),()=>{s[n]=void 0}),c};var uo=()=>!1,Ii=t=>uo()?new URL(t,"").toString():t;var le=window.externalAppV2||window.externalApp||window.webkit?.messageHandlers?.getExternalAuth||location.search.includes("external_auth=1"),Oi=window.externalApp||window.externalAppV2;var ho=1e4,Pi=(t,r="")=>{let e=document.createElement("a");e.target="_blank",e.href=Ii(t),e.download=r,e.style.display="none",document.body.appendChild(e),e.dispatchEvent(new MouseEvent("click")),document.body.removeChild(e),t.startsWith("blob:")&&(Oi?setTimeout(()=>URL.revokeObjectURL(t),ho):URL.revokeObjectURL(t))};var Fi=(t,r)=>t.callWS({type:"auth/sign_path",path:r});var P="web_rtc",ae="mjpeg",$i=({supportedTypes:t,hlsStreams:r,webRtcStreams:e})=>{if(!t)return[];if(t.length===0)return[{type:ae,visible:!0}];if(t.length===1)return t[0]==="hls"&&r?.hasVideo===!1||t[0]===P&&e?.hasVideo===!1?[{type:ae,visible:!0}]:[{type:t[0],visible:!0}];let i=r?.hasVideo===!1;return e?.hasVideo?[{type:P,visible:!0}]:e?.hasVideo===!1?i?[{type:ae,visible:!0}]:[{type:"hls",visible:!0}]:i?[{type:P,visible:!0}]:[{type:"hls",visible:!0},{type:P,visible:!1}]},Hi=(t,r,e,i)=>{let n=t.find(c=>c.visible);if(!n)return{connecting:!0,hasAudio:!1};let a=t.find(c=>!c.visible),s=n.type==="hls"?e:n.type===P?i:void 0,l=!r.has(n.type);return{type:n.type,connecting:l,upgrading:a&&!l?a.type:void 0,hasAudio:!l&&(s?.hasAudio??!1)}};var go=(t,r,e)=>`${t}&width=${r}&height=${e}`,zi=t=>t.attributes.access_token?`/api/camera_proxy_stream/${t.entity_id}?token=${t.attributes.access_token}`:void 0,Ni=async(t,r,e,i)=>{let n=await Li("_cameraTmbUrl",9e3,yo,t,r);return go(n,e,i)},yo=async(t,r)=>{let e=await Fi(t,`/api/camera_proxy/${r}`);return t.hassUrl(e.path)},Vi=async(t,r)=>{let e=await t.callApiRaw("GET",`camera_proxy/${r}`);if(!e)throw new Error("No response from API");let n=e.headers.get("content-type")==="image/png"?"png":"jpg",a=new Date().toLocaleString(),s=`snapshot_${Ri(r)}_${a}.${n}`,l=await e.blob(),c=window.URL.createObjectURL(l);Pi(c,s)},Ui=async(t,r,e)=>{let i={type:"camera/stream",entity_id:r};e&&(i.format=e);let n=await t.callWS(i);return n.url=t.hassUrl(n.url),n},Wi=(t,r,e,i)=>t.connection.subscribeMessage(i,{type:"camera/webrtc/offer",entity_id:r,offer:e}),Ht=(t,r,e,i)=>t.callWS({type:"camera/webrtc/candidate",entity_id:r,session_id:e,candidate:i});var Bi=async(t,r)=>t.callWS({type:"camera/capabilities",entity_id:r}),ji=async(t,r)=>t.callWS({type:"camera/webrtc/get_client_config",entity_id:r});import{createContext as f}from"@lit/context";var Nc=f("hassRegistries"),_o=f("states"),Vc=f("services"),xe=f("hassInternationalization"),ce=f("hassApi"),Se=f("hassConnection"),Uc=f("hassUi"),X=f("hassConfig"),qi=f("hassFormatters"),bo=f("entities"),Wc=f("devices"),Bc=f("areas"),jc=f("floors"),qc=f("narrowViewport"),Gc=f("reducedMotion"),Yc=f("brandsAccessToken"),Kc=f("labels"),Zc=f("extendedEntities"),Jc=f("configEntries"),Xc=f("manifests"),Qc=f("triggerDescriptions"),ed=f("conditionDescriptions"),td=f("connection"),id=f("localize"),rd=f("locale"),nd=f("config"),od=f("themes"),ad=f("selectedTheme"),sd=f("user"),ld=f("userData"),cd=f("panels"),dd=f("auth"),md=f("related");var Gi=t=>(r,e)=>t.includes(r,e);var Q="unavailable",zt="unknown";var vo="off",Eo=[Q,zt,vo],fd=Gi(Eo);import{mdiVideoOffOutline as To}from"@mdi/js";import{css as Co,html as Mo,LitElement as Do}from"lit";import{customElement as ko}from"lit/decorators.js";import{css as wo,LitElement as xo,nothing as Yi,svg as Nt}from"lit";import{customElement as So,property as Vt}from"lit/decorators.js";var de=class extends xo{render(){return Nt`
    <svg
      viewBox=${this.viewBox||"0 0 24 24"}
      preserveAspectRatio="xMidYMid meet"
      focusable="false"
      role="img"
      aria-hidden="true"
    >
      <g>
        ${this.path?Nt`<path class="primary-path" d=${this.path}></path>`:Yi}
        ${this.secondaryPath?Nt`<path class="secondary-path" d=${this.secondaryPath}></path>`:Yi}
      </g>
    </svg>`}};de.styles=wo`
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
  `,o([Vt()],de.prototype,"path",2),o([Vt({attribute:!1})],de.prototype,"secondaryPath",2),o([Vt({attribute:!1})],de.prototype,"viewBox",2),de=o([So("ha-svg-icon")],de);var Ye=class extends Do{render(){return Mo`<ha-svg-icon .path=${To}></ha-svg-icon>`}};Ye.styles=Co`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      --mdc-icon-size: 40px;
    }
  `,Ye=o([ko("ha-camera-placeholder")],Ye);import{ResizeController as Zo}from"@lit-labs/observers/resize-controller.js";import{css as Jo,html as Gt,LitElement as Xo}from"lit";import{customElement as Qo,property as te,query as ea,state as Te}from"lit/decorators.js";import{styleMap as ta}from"lit/directives/style-map.js";var Ke=(t,r)=>t&&t.components.includes(r);function Ki(t){return(r,e)=>{if(typeof e=="object")throw new Error("This decorator does not support this compilation type.");let i=String(e),n=r;if(n._transformers){if(!n.hasOwnProperty("_transformers")){let l=n._transformers;n._transformers=new Map,l.forEach((c,d)=>n._transformers.set(d,c))}}else{n._transformers=new Map,n._watching=new Map;let l=n.willUpdate;n.willUpdate=function(c){l.call(this,c);let d=new Set;c.forEach((p,h)=>{let _=this._watching.get(h);_!==void 0&&_.forEach(k=>d.add(k))}),d.forEach(p=>{this[p]=this[`__original_${String(p)}`]})}}n._transformers.set(e,t.transformer),t.watch&&t.watch.forEach(l=>{let c=n._watching.get(l);c||(c=new Set,n._watching.set(l,c)),c.add(e)});let a=Object.getOwnPropertyDescriptor(r,e),s;if(a===void 0)s={get(){return this[`__transform_${i}`]},set(l){let c=this[`__transform_${i}`],d=this._transformers.get(i);d?this[`__transform_${i}`]=d.call(this,l):this[`__transform_${i}`]=l,this[`__original_${i}`]=l,this.requestUpdate(i,c)},configurable:!0,enumerable:!0};else{let l=a.set;s={...a,set(c){let d=this[`__transform_${i}`],p=this._transformers.get(i);p?this[`__transform_${i}`]=p.call(this,c):this[`__transform_${i}`]=c,this[`__original_${i}`]=c,this.requestUpdate(i,d),l?.call(this,c)}}}Object.defineProperty(r,e,s)}}var Ro=t=>E({context:t,subscribe:!0}),Lo=(t,r,e)=>{let i=Ki({transformer:function(a){return e.call(this,a)},watch:r?[r]:[]}),n=Ro(t);return(a,s)=>{i(a,s),n(a,s)}};var F=()=>Lo(xe,void 0,({localize:t})=>t);var nt=0,Ut=0,Zi=new WeakMap,Ji=()=>{Ut++,nt=Date.now()},Xi=()=>{nt=0},Wt=()=>Date.now()-nt<1e3,ot=t=>!Wt()||Zi.get(t)===Ut?!1:(Zi.set(t,Ut),nt=Date.now(),!0);var Io=t=>{requestAnimationFrame(()=>setTimeout(t,0))},Ze=()=>new Promise(t=>{Io(t)});import{mdiAlertCircleOutline as No,mdiAlertOutline as Vo,mdiCheckboxMarkedCircleOutline as Uo,mdiClose as Wo,mdiInformationOutline as Bo}from"@mdi/js";import{css as jo,html as jt,LitElement as qo,nothing as ir}from"lit";import{customElement as Go,property as at,state as Yo}from"lit/decorators.js";import{classMap as rr}from"lit/directives/class-map.js";var Qi="\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC",er="A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\u02B8\u0300-\u0590\u0800-\u1FFF\u200E\u2C00-\uFB1C\uFE00-\uFE6F\uFEFD-\uFFFF",Oo=new RegExp(`^[^${er}]*[${Qi}]`),Po=new RegExp(`^[^${Qi}]*[${er}]`);function tr(t){let r=String(t||"");return Oo.test(r)?"rtl":Po.test(r)?"ltr":"neutral"}import{css as Fo,html as Bt,LitElement as $o}from"lit";import{customElement as Ho,property as K}from"lit/decorators.js";import{ifDefined as zo}from"lit/directives/if-defined.js";var L=class extends $o{constructor(){super(...arguments);this.disabled=!1;this.hideTitle=!1;this.selected=!1}render(){return Bt`
      <ha-button
        appearance="plain"
        variant="neutral"
        .accessibleLabel=${this.label??""}
        .title=${this.hideTitle?"":this.label??""}
        aria-haspopup=${zo(this.ariaHasPopup)}
        .ariaPressed=${this.ariaPressed??null}
        .disabled=${this.disabled}
        .iconTag=${this.path?"ha-svg-icon":"span"}
        .href=${this.href}
        .target=${this.target}
        .rel=${this.rel}
        .download=${this.download}
      >
        ${this.path?Bt`<ha-svg-icon
                aria-hidden="true"
                .path=${this.path}
              ></ha-svg-icon>`:Bt`<span><slot></slot></span>`}
      </ha-button>
    `}};L.shadowRootOptions={mode:"open",delegatesFocus:!0},L.styles=Fo`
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
  `,o([K({type:Boolean,reflect:!0})],L.prototype,"disabled",2),o([K({type:String})],L.prototype,"path",2),o([K({type:String})],L.prototype,"label",2),o([K({type:String,attribute:"aria-haspopup"})],L.prototype,"ariaHasPopup",2),o([K({attribute:!1})],L.prototype,"ariaPressed",2),o([K({attribute:"hide-title",type:Boolean})],L.prototype,"hideTitle",2),o([K({type:Boolean,reflect:!0})],L.prototype,"selected",2),o([K()],L.prototype,"href",2),o([K()],L.prototype,"target",2),o([K()],L.prototype,"rel",2),o([K()],L.prototype,"download",2),L=o([Ho("ha-icon-button")],L);var Ko={info:Bo,warning:Vo,error:No,success:Uo},ee=class extends qo{constructor(){super(...arguments);this.title="";this.alertType="info";this.dismissable=!1;this.narrow=!1}render(){return jt`
      <div
        class="issue-type ${rr({[this.alertType]:!0,ltr:tr(this.title)!=="rtl"})}"
        role="alert"
      >
        <div class="icon ${this.title?"":"no-title"}">
          <slot name="icon">
            <ha-svg-icon .path=${Ko[this.alertType]}></ha-svg-icon>
          </slot>
        </div>
        <div class=${rr({content:!0,narrow:this.narrow})}>
          <div class="main-content">
            ${this.title?jt`<div class="title">${this.title}</div>`:ir}
            <slot></slot>
          </div>
          <div class="action">
            <slot name="action">
              ${this.dismissable?jt`<ha-icon-button
                      @click=${this._dismissClicked}
                      .label=${this._localize?.("ui.common.dismiss_alert")}
                      .path=${Wo}
                    ></ha-icon-button>`:ir}
            </slot>
          </div>
        </div>
      </div>
    `}_dismissClicked(){m(this,"alert-dismissed-clicked")}};ee.styles=jo`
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
  `,o([at()],ee.prototype,"title",2),o([at({attribute:"alert-type"})],ee.prototype,"alertType",2),o([at({type:Boolean})],ee.prototype,"dismissable",2),o([Yo(),F()],ee.prototype,"_localize",2),o([at({type:Boolean})],ee.prototype,"narrow",2),ee=o([Go("ha-alert")],ee);var ia=6e4,b=class extends Xo{constructor(){super(...arguments);this.controls=!1;this.muted=!1;this.autoPlay=!1;this.playsInline=!1;this.allowExoPlayer=!1;this._errorIsFatal=!1;this._exoPlayer=!1;this._exoPlayerResize=new Zo(this,{target:null,skipInitial:!0,callback:()=>this._resizeExoPlayer()});this._cleanUpCount=0;this._handleVisibilityChange=()=>{if(!document.pictureInPictureElement)if(document.hidden){if(le&&!ot(this)){this._cleanUp();return}this._hiddenCleanupTimeout=window.setTimeout(()=>{this._hiddenCleanupTimeout=void 0,this._cleanUp()},le?1e3:ia)}else this._hiddenCleanupTimeout?(clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0):this._restartHls()};this._resizeExoPlayer=()=>{if(!this._videoEl)return;let e=this._videoEl.getBoundingClientRect();this._config.auth.external.fireMessage({type:"exoplayer/resize",payload:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}})}}get videoElement(){return this._exoPlayer?void 0:this._videoEl??void 0}connectedCallback(){super.connectedCallback(),b.streamCount+=1,this.hasUpdated&&this._restartHls(),document.addEventListener("visibilitychange",this._handleVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._handleVisibilityChange),clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0,b.streamCount-=1,this._cleanUp()}render(){return Gt`
      ${this._error?Gt`<ha-alert
              alert-type="error"
              class=${this._errorIsFatal?"fatal":"retry"}
            >
              ${this._error}
            </ha-alert>`:""}
      ${this._errorIsFatal?"":Gt`<video
              .poster=${this.posterUrl}
              ?autoplay=${this.autoPlay}
              .muted=${this.muted}
              ?playsinline=${this.playsInline}
              ?controls=${this.controls}
              @loadeddata=${this._loadedData}
              style=${ta({height:this.aspectRatio==null?"100%":"auto",aspectRatio:this.aspectRatio,objectFit:this.fitMode})}
            ></video>`}
    `}updated(e){super.updated(e);let i=e.has("entityid"),n=e.has("url");i?this._getStreamUrlFromEntityId():n&&this.url&&(this._cleanUp(),this._resetError(),this._url=this.url,this._startHls())}_restartHls(){if(this.entityid){this._getStreamUrlFromEntityId();return}this._cleanUp(),this._resetError(),this._startHls()}async _getStreamUrlFromEntityId(){if(this._cleanUp(),this._resetError(),this._url=void 0,!Ke(this._config.config,"stream")){this._setFatalError("Streaming component is not loaded.");return}let e=this.entityid;if(!e)return;let i=this._cleanUpCount;try{let{url:n}=await Ui({callWS:this._api.callWS,hassUrl:this._connection.hassUrl},e);if(i!==this._cleanUpCount)return;this._url=this._connection.hassUrl(n),this._cleanUp(),this._resetError(),this._startHls()}catch(n){if(console.error(n),i!==this._cleanUpCount||e!==this.entityid)return;m(this,"streams",{hasAudio:!1,hasVideo:!1})}}async _startHls(){let e=this._url;if(!e)return;let i=this._cleanUpCount,n=fetch(e),a=(await Promise.resolve().then(()=>Mi(qt(),1))).default;if(i!==this._cleanUpCount||!this.isConnected)return;let s=a.isSupported();if(s||(s=this._videoEl.canPlayType("application/vnd.apple.mpegurl")!==""),!s){this._setFatalError(this._localize("ui.components.media-browser.video_not_supported"));return}let l=this.allowExoPlayer&&this._config.auth.external?.config.hasExoPlayer,c=await(await n).text();if(i!==this._cleanUpCount||!this.isConnected)return;let d=/#EXT-X-STREAM-INF:.*?(?:CODECS=".*?([^.]*)?\..*?,([^.]*)?\..*?".*?)?(?:\n|\r\n)(.+)/g,p=d.exec(c),h=d.exec(c),u;p!==null&&h===null?u=new URL(p[3],e).href:u=e;let _=p?`${p[1]},${p[2]}`:void 0;this._reportStreams(_),l&&(_?.includes("hevc")||_?.includes("hev1"))?this._renderHLSExoPlayer(u):a.isSupported()?this._renderHLSPolyfill(this._videoEl,a,u):this._renderHLSNative(this._videoEl,u)}async _renderHLSExoPlayer(e){this._exoPlayer=!0,m(this,"exoplayer-changed",{active:!0}),window.addEventListener("resize",this._resizeExoPlayer),this._exoPlayerResize.observe(this._videoEl),this.updateComplete.then(()=>Ze()).then(this._resizeExoPlayer),this._videoEl.style.visibility="hidden",await this._config.auth.external.fireMessage({type:"exoplayer/play_hls",payload:{url:e,muted:this.muted}})}_isLLHLSSupported(){if(b.streamCount<=2)return!0;if(!("performance"in window)||performance.getEntriesByType("resource").length===0)return!1;let e=performance.getEntriesByType("resource")[0];return"nextHopProtocol"in e&&e.nextHopProtocol==="h2"}async _renderHLSPolyfill(e,i,n){let a=new i({backBufferLength:60,fragLoadingTimeOut:3e4,manifestLoadingTimeOut:3e4,levelLoadingTimeOut:3e4,maxLiveSyncPlaybackRate:2,lowLatencyMode:this._isLLHLSSupported()});this._hlsPolyfillInstance=a,a.loadSource(n),a.attachMedia(e),a.on(i.Events.FRAG_LOADED,(s,l)=>{this._resetError()}),a.on(i.Events.ERROR,(s,l)=>{if(l.fatal)if(l.type===i.ErrorTypes.NETWORK_ERROR){switch(l.details){case i.ErrorDetails.MANIFEST_LOAD_ERROR:{let c="Error starting stream, see logs for details";l.response!==void 0&&l.response.code!==void 0&&(l.response.code>=500?c+=" (Server failure)":l.response.code>=400?c+=" (Stream never started)":c+=` (${l.response.code})`),this._setRetryableError(c);break}case i.ErrorDetails.MANIFEST_LOAD_TIMEOUT:this._setRetryableError("Timeout while starting stream");break;default:this._setRetryableError("Stream network error");break}a.startLoad()}else l.type===i.ErrorTypes.MEDIA_ERROR?(this._setRetryableError("Error with media stream contents"),a.recoverMediaError()):this._setFatalError("Error playing stream")})}async _renderHLSNative(e,i){e.src=i,e.addEventListener("loadedmetadata",()=>{e.play()},{once:!0})}_cleanUp(){this._cleanUpCount++,this._hlsPolyfillInstance&&(this._hlsPolyfillInstance.destroy(),this._hlsPolyfillInstance=void 0),this._exoPlayer&&(window.removeEventListener("resize",this._resizeExoPlayer),this._exoPlayerResize.unobserve(this._videoEl),this._config.auth.external.fireMessage({type:"exoplayer/stop"}),this._exoPlayer=!1,m(this,"exoplayer-changed",{active:!1})),this._videoEl&&(this._videoEl.removeAttribute("src"),this._videoEl.load())}_resetError(){this._error=void 0,this._errorIsFatal=!1}_setFatalError(e){this._error=e,this._errorIsFatal=!0,m(this,"streams",{hasAudio:!1,hasVideo:!1})}_setRetryableError(e){this._error=e,this._errorIsFatal=!1,m(this,"streams",{hasAudio:!1,hasVideo:!1})}_reportStreams(e){let i=e?.split(",");m(this,"streams",{hasAudio:i?.includes("mp4a")??!1,hasVideo:i?.includes("mp4a")?i?.length>1:!!i?.length})}_loadedData(){m(this,"load")}};b.streamCount=0,b.styles=Jo`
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
  `,o([Te(),F()],b.prototype,"_localize",2),o([Te(),E({context:X,subscribe:!0})],b.prototype,"_config",2),o([Te(),E({context:ce,subscribe:!0})],b.prototype,"_api",2),o([Te(),E({context:Se,subscribe:!0})],b.prototype,"_connection",2),o([te()],b.prototype,"entityid",2),o([te()],b.prototype,"url",2),o([te({attribute:"poster-url"})],b.prototype,"posterUrl",2),o([te({attribute:!1})],b.prototype,"aspectRatio",2),o([te({attribute:!1})],b.prototype,"fitMode",2),o([te({type:Boolean,attribute:"controls"})],b.prototype,"controls",2),o([te({type:Boolean,attribute:"muted"})],b.prototype,"muted",2),o([te({type:Boolean,attribute:"autoplay"})],b.prototype,"autoPlay",2),o([te({type:Boolean,attribute:"playsinline"})],b.prototype,"playsInline",2),o([te({type:Boolean,attribute:"allow-exoplayer"})],b.prototype,"allowExoPlayer",2),o([ea("video")],b.prototype,"_videoEl",2),o([Te()],b.prototype,"_error",2),o([Te()],b.prototype,"_errorIsFatal",2),b=o([Qo("ha-hls-player")],b);import{css as ra,html as nr,LitElement as na,nothing as or}from"lit";import{customElement as oa,property as st,query as ar,state as sr}from"lit/decorators.js";import{live as aa}from"lit/directives/live.js";import{styleMap as sa}from"lit/directives/style-map.js";var la=250,ca=15,B=class extends na{constructor(){super(...arguments);this._loaded=!1;this._canCopy=!1;this._copyingFrame=!1;this._stopVideo=()=>{clearInterval(this._drawInterval),this._drawInterval=void 0,this._stream?.getTracks().forEach(e=>e.stop()),this._stream=void 0,this._videoEl&&(this._videoEl.srcObject=null)}}get videoElement(){return this._canCopy?this._videoEl:void 0}get pictureSize(){let e=this._imageEl;return e?.naturalWidth?{width:e.naturalWidth,height:e.naturalHeight}:void 0}async requestPictureInPicture(){let e=this._videoEl;if(!(!this._canCopy||!e))try{this._stream||(this._copyFrame(),this._stream=this._canvas.captureStream(),e.srcObject=this._stream,this._drawInterval=window.setInterval(()=>this._copyFrame(),1e3/ca)),await e.play(),await e.requestPictureInPicture()}catch(i){throw this._stopVideo(),i}}restart(){this.hasUpdated&&(this._imageEl?.removeAttribute("src"),this._loaded=!1,this._canCopy=!1,this.requestUpdate(),this._startLoadCheck())}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this._loaded&&this._startLoadCheck()}disconnectedCallback(){super.disconnectedCallback(),this._stopLoadCheck(),this._stopVideo()}firstUpdated(){this._startLoadCheck()}render(){if(!this.src)return or;let e=sa({aspectRatio:this.aspectRatio,objectFit:this.fitMode});return nr`
      ${this._loaded?or:nr`<div class="placeholder"></div>`}
      <img
        id="stream"
        class=${this._loaded?"":"loading"}
        .src=${aa(this.src)}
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
    `}_startLoadCheck(){this._stopLoadCheck(),this._loadCheckInterval=window.setInterval(()=>this._checkLoaded(),la)}_stopLoadCheck(){clearInterval(this._loadCheckInterval),this._loadCheckInterval=void 0}_checkLoaded(){this._imageEl?.naturalWidth&&(this._canCopy=this._testCopy(),this._setLoaded())}_setLoaded(){this._stopLoadCheck(),this._loaded||(this._loaded=!0,m(this,"load"))}_testCopy(){let e=this._imageEl;try{return this._drawFrame(e,e.naturalWidth,e.naturalHeight),this._canvas.getContext("2d")?.getImageData(0,0,1,1),!0}catch{return!1}}async _copyFrame(){let e=this._imageEl;if(!(this._copyingFrame||!e?.naturalWidth)){this._copyingFrame=!0;try{let i=await createImageBitmap(e);this._drawFrame(i,i.width,i.height),i.close()}catch{}finally{this._copyingFrame=!1}}}_drawFrame(e,i,n){this._canvas||(this._canvas=document.createElement("canvas"));let a=this._canvas;(a.width!==i||a.height!==n)&&(a.width=i,a.height=n),a.getContext("2d")?.drawImage(e,0,0)}};B.styles=ra`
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
  `,o([st()],B.prototype,"src",2),o([st()],B.prototype,"alt",2),o([st({attribute:!1})],B.prototype,"aspectRatio",2),o([st({attribute:!1})],B.prototype,"fitMode",2),o([sr()],B.prototype,"_loaded",2),o([sr()],B.prototype,"_canCopy",2),o([ar("#stream")],B.prototype,"_imageEl",2),o([ar("video")],B.prototype,"_videoEl",2),B=o([oa("ha-mjpeg-player")],B);import{css as ga,html as Kt,LitElement as ya,nothing as _a}from"lit";import{customElement as ba,property as pe,query as va,state as Xe}from"lit/decorators.js";import{ifDefined as Ea}from"lit/directives/if-defined.js";import{styleMap as wa}from"lit/directives/style-map.js";import{css as da,html as ma,LitElement as pa,nothing as ua}from"lit";import{property as lr}from"lit/decorators.js";var fe=class extends pa{defaultLabel(){return"Loading"}static get observedAttributes(){return[...super.observedAttributes,"aria-hidden"]}attributeChangedCallback(r,e,i){super.attributeChangedCallback(r,e,i),r==="aria-hidden"&&this.requestUpdate()}render(){return ma`
      <svg
        part="spinner base"
        role="progressbar"
        aria-label=${this.accessibleLabel||this.defaultLabel()}
        aria-hidden=${this.getAttribute("aria-hidden")??ua}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}static{this.styles=da`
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
  `}};o([lr({reflect:!0})],fe.prototype,"size",2),o([lr({attribute:"accessible-label"})],fe.prototype,"accessibleLabel",2);import{customElement as ha,state as fa}from"lit/decorators.js";var Je=class extends fe{defaultLabel(){return this._localize?.("ui.common.loading")||super.defaultLabel()}};o([fa(),F()],Je.prototype,"_localize",2),Je=o([ha("ha-spinner")],Je);var me=(t,r)=>m(t,"hass-notification",r);var xa=6e4,Sa=2e4,Ta=3e4,Ca=1,Ma=1e3,M=class extends ya{constructor(){super(...arguments);this.controls=!1;this.muted=!1;this.autoPlay=!1;this.playsInline=!1;this._timerRunning=!1;this._microphoneConnecting=!1;this._microphoneDenied=!1;this._microphoneRequest=0;this._candidatesList=[];this._cleanUpCount=0;this._retries=0;this._hasPlayed=!1;this._handleVisibilityChange=()=>{if(!document.pictureInPictureElement)if(document.hidden){if(le&&!ot(this)){this._cleanUp();return}this._hiddenCleanupTimeout=window.setTimeout(()=>{this._hiddenCleanupTimeout=void 0,this._cleanUp()},le?1e3:xa)}else this._hiddenCleanupTimeout?(clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0):this._restartWebRtc()};this._startNegotiation=async()=>{let e=this._peerConnection;if(!e)return;let i={offerToReceiveAudio:!0,offerToReceiveVideo:!0};this._logEvent("start createOffer",i);let n=await e.createOffer(i);if(this._peerConnection!==e||(this._logEvent("end createOffer",n),this._logEvent("start setLocalDescription"),await e.setLocalDescription(n),this._peerConnection!==e||!this.entityid))return;this._logEvent("end setLocalDescription");let a="";for(;this._candidatesList.length;){let l=this._candidatesList.pop();l&&(a+=`a=${l.candidate}\r
`)}let s=n.sdp+a;this._logEvent("start webRtcOffer",s),this._startConnectTimeout(Sa),this._unsub=Wi(this._connection,this.entityid,s,l=>this._handleOfferEvent(e,l)),this._unsub.catch(l=>{this._peerConnection===e&&(this._unsub=void 0,this._failStart({type:"start_failed",message:l.message}))})};this._iceConnectionStateChanged=()=>{this._logEvent("ice connection state change",this._peerConnection?.iceConnectionState);let e=this._peerConnection?.iceConnectionState;e==="connected"||e==="completed"?(clearTimeout(this._connectTimeout),this._connectTimeout=void 0):e==="failed"&&this._retryOrFail({type:"no_connection"})};this._handleIceCandidate=e=>{!this.entityid||!e.candidate?.candidate||(this._logEvent("local ice candidate",e.candidate?.candidate,e.candidate?.sdpMLineIndex),this._sessionId?Ht(this._api,this.entityid,this._sessionId,e.candidate.toJSON()):this._candidatesList.push(e.candidate))};this._addTrack=async e=>{this._remoteStream&&(this._remoteStream.addTrack(e.track),this.hasUpdated||await this.updateComplete,this._videoEl.srcObject=this._remoteStream)}}get microphoneState(){return this._microphoneDenied?"denied":this._microphoneConnecting||this._retryMicrophoneTrack?"connecting":this._localReturnAudioTrack?"on":"off"}get videoElement(){return this._videoEl??void 0}get microphoneTrack(){return this._localReturnAudioTrack}async toggleMicrophone(){if(this._localReturnAudioTrack||this._microphoneConnecting||this._retryMicrophoneTrack){this._microphoneRequest++,this._localReturnAudioTrack?.stop(),this._localReturnAudioTrack=void 0,this._retryMicrophoneTrack?.stop(),this._retryMicrophoneTrack=void 0,this._microphoneConnecting=!1,this._fireMicrophoneChanged(),await this._microphoneSender?.replaceTrack(null).catch(()=>{});return}if(this._microphoneDenied)return;let e=++this._microphoneRequest;this._microphoneConnecting=!0,this._fireMicrophoneChanged();let i=await this._getMicrophoneTrack();if(e!==this._microphoneRequest||!this.isConnected){i?.stop();return}if(!i){this._logEvent("unable to add audio send track"),this._microphoneConnecting=!1,this._fireMicrophoneChanged();return}if(this._logEvent("found microphone to use for audio return track"),this._microphoneSender){let n=this._microphoneSender;try{await n.replaceTrack(i)}catch{i.stop(),e===this._microphoneRequest&&(this._microphoneConnecting=!1,this._fireMicrophoneChanged());return}if(e!==this._microphoneRequest){i.stop();return}this._localReturnAudioTrack=i,this._microphoneConnecting=!1,this._fireMicrophoneChanged();return}this._captureReconnectFrame(),await this._startWebRtc(i)}_captureReconnectFrame(){let e=this._videoEl;if(!e?.videoWidth||!e.videoHeight)return;let i=document.createElement("canvas");i.width=e.videoWidth,i.height=e.videoHeight,i.getContext("2d")?.drawImage(e,0,0),this._reconnectPoster=i.toDataURL("image/jpeg")}_fireMicrophoneChanged(){m(this,"microphone-changed",{state:this.microphoneState})}render(){return this._error?Kt`<ha-alert alert-type="error">
        ${this._localize(`ui.components.web-rtc-player.${this._error.type}`,{message:this._error.message??""})}
      </ha-alert>`:Kt`
      <video
        id="remote-stream"
        ?autoplay=${this.autoPlay}
        .muted=${this.muted}
        ?playsinline=${this.playsInline}
        ?controls=${this.controls}
        poster=${Ea(this._reconnectPoster??this.posterUrl)}
        @loadeddata=${this._loadedData}
        @resize=${this._videoResized}
        style=${wa({height:this.aspectRatio==null?"100%":"auto",aspectRatio:this.aspectRatio,objectFit:this.fitMode})}
      ></video>
      ${this._reconnectPoster?Kt`<div class="reconnecting">
              <ha-spinner size="medium"></ha-spinner>
            </div>`:_a}
    `}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.entityid&&this._restartWebRtc(),document.addEventListener("visibilitychange",this._handleVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._handleVisibilityChange),clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0,this._cleanUp()}willUpdate(e){super.willUpdate(e),e.has("entityid")&&this._restartWebRtc()}_restartWebRtc(){this._retries=0,this._hasPlayed=!1,this._startWebRtc()}async _startWebRtc(e){if(this._cleanUp(),e&&(this._localReturnAudioTrack=e,this._microphoneConnecting=!0,this._fireMicrophoneChanged()),typeof RTCPeerConnection>"u"){this._error={type:"not_supported"},m(this,"streams",{hasAudio:!1,hasVideo:!1});return}if(!this._api||!this._connection||!this.entityid||!this.isConnected)return;this._error=void 0,this._startTimer();let i=this._cleanUpCount;this._logEvent("start clientConfig");let n;try{n=await ji(this._api,this.entityid)}catch(a){i===this._cleanUpCount&&this._failStart({type:"start_failed",message:a.message});return}i===this._cleanUpCount&&(this._clientConfig=n,this._logEvent("end clientConfig",this._clientConfig),this._peerConnection=new RTCPeerConnection(this._clientConfig.configuration),this._clientConfig.dataChannel&&this._peerConnection.createDataChannel(this._clientConfig.dataChannel),this._peerConnection.onnegotiationneeded=this._startNegotiation,this._peerConnection.onicecandidate=this._handleIceCandidate,this._peerConnection.oniceconnectionstatechange=this._iceConnectionStateChanged,this._peerConnection.onsignalingstatechange=a=>{a.target.signalingState==="stable"?this._logEvent("ICE negotiation complete"):this._logEvent("Signaling state changed",a.target.signalingState)},this._remoteStream=new MediaStream,this._peerConnection.ontrack=this._addTrack,this._localReturnAudioTrack?this._microphoneSender=this._peerConnection.addTransceiver(this._localReturnAudioTrack,{direction:"sendrecv"}).sender:this._peerConnection.addTransceiver("audio",{direction:"recvonly"}),this._peerConnection.addTransceiver("video",{direction:"recvonly"}))}_startConnectTimeout(e){clearTimeout(this._connectTimeout),this._connectTimeout=window.setTimeout(()=>{this._connectTimeout=void 0,this._logEvent("connect timeout"),this._retryOrFail({type:"no_connection"})},e)}_retryOrFail(e){if(this._retries>=Ca||e.type==="no_connection"&&!this._hasPlayed||this._localReturnAudioTrack&&this._microphoneConnecting&&this._retries===0){this._failStart(e);return}this._retries++,this._logEvent("retry",this._retries,e),this._captureReconnectFrame();let i=this._localReturnAudioTrack;this._localReturnAudioTrack=void 0,this._cleanUp(),i&&(this._retryMicrophoneTrack=i,this._fireMicrophoneChanged()),this._retryTimeout=window.setTimeout(()=>{this._retryTimeout=void 0;let n=this._retryMicrophoneTrack;this._retryMicrophoneTrack=void 0,this._startWebRtc(n)},Ma)}async _handleOfferEvent(e,i){if(!(this._peerConnection!==e||!this.entityid)){if(i.type==="session"&&(this._sessionId=i.session_id,this._candidatesList.forEach(n=>Ht(this._api,this.entityid,i.session_id,n.toJSON())),this._candidatesList=[]),i.type==="answer"){let n=e.iceConnectionState;n!=="connected"&&n!=="completed"&&this._startConnectTimeout(Ta),this._logEvent("answer",i.answer),this._handleAnswer(e,i)}if(i.type==="candidate"){this._logEvent("remote ice candidate",i.candidate);try{let n=i.candidate.sdpMid||i.candidate.sdpMLineIndex!=null?new RTCIceCandidate(i.candidate):new RTCIceCandidate({candidate:i.candidate.candidate,sdpMid:"0"});await e.addIceCandidate(n)}catch(n){console.error(n)}}i.type==="error"&&this._retryOrFail({type:"start_failed",message:i.message})}}async _handleAnswer(e,i){if(["stable","closed"].includes(e.signalingState))return;let n=new RTCSessionDescription({type:"answer",sdp:i.answer});try{this._logEvent("start setRemoteDescription",n),await e.setRemoteDescription(n)}catch(a){if(this._peerConnection!==e)return;this._failStart({type:"connect_failed",message:a.message})}this._logEvent("end setRemoteDescription")}async _getMicrophoneTrack(){try{return(await navigator.mediaDevices.getUserMedia({audio:!0})).getAudioTracks()[0]}catch(e){if(e instanceof DOMException&&e.name==="NotAllowedError"){this._microphoneDenied=!0;return}me(this,{message:this._localize("ui.components.web-rtc-player.microphone_failed",{message:e instanceof Error?e.message:String(e)})});return}}_failStart(e){if(this._localReturnAudioTrack&&this._microphoneConnecting&&this._retries===0){me(this,{message:this._localize("ui.components.web-rtc-player.microphone_connect_failed",{message:e.message??""})}),this._startWebRtc();return}this._error=e,this._reconnectPoster=void 0,this._cleanUp(),m(this,"streams",{hasAudio:!1,hasVideo:!1})}_cleanUp(){this._cleanUpCount++,this._microphoneRequest++,clearTimeout(this._connectTimeout),this._connectTimeout=void 0,clearTimeout(this._retryTimeout),this._retryTimeout=void 0,this._remoteStream&&(this._remoteStream.getTracks().forEach(i=>{i.stop()}),this._remoteStream=void 0),(this._localReturnAudioTrack||this._microphoneConnecting||this._retryMicrophoneTrack)&&(this._localReturnAudioTrack?.stop(),this._localReturnAudioTrack=void 0,this._retryMicrophoneTrack?.stop(),this._retryMicrophoneTrack=void 0,this._microphoneConnecting=!1,this._fireMicrophoneChanged());let e=this._videoEl;e&&(e.srcObject=null,e.removeAttribute("src"),e.load()),this._peerConnection&&(this._peerConnection.close(),this._peerConnection.onnegotiationneeded=null,this._peerConnection.onicecandidate=null,this._peerConnection.oniceconnectionstatechange=null,this._peerConnection.onicegatheringstatechange=null,this._peerConnection.ontrack=null,this._peerConnection.onsignalingstatechange=null,this._peerConnection=void 0,this._microphoneSender=void 0,this._logEvent("stopped"),this._stopTimer()),this._unsub?.then(i=>i(),()=>{}),this._unsub=void 0,this._sessionId=void 0,this._candidatesList=[]}_loadedData(){let i=this._videoEl.srcObject,n={hasAudio:!!i?.getAudioTracks().length,hasVideo:!!i?.getVideoTracks().length};m(this,"load"),m(this,"streams",n),this._logEvent("loadedData",n),this._stopTimer(),this._retries=0,this._hasPlayed=!0,this._microphoneConnecting&&this._localReturnAudioTrack&&(this._microphoneConnecting=!1,this._fireMicrophoneChanged())}_videoResized(){this._videoEl.videoWidth&&this._videoEl.videoHeight&&(this._reconnectPoster=void 0)}_startTimer(){}_stopTimer(){}_logEvent(e,...i){}};M.styles=ga`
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
  `,o([Xe(),E({context:ce,subscribe:!0})],M.prototype,"_api",2),o([Xe(),E({context:Se,subscribe:!0})],M.prototype,"_connection",2),o([Xe(),F()],M.prototype,"_localize",2),o([pe()],M.prototype,"entityid",2),o([pe({attribute:!1})],M.prototype,"aspectRatio",2),o([pe({attribute:!1})],M.prototype,"fitMode",2),o([pe({type:Boolean,attribute:"controls"})],M.prototype,"controls",2),o([pe({type:Boolean,attribute:"muted"})],M.prototype,"muted",2),o([pe({type:Boolean,attribute:"autoplay"})],M.prototype,"autoPlay",2),o([pe({type:Boolean,attribute:"playsinline"})],M.prototype,"playsInline",2),o([pe({attribute:"poster-url"})],M.prototype,"posterUrl",2),o([Xe()],M.prototype,"_error",2),o([Xe()],M.prototype,"_reconnectPoster",2),o([va("#remote-stream")],M.prototype,"_videoEl",2),M=o([ba("ha-web-rtc-player")],M);var g=class extends ka{constructor(){super(...arguments);this.controls=!1;this.muted=!1;this.allowExoPlayer=!1;this.mjpegVideo=!1;this.measurePoster=!1;this._connected=!1;this._loadedStreams=new Set;this._hlsInApp=!1;this._webRtcFailed=!1;this._mjpegImageFailed=!1;this._capabilitiesRequest=0;this._thumbnailApi=mr((e,i)=>({callWS:e.callWS,hassUrl:i.hassUrl}));this._streams=mr((e,i,n)=>$i({supportedTypes:e,hlsStreams:i,webRtcStreams:n}))}willUpdate(e){let i=e.has("stateObj")&&this.stateObj&&e.get("stateObj")?.entity_id!==this.stateObj.entity_id,n=e.get("_config"),a=e.has("_config")&&this._config&&this.stateObj&&n&&this._config.config.state===cr&&n.config?.state!==cr,s=e.get("stateObj"),l=!i&&this.stateObj!==void 0&&s?.state===Q&&!this._unavailable;(i||a||l)&&(this._unavailable?this._clearCapabilities():(this._getCapabilities(),this._getPosterUrl())),s&&s.attributes.access_token!==this.stateObj?.attributes.access_token&&(this._mjpegImageFailed=!1);let c=e.get("_connection");c&&!c.connected&&this._connection.connected&&this._restartMjpeg()}get _unavailable(){return this.stateObj?.state===Q}get microphoneTrack(){return this._webRtcPlayer?.microphoneTrack}get videoElement(){return this._visiblePlayer?.videoElement}get pictureSize(){let e=this._visiblePlayer;if(e&&e===this._mjpegPlayer)return this._mjpegPlayer.pictureSize;let i=e?.videoElement;return i?.videoWidth?{width:i.videoWidth,height:i.videoHeight}:void 0}async requestPictureInPicture(){let e=this._visiblePlayer;if(e&&"requestPictureInPicture"in e){await e.requestPictureInPicture();return}await this.videoElement?.requestPictureInPicture()}async toggleMicrophone(){await this._webRtcPlayer?.toggleMicrophone()}connectedCallback(){super.connectedCallback(),this._connected=!0,this.hasUpdated&&this._resetStreams()}disconnectedCallback(){super.disconnectedCallback(),this._connected=!1}updated(e){super.updated(e),e.has("_capabilities")&&m(this,"camera-capabilities-changed",{capabilities:this._capabilities});let i=this._currentStreams(),n=i.find(s=>s.visible)?.type;n!==this._visibleStreamType&&(this._visibleStreamType=n,m(this,"stream-type-changed",{type:n}));let a=this._computeStatus(i,n);(!this._status||a.type!==this._status.type||a.connecting!==this._status.connecting||a.upgrading!==this._status.upgrading||a.hasAudio!==this._status.hasAudio||a.inApp!==this._status.inApp||a.unavailable!==this._status.unavailable||a.disconnected!==this._status.disconnected)&&(this._status=a,m(this,"camera-stream-status-changed",a))}_computeStatus(e,i){let n=i===P&&this._loadedStreams.has(P),a=i==="hls"&&this._hlsInApp;return!this._connection.connected&&!n?{connecting:!1,hasAudio:!1,inApp:a,disconnected:"home_assistant",unavailable:this._unavailable}:this._unavailable?{connecting:!1,hasAudio:!1,unavailable:!0}:this._webRtcFailed?{connecting:!1,hasAudio:!1,disconnected:"stream_failed"}:{...Hi(e,this._loadedStreams,this._hlsStreams,this._webRtcStreams),inApp:a}}render(){if(!this.stateObj)return lt;let e=this._currentStreams();return Ce`${Ra(e,i=>i.type+this.stateObj.entity_id,i=>this._renderStream(i))}`}_renderStream(e){if(!this.stateObj)return lt;if(e.type===ae){let i=zi(this.stateObj),n=this._connected?i&&this._connection.hassUrl(i):this._posterUrl;return n?this.mjpegVideo?Ce`<ha-mjpeg-player
          .src=${n}
          .alt=${`Preview of the ${this._formatters?.formatEntityName(this.stateObj)??""} camera.`}
          .aspectRatio=${this.aspectRatio}
          .fitMode=${this.fitMode}
          @load=${this._handleMjpegLoad}
        ></ha-mjpeg-player>`:this._mjpegImageFailed?Ce`<ha-camera-placeholder
          style=${dr({aspectRatio:this.aspectRatio??16/9})}
        ></ha-camera-placeholder>`:Ce`<img
        .src=${n}
        style=${dr({aspectRatio:this.aspectRatio,objectFit:this.fitMode})}
        alt=${`Preview of the ${this._formatters?.formatEntityName(this.stateObj)??""} camera.`}
        @load=${this._handleImageLoad}
        @error=${this._handleImageError}
      />`:lt}return e.type==="hls"?Ce`<ha-hls-player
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
      ></ha-hls-player>`:e.type===P?Ce`<ha-web-rtc-player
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
      ></ha-web-rtc-player>`:lt}_currentStreams(){return this._unavailable?[]:this._streams(this._capabilities?.frontend_stream_types,this._hlsStreams,this._webRtcStreams)}_clearCapabilities(){return this._capabilities=void 0,this._resetStreams(),++this._capabilitiesRequest}async _getCapabilities(){let e=this._clearCapabilities();if(!Ai(this.stateObj,2)){this._capabilities={frontend_stream_types:[],two_way_audio:!1};return}let i=await Bi(this._api,this.stateObj.entity_id);e===this._capabilitiesRequest&&(this._capabilities=i)}_resetStreams(){this._hlsStreams=void 0,this._webRtcStreams=void 0,this._loadedStreams=new Set,this._hlsInApp=!1,this._webRtcFailed=!1,this._mjpegImageFailed=!1,this._mjpegPlayer?.restart()}_restartMjpeg(){this._setLoaded(ae,!1),this._mjpegImageFailed=!1,this._mjpegPlayer?.restart()}_setLoaded(e,i){if(this._loadedStreams.has(e)===i)return;let n=new Set(this._loadedStreams);i?n.add(e):n.delete(e),this._loadedStreams=n}async _getPosterUrl(){let e=this.stateObj.entity_id,i;try{i=await Ni(this._thumbnailApi(this._api,this._connection),e,this.clientWidth,this.clientHeight)}catch{}if(!this.measurePoster){this.stateObj?.entity_id===e&&(this._posterUrl=i);return}let n=i?await ki(i):void 0;this.stateObj?.entity_id===e&&(this._posterUrl=i,m(this,"camera-poster-size-changed",{size:n?.naturalWidth?{width:n.naturalWidth,height:n.naturalHeight}:void 0},{bubbles:!1,composed:!1}))}_handleImageLoad(){this._setLoaded(ae,!0),m(this,"load")}_handleImageError(){this._mjpegImageFailed=!0,this._setLoaded(ae,!1)}_handleMjpegLoad(){this._setLoaded(ae,!0)}_handleHlsLoad(){this._setLoaded("hls",!0)}_handleExoPlayerChanged(e){this._hlsInApp=e.detail.active}_handleWebRtcLoad(){this._webRtcFailed=!1,this._setLoaded(P,!0)}_handleHlsStreams(e){this._hlsStreams=e.detail,e.detail.hasVideo||this._setLoaded("hls",!1)}_handleWebRtcStreams(e){if(!e.detail.hasVideo&&!e.detail.hasAudio&&this._capabilities?.frontend_stream_types.length===1&&typeof RTCPeerConnection<"u"){this._webRtcFailed=!0,this._setLoaded(P,!1);return}this._webRtcStreams=e.detail,e.detail.hasVideo||this._setLoaded(P,!1)}};g.styles=Da`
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
  `,o([j(),E({context:X,subscribe:!0})],g.prototype,"_config",2),o([j(),E({context:ce,subscribe:!0})],g.prototype,"_api",2),o([j(),E({context:Se,subscribe:!0})],g.prototype,"_connection",2),o([j(),E({context:qi,subscribe:!0})],g.prototype,"_formatters",2),o([ue({attribute:!1})],g.prototype,"stateObj",2),o([ue({attribute:!1})],g.prototype,"aspectRatio",2),o([ue({attribute:!1})],g.prototype,"fitMode",2),o([ue({type:Boolean,attribute:"controls"})],g.prototype,"controls",2),o([ue({type:Boolean,attribute:"muted"})],g.prototype,"muted",2),o([ue({type:Boolean,attribute:"allow-exoplayer"})],g.prototype,"allowExoPlayer",2),o([ue({type:Boolean,attribute:"mjpeg-video"})],g.prototype,"mjpegVideo",2),o([ue({type:Boolean,attribute:"measure-poster"})],g.prototype,"measurePoster",2),o([j()],g.prototype,"_posterUrl",2),o([j()],g.prototype,"_connected",2),o([j()],g.prototype,"_capabilities",2),o([j()],g.prototype,"_hlsStreams",2),o([j()],g.prototype,"_webRtcStreams",2),o([j()],g.prototype,"_loadedStreams",2),o([j()],g.prototype,"_hlsInApp",2),o([j()],g.prototype,"_webRtcFailed",2),o([j()],g.prototype,"_mjpegImageFailed",2),o([Zt("ha-web-rtc-player")],g.prototype,"_webRtcPlayer",2),o([Zt("ha-mjpeg-player")],g.prototype,"_mjpegPlayer",2),o([Zt("ha-hls-player:not(.hidden), ha-web-rtc-player:not(.hidden), ha-mjpeg-player")],g.prototype,"_visiblePlayer",2),g=o([Aa("ha-camera-stream")],g);import pr from"@home-assistant/webawesome/dist/components/dropdown/dropdown.js";import{css as La}from"lit";import{customElement as Ia,property as ur}from"lit/decorators.js";var Me=class extends pr{constructor(){super(...arguments);this.dropdownTag="ha-dropdown";this.dropdownItemTag="ha-dropdown-item"}get anchorElement(){return this.popup?.anchor}set anchorElement(e){this.popup&&(this.popup.anchor&&this.popup.anchor.localName==="ha-icon-button"&&(this.popup.anchor.selected=!1),this.popup.anchor=e)}getTrigger(){return this.anchorElement?this.anchorElement:super.getTrigger()}async showMenu(){await super.showMenu();let e=this.getTrigger();e&&e.localName==="ha-icon-button"&&(e.selected=!0)}async hideMenu(){let e=this.getTrigger();e&&e.localName==="ha-icon-button"&&(e.selected=!1),await super.hideMenu()}static get styles(){return[pr.styles,La`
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
      `]}};o([ur({attribute:!1})],Me.prototype,"dropdownTag",2),o([ur({attribute:!1})],Me.prototype,"dropdownItemTag",2),Me=o([Ia("ha-dropdown")],Me);import hr from"@home-assistant/webawesome/dist/components/dropdown-item/dropdown-item.js";import"@home-assistant/webawesome/dist/components/icon/icon.js";import{mdiCheckboxBlankOutline as Oa,mdiCheckboxMarked as Pa,mdiMinusBox as Fa}from"@mdi/js";import{css as $a,html as Ha}from"lit";import{customElement as za,property as fr}from"lit/decorators.js";var De=class extends hr{constructor(){super(...arguments);this.selected=!1;this.indeterminate=!1}updated(e){super.updated(e),this.type==="checkbox"&&(e.has("checked")||e.has("indeterminate")||e.has("type"))&&this.setAttribute("aria-checked",this.indeterminate?"mixed":this.checked?"true":"false")}renderCheckboxIcon(){return Ha`
      <ha-svg-icon
        id="check"
        part="checkmark"
        class=${this.checked||this.indeterminate?"checked":""}
        .path=${this.indeterminate?Fa:this.checked?Pa:Oa}
      ></ha-svg-icon>
    `}static get styles(){return[hr.styles,$a`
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
      `]}};o([fr({type:Boolean,reflect:!0})],De.prototype,"selected",2),o([fr({type:Boolean})],De.prototype,"indeterminate",2),De=o([za("ha-dropdown-item")],De);import{mdiMicrophone as Bs,mdiMicrophoneOff as js}from"@mdi/js";import{css as qs,html as _e,LitElement as Gs,nothing as vt}from"lit";import{customElement as Ys,property as Ks,query as jr,state as be}from"lit/decorators.js";import{ifDefined as Zs}from"lit/directives/if-defined.js";var gr=(t,r)=>{let e=new AudioContext;e.resume().catch(()=>{});let i=e.createAnalyser();i.fftSize=512,e.createMediaStreamSource(new MediaStream([t])).connect(i);let n=new Float32Array(i.fftSize),a=0,s=-1,l=0,c=()=>{i.getFloatTimeDomainData(n);let d=0;for(let _ of n)d+=_*_;let p=20*Math.log10(Math.sqrt(d/n.length)),h=Math.min(1,Math.max(0,(p+60)/50));a=Math.max(h,a*.95);let u=Math.round(a*20)/20;u!==s&&(s=u,r(u)),l=requestAnimationFrame(c)};return c(),()=>{cancelAnimationFrame(l),e.close()}};import{mdiClose as ls}from"@mdi/js";import{createContext as cs,provide as ds}from"@lit/context";import{css as ms,html as ie,LitElement as ps,nothing as us}from"lit";import{customElement as hs,property as z,state as kr}from"lit/decorators.js";var yr=(t,r)=>{let e=matchMedia(t),i=n=>r(n.matches);return e.addEventListener("change",i),r(e.matches),()=>e.removeEventListener("change",i)};import"@home-assistant/webawesome/dist/components/drawer/drawer.js";import{css as Ya,html as Ka,LitElement as Za}from"lit";import{customElement as Ja,property as Le,query as Xt,state as Qt}from"lit/decorators.js";var Na=new Set(["ha-control-slider","ha-slider","ha-control-switch","ha-control-circular-slider","ha-state-control-cover","ha-hs-color-picker","ha-map","ha-chart-base","ha-more-info-control-select-container","ha-filter-chip","notification-manager"]),Va=new Set(["volume-slider-container","forecast","camera-player-zoomed"]),_r=(t,r)=>{for(let e of t){if(e===r)return!1;if(e instanceof HTMLElement&&(e.scrollTop>0||Na.has(e.localName)||Array.from(e.classList).some(i=>Va.has(i))))return!0}return!1};var Jt=[],Ua=new Set,he=(t,r)=>{if(r&&!t.isConnected)return;let e=Jt.indexOf(t);e===-1&&!r||(e!==-1&&Jt.splice(e,1),r&&Jt.push(t),Ua.forEach(i=>i()))};var ct=class{constructor(r={}){this._startY=0;this._delta=0;this._startTime=0;this._lastY=0;this._lastTime=0;this._velocityThreshold=r.velocitySwipeThreshold??.5,this._movementTimeThreshold=r.movementTimeThreshold??100}start(r){let e=Date.now();this._startY=r,this._startTime=e,this._lastY=r,this._lastTime=e,this._delta=0}move(r){let e=Date.now();return this._delta=this._startY-r,this._lastY=r,this._lastTime=e,this._delta}end(){let r=this.getVelocity(),e=Math.abs(r)>this._velocityThreshold;return{velocity:r,delta:this._delta,isSwipe:e,isDownwardSwipe:r>0}}getDelta(){return this._delta}getVelocity(){if(Date.now()-this._lastTime>=this._movementTimeThreshold)return 0;let i=this._lastTime-this._startTime;return i>0?(this._lastY-this._startY)/i:0}reset(){this._startY=0,this._delta=0,this._startTime=0,this._lastY=0,this._lastTime=0}};import{ResizeController as Wa}from"@lit-labs/observers/resize-controller.js";import{css as Ba,html as ja}from"lit";import{classMap as br}from"lit/directives/class-map.js";import{state as vr}from"lit/decorators.js";var qa=t=>t===void 0?[]:Array.isArray(t)?t:[t],ke=t=>{let e=class e extends t{constructor(){super(...arguments);this._contentScrolled=!1;this._contentScrollable=!1;this._onScroll=a=>{let s=a.currentTarget;this._contentScrolled=(s.scrollTop??0)>this.scrollFadeThreshold,this._updateScrollableState(s)};this._resize=new Wa(this,{target:null,callback:a=>{let s=a[0]?.target;s&&this._updateScrollableState(s)}});this.scrollFadeSafeAreaPadding=4;this.scrollFadeThreshold=4}static{this.DEFAULT_SCROLLABLE_ELEMENT=null}get scrollableElement(){return e.DEFAULT_SCROLLABLE_ELEMENT}firstUpdated(a){super.firstUpdated?.(a),this.scrollableElement&&this._updateScrollableState(this.scrollableElement),this._attachScrollableElement()}updated(a){super.updated?.(a),this._attachScrollableElement()}disconnectedCallback(){this._detachScrollableElement(),this._contentScrolled=!1,this._contentScrollable=!1,super.disconnectedCallback()}renderScrollableFades(a=!1){return ja`
        <div
          class=${br({"fade-top":!0,rounded:a,visible:this._contentScrolled})}
        ></div>
        <div
          class=${br({"fade-bottom":!0,rounded:a,visible:this._contentScrollable})}
        ></div>
      `}static get styles(){let a=Object.getPrototypeOf(this);return[...qa(a?.styles??[]),Ba`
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
        `]}_attachScrollableElement(){let a=this.scrollableElement;a!==this._scrollTarget&&(this._detachScrollableElement(),a&&(this._scrollTarget=a,a.addEventListener("scroll",this._onScroll,{passive:!0}),this._resize.observe(a),this._updateScrollableState(a)))}_detachScrollableElement(){this._scrollTarget&&(this._scrollTarget.removeEventListener("scroll",this._onScroll),this._resize.unobserve?.(this._scrollTarget),this._scrollTarget=void 0)}_updateScrollableState(a){let s=parseFloat(getComputedStyle(a).getPropertyValue("--safe-area-inset-bottom"))||0,{scrollHeight:l=0,clientHeight:c=0,scrollTop:d=0}=a;this._contentScrollable=l-c>d+s+this.scrollFadeSafeAreaPadding}};o([vr()],e.prototype,"_contentScrolled",2),o([vr()],e.prototype,"_contentScrollable",2);let r=e;return r};import{css as Ae}from"lit";var Ga=Ae`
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
`,qp=Ae`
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

  ${Ga}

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
`,Er=Ae`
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
`,wr=Ae`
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
`,Re=Ae`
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
`,Gp=Ae`
  body {
    background-color: var(--primary-background-color);
    color: var(--primary-text-color);
    height: calc(100vh - 32px);
    width: 100vw;
  }
`;var xr=/^((?!chrome|android).)*safari/i.test(navigator.userAgent);var dt=t=>!!t&&xr;var mt=300,$=class extends ke(Za){constructor(){super(...arguments);this.open=!1;this.flexContent=!1;this.preventScrimClose=!1;this._drawerOpen=!1;this._sliderInteractionActive=!1;this._gestureRecognizer=new ct;this._isDragging=!1;this._escapePressed=!1;this._handleShow=async e=>{this._drawerOpen=!0,this.open=!0,e.eventPhase===Event.AT_TARGET&&he(this._drawer,!0),m(this,"opened"),await this.updateComplete,requestAnimationFrame(()=>{let i=this._autofocusElement;if(this._hassConfig?.auth.external&&dt(this._hassConfig.auth.external)){i&&(i.id||(i.id="ha-bottom-sheet-autofocus"),this._hassConfig.auth.external.fireMessage({type:"focus_element",payload:{element_id:i.id}}));return}i?.focus()})};this._handleAfterShow=()=>{m(this,"after-show")};this._handleSliderInteractionStart=()=>{this._sliderInteractionActive=!0};this._handleSliderInteractionStop=()=>{this._sliderInteractionActive=!1};this._handleAfterHide=e=>{if(this._sliderInteractionActive){this._drawerOpen=!0,this.open=!0;return}e.eventPhase===Event.AT_TARGET&&(this.open=!1,this._drawerOpen=!1,he(this._drawer,!1),m(this,"closed"))};this._handleHide=e=>{if(e.eventPhase!==Event.AT_TARGET)return;let i=e.detail.source===e.target.drawer;if(this._sliderInteractionActive){e.preventDefault(),this._drawerOpen=!0,this.open=!0,this._escapePressed=!1;return}this.preventScrimClose&&this._escapePressed&&i&&e.preventDefault(),this._escapePressed=!1};this._handleKeyDown=e=>{e.key==="Escape"&&(this._escapePressed=!0,this.preventScrimClose&&e.preventDefault(),e.stopPropagation(),e.currentTarget.open=!1)};this._handleCloseAction=e=>{e.composedPath().some(n=>n instanceof HTMLElement&&(n.getAttribute("data-dialog")==="close"||n.getAttribute("data-drawer")==="close"))&&(this._drawerOpen=!1)};this._handleTouchStart=e=>{if(e.touches.length>1){this._cancelResizing();return}this.preventScrimClose||_r(e.composedPath(),this._drawer)||(e.stopPropagation(),this._startResizing(e.touches[0].clientY))};this._handleTouchMove=e=>{if(e.touches.length>1){this._cancelResizing();return}let i=e.touches[0].clientY,n=this._gestureRecognizer.move(i);n<0&&(e.preventDefault(),this._isDragging=!0,requestAnimationFrame(()=>{this._isDragging&&this.style.setProperty("--dialog-transform",`translateY(${n*-1}px)`)}))};this._handleTouchEnd=()=>{this._unregisterResizeHandlers(),this._isDragging=!1;let e=this._gestureRecognizer.end();if(e.isSwipe){e.isDownwardSwipe?this._drawerOpen=!1:this._animateSnapBack();return}let n=this._drawer.shadowRoot?.querySelector('[part="body"]')?.offsetHeight||0;n>0&&e.delta<0&&Math.abs(e.delta)>n*.5?this._drawerOpen=!1:this._animateSnapBack()};this._unregisterResizeHandlers=()=>{document.removeEventListener("touchmove",this._handleTouchMove),document.removeEventListener("touchend",this._handleTouchEnd),document.removeEventListener("touchcancel",this._handleTouchEnd)}}get scrollableElement(){return this._bodyElement}connectedCallback(){super.connectedCallback(),this.addEventListener("slider-interaction-start",this._handleSliderInteractionStart,{capture:!0}),this.addEventListener("slider-interaction-stop",this._handleSliderInteractionStop,{capture:!0})}updated(e){super.updated(e),e.has("open")&&(this._drawerOpen=this.open)}render(){return Ka`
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
    `}_startResizing(e){document.addEventListener("touchmove",this._handleTouchMove,{passive:!1}),document.addEventListener("touchend",this._handleTouchEnd),document.addEventListener("touchcancel",this._handleTouchEnd),this._gestureRecognizer.start(e)}_animateSnapBack(){this.style.setProperty("--dialog-transition",`transform ${mt}ms ease-out`),this.style.removeProperty("--dialog-transform"),setTimeout(()=>{this.style.removeProperty("--dialog-transition")},mt)}_cancelResizing(){this._unregisterResizeHandlers(),this._isDragging&&(this._isDragging=!1,this._animateSnapBack())}disconnectedCallback(){super.disconnectedCallback(),this._drawer&&he(this._drawer,!1),this.removeEventListener("slider-interaction-start",this._handleSliderInteractionStart,{capture:!0}),this.removeEventListener("slider-interaction-stop",this._handleSliderInteractionStop,{capture:!0}),this._unregisterResizeHandlers(),this._isDragging=!1}static get styles(){return[...super.styles,Re,Ya`
        wa-drawer {
          --wa-color-surface-raised: transparent;
          --spacing: 0;
          --size: var(--ha-bottom-sheet-height, auto);
          --show-duration: ${mt}ms;
          --hide-duration: ${mt}ms;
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
      `]}};o([Le({attribute:"aria-labelledby"})],$.prototype,"ariaLabelledBy",2),o([Le({attribute:"aria-describedby"})],$.prototype,"ariaDescribedBy",2),o([Le({attribute:!1})],$.prototype,"accessibleLabel",2),o([Le({type:Boolean})],$.prototype,"open",2),o([Le({type:Boolean,reflect:!0,attribute:"flexcontent"})],$.prototype,"flexContent",2),o([Le({type:Boolean,reflect:!0,attribute:"prevent-scrim-close"})],$.prototype,"preventScrimClose",2),o([Qt()],$.prototype,"_drawerOpen",2),o([Qt()],$.prototype,"_sliderInteractionActive",2),o([Qt(),E({context:X,subscribe:!0})],$.prototype,"_hassConfig",2),o([Xt("#drawer")],$.prototype,"_drawer",2),o([Xt("#body")],$.prototype,"_bodyElement",2),o([Xt("[autofocus]")],$.prototype,"_autofocusElement",2),$=o([Ja("ha-bottom-sheet")],$);import{css as Xa,html as Qe,LitElement as Qa}from"lit";import{customElement as es,property as Sr}from"lit/decorators.js";var Ie=class extends Qa{constructor(){super(...arguments);this.subtitlePosition="below";this.showBorder=!1}render(){let e=Qe`<div class="header-title">
      <slot name="title"></slot>
    </div>`,i=Qe`<div class="header-subtitle">
      <slot name="subtitle"></slot>
    </div>`;return Qe`
      <header class="header">
        <div class="header-bar">
          <section class="header-navigation-icon">
            <slot name="navigationIcon"></slot>
          </section>
          <section class="header-content">
            ${this.subtitlePosition==="above"?Qe`${i}${e}`:Qe`${e}${i}`}
          </section>
          <section class="header-action-items">
            <slot name="actionItems"></slot>
          </section>
        </div>
        <slot></slot>
      </header>
    `}static get styles(){return[Xa`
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
      `]}};o([Sr({type:String,attribute:"subtitle-position"})],Ie.prototype,"subtitlePosition",2),o([Sr({type:Boolean,reflect:!0,attribute:"show-border"})],Ie.prototype,"showBorder",2),Ie=o([es("ha-dialog-header")],Ie);import"@home-assistant/webawesome/dist/components/dialog/dialog.js";import{mdiClose as is}from"@mdi/js";import{css as rs,html as Pe,LitElement as ns,nothing as os}from"lit";import{customElement as as,eventOptions as ss,property as G,query as Mr,state as pt}from"lit/decorators.js";import{ifDefined as Dr}from"lit/directives/if-defined.js";var Cr=!1;try{Cr=window.localStorage.getItem("disableViewTransition")==="true"}catch{}var ts=t=>(t instanceof DOMException||t instanceof Error)&&t.name==="AbortError",Tr=t=>{if(!ts(t))throw t},Oe=t=>{if(!document.startViewTransition||Cr)return t(!1),Promise.resolve();let r=!1;try{let e=document.startViewTransition(()=>{r=!0,t(!0)});return e.ready.catch(Tr),e.finished.catch(Tr)}catch(e){return console.warn("View transition failed, falling back to direct execution.",e),r?Promise.reject(e):(t(!1),Promise.resolve())}};var x=class extends ke(ns){constructor(){super(...arguments);this.open=!1;this.type="standard";this.width="medium";this.preventScrimClose=!1;this.headerSubtitlePosition="below";this.flexContent=!1;this.withoutHeader=!1;this._open=!1;this._bodyScrolled=!1;this._handleShow=async e=>{e.eventPhase===Event.AT_TARGET&&(this._open=!0,he(e.currentTarget,!0),m(this,"opened"),await this.updateComplete,requestAnimationFrame(()=>{if(this._hassConfig?.auth.external&&dt(this._hassConfig.auth.external)){let i=this._autofocusElement();i&&(i.id||(i.id="ha-dialog-autofocus"),this._hassConfig.auth.external.fireMessage({type:"focus_element",payload:{element_id:i.id}}));return}this._autofocusElement()?.focus()}))};this._handleAfterShow=e=>{e.eventPhase===Event.AT_TARGET&&m(this,"after-show")};this._handleAfterHide=e=>{e.eventPhase===Event.AT_TARGET&&(this._open=!1,this._setFullscreen(!1),he(e.currentTarget,!1),m(this,"closed"))}}connectedCallback(){super.connectedCallback(),this.addEventListener("dialog-set-fullscreen",this._handleFullscreenChanged)}get scrollableElement(){return this.bodyContainer}updated(e){super.updated(e),e.has("open")&&(this._open=this.open)}render(){return Pe`
      <wa-dialog
        .open=${this._open}
        .lightDismiss=${!this.preventScrimClose}
        without-header
        .label=${this.accessibleLabel??this.headerTitle??""}
        aria-labelledby=${Dr(this.ariaLabelledBy)}
        aria-describedby=${Dr(this.ariaDescribedBy)}
        @keydown=${this._handleKeyDown}
        @wa-hide=${this._handleHide}
        @wa-show=${this._handleShow}
        @wa-after-show=${this._handleAfterShow}
        @wa-after-hide=${this._handleAfterHide}
      >
        ${this.withoutHeader?os:Pe`<slot name="header">
                <ha-dialog-header
                  .subtitlePosition=${this.headerSubtitlePosition}
                  .showBorder=${this._bodyScrolled}
                >
                  <slot name="headerNavigationIcon" slot="navigationIcon">
                    <ha-icon-button
                      data-dialog="close"
                      .label=${this._i18n?.localize?.("ui.common.close")??"Close"}
                      .path=${is}
                    ></ha-icon-button>
                  </slot>
                  ${this.headerTitle!==void 0?Pe`<span
                          slot="title"
                          class="title"
                          id="ha-dialog-title"
                        >
                          ${this.headerTitle}
                        </span>`:Pe`<slot name="headerTitle" slot="title"></slot>`}
                  ${this.headerSubtitle!==void 0?Pe`<span slot="subtitle"
                          >${this.headerSubtitle}</span
                        >`:Pe`<slot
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
    `}_autofocusElement(){let e=this.querySelector("[autofocus]");if(e)return e;for(let i of this.querySelectorAll("slot"))for(let n of i.assignedElements({flatten:!0})){if(n.matches("[autofocus]"))return n;let a=n.querySelector("[autofocus]");if(a)return a}return null}disconnectedCallback(){this.removeEventListener("dialog-set-fullscreen",this._handleFullscreenChanged),this._setFullscreen(!1),this._dialog&&he(this._dialog,!1),super.disconnectedCallback(),this._open=!1}_handleFullscreenChanged(e){if(!this._open){this._setFullscreen(e.detail);return}Oe(()=>{this._setFullscreen(e.detail)})}_setFullscreen(e){this.toggleAttribute("fullscreen",e)}_handleBodyScroll(e){this._bodyScrolled=e.target.scrollTop>0}_handleKeyDown(e){e.key==="Escape"&&(this.preventScrimClose&&e.preventDefault(),e.stopPropagation(),e.currentTarget.open=!1)}_handleHide(e){if(e.eventPhase!==Event.AT_TARGET)return;let i=e.detail?.source===e.target.dialog;this.preventScrimClose&&i&&this.open&&e.preventDefault()}static get styles(){return[...super.styles,Re,rs`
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
      `]}};o([G({attribute:"aria-labelledby"})],x.prototype,"ariaLabelledBy",2),o([G({attribute:"aria-describedby"})],x.prototype,"ariaDescribedBy",2),o([G({type:Boolean,reflect:!0})],x.prototype,"open",2),o([G({reflect:!0})],x.prototype,"type",2),o([G({type:String,reflect:!0,attribute:"width"})],x.prototype,"width",2),o([G({type:Boolean,reflect:!0,attribute:"prevent-scrim-close"})],x.prototype,"preventScrimClose",2),o([G({attribute:"header-title"})],x.prototype,"headerTitle",2),o([G({attribute:!1})],x.prototype,"accessibleLabel",2),o([G({attribute:"header-subtitle"})],x.prototype,"headerSubtitle",2),o([G({type:String,attribute:"header-subtitle-position"})],x.prototype,"headerSubtitlePosition",2),o([G({type:Boolean,reflect:!0,attribute:"flexcontent"})],x.prototype,"flexContent",2),o([G({type:Boolean,attribute:"without-header"})],x.prototype,"withoutHeader",2),o([pt()],x.prototype,"_open",2),o([Mr(".body")],x.prototype,"bodyContainer",2),o([Mr("wa-dialog")],x.prototype,"_dialog",2),o([pt(),E({context:xe,subscribe:!0})],x.prototype,"_i18n",2),o([pt(),E({context:X,subscribe:!0})],x.prototype,"_hassConfig",2),o([pt()],x.prototype,"_bodyScrolled",2),o([ss({passive:!0})],x.prototype,"_handleBodyScroll",1),x=o([as("ha-dialog")],x);var ei=cs("adaptiveDialogMode"),fs="(max-width: 870px), (max-height: 500px)",C=class extends ps{constructor(){super(...arguments);this.open=!1;this.type="standard";this.width="medium";this.preventScrimClose=!1;this.headerSubtitlePosition="below";this.allowModeChange=!1;this.withoutHeader=!1;this.hideCloseButton=!1;this.flexContent=!1;this.mode="dialog";this._modeSet=!1}connectedCallback(){super.connectedCallback(),this._unsubMediaQuery=yr(fs,e=>{(!this._modeSet||this.allowModeChange)&&(this.mode=e?"bottom-sheet":"dialog",this._modeSet=!0)})}get _defaultAriaLabelledBy(){return this.ariaLabelledBy||(this.headerTitle!==void 0?"ha-dialog-title":void 0)}_renderCloseButton(e){return this.hideCloseButton?ie`<span slot=${e}></span>`:ie`
      <slot name="headerNavigationIcon" slot=${e}>
        <ha-icon-button
          data-dialog="close"
          .label=${this._i18n?.localize?.("ui.common.close")??"Close"}
          .path=${ls}
        ></ha-icon-button>
      </slot>
    `}_renderHeaderContent(){return ie`
      <ha-dialog-header .subtitlePosition=${this.headerSubtitlePosition}>
        ${this._renderCloseButton("navigationIcon")}
        ${this.headerTitle!==void 0?ie`<span slot="title" class="title" id="ha-dialog-title">
                ${this.headerTitle}
              </span>`:ie`<slot name="headerTitle" slot="title"></slot>`}
        ${this.headerSubtitle!==void 0?ie`<span slot="subtitle">${this.headerSubtitle}</span>`:ie`<slot name="headerSubtitle" slot="subtitle"></slot>`}
        <slot name="headerActionItems" slot="actionItems"></slot>
      </ha-dialog-header>
    `}disconnectedCallback(){super.disconnectedCallback(),this._unsubMediaQuery?.(),this._unsubMediaQuery=void 0,this._modeSet=!1}render(){return this.mode==="bottom-sheet"?ie`
        <ha-bottom-sheet
          .accessibleLabel=${this.accessibleLabel??this.headerTitle}
          .ariaLabelledBy=${this.ariaLabelledBy}
          .ariaDescribedBy=${this.ariaDescribedBy}
          .flexContent=${this.flexContent}
          .open=${this.open}
          .preventScrimClose=${this.preventScrimClose}
        >
          ${this.withoutHeader?us:ie`
                  <slot name="header" slot="header"
                    >${this._renderHeaderContent()}</slot
                  >
                `}
          <slot></slot>
          <slot name="footer" slot="footer"></slot>
        </ha-bottom-sheet>
      `:ie`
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
    `}static get styles(){return[ms`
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
      `]}};o([z({attribute:"aria-labelledby"})],C.prototype,"ariaLabelledBy",2),o([z({attribute:"aria-describedby"})],C.prototype,"ariaDescribedBy",2),o([z({type:Boolean,reflect:!0})],C.prototype,"open",2),o([z({reflect:!0})],C.prototype,"type",2),o([z({type:String,reflect:!0,attribute:"width"})],C.prototype,"width",2),o([z({type:Boolean,reflect:!0,attribute:"prevent-scrim-close"})],C.prototype,"preventScrimClose",2),o([z({attribute:"header-title"})],C.prototype,"headerTitle",2),o([z({attribute:!1})],C.prototype,"accessibleLabel",2),o([z({attribute:"header-subtitle"})],C.prototype,"headerSubtitle",2),o([z({type:String,attribute:"header-subtitle-position"})],C.prototype,"headerSubtitlePosition",2),o([z({type:Boolean,attribute:"allow-mode-change"})],C.prototype,"allowModeChange",2),o([z({type:Boolean,attribute:"without-header"})],C.prototype,"withoutHeader",2),o([z({type:Boolean,attribute:"hide-close-button"})],C.prototype,"hideCloseButton",2),o([z({type:Boolean,reflect:!0,attribute:"flexcontent"})],C.prototype,"flexContent",2),o([ds({context:ei}),kr()],C.prototype,"mode",2),o([kr(),E({context:xe,subscribe:!0})],C.prototype,"_i18n",2),C=o([hs("ha-adaptive-dialog")],C);import{ResizeController as Ss}from"@lit-labs/observers/resize-controller.js";import{mdiFullscreen as Ts,mdiFullscreenExit as Cs,mdiMagnifyMinusOutline as Ms,mdiPictureInPictureBottomRight as Ds,mdiPictureInPictureBottomRightOutline as ks,mdiPlay as As,mdiVolumeHigh as Rs,mdiVolumeOff as Ls}from"@mdi/js";import{css as Is,html as re,LitElement as Os,nothing as Z}from"lit";import{customElement as Ps,property as yt,query as _t,state as N}from"lit/decorators.js";import{classMap as $e}from"lit/directives/class-map.js";import{styleMap as bt}from"lit/directives/style-map.js";var ii=class{constructor(r=window.localStorage){this._storage={};this._listeners={};this.storage=r,this.storage===window.localStorage&&window.addEventListener("storage",e=>{e.key&&this.hasKey(e.key)&&(this._storage[e.key]=e.newValue?JSON.parse(e.newValue):e.newValue,this._listeners[e.key]&&this._listeners[e.key].forEach(i=>i(e.oldValue?JSON.parse(e.oldValue):e.oldValue,this._storage[e.key])))})}addFromStorage(r){if(!this._storage[r]){let e=this.storage.getItem(r);e&&(this._storage[r]=JSON.parse(e))}}subscribeChanges(r,e){let i=this._listeners[r];return i?i.push(e):this._listeners[r]=[e],()=>{this.unsubscribeChanges(r,e)}}unsubscribeChanges(r,e){if(!(r in this._listeners))return;let i=this._listeners[r].indexOf(e);i!==-1&&this._listeners[r].splice(i,1)}hasKey(r){return r in this._storage}getValue(r){return r in this._storage||this.addFromStorage(r),this._storage[r]}setValue(r,e){let i=this._storage[r];this._storage[r]=e;try{e===void 0?this.storage.removeItem(r):this.storage.setItem(r,JSON.stringify(e))}catch{}finally{this._listeners[r]&&this._listeners[r].forEach(n=>n(i,e))}}},ti={},gs=(t="localStorage")=>(t in ti||(ti[t]=new ii(window[t])),ti[t]);function Ar(t){return(r,e)=>{if(typeof e=="object")throw new Error("This decorator does not support this compilation type.");let i=gs(t.storage),n=t.key||String(e);i.addFromStorage(n);let a=t.subscribe!==!1?h=>i.subscribeChanges(n,(u,_)=>{h.requestUpdate(e,u)}):void 0,s=()=>i.hasKey(n)?t.deserializer?t.deserializer(i.getValue(n)):i.getValue(n):void 0,l=(h,u)=>{let _;t.state&&(_=s()),i.setValue(n,t.serializer?t.serializer(u):u),t.state&&h.requestUpdate(e,_)},c=r.performUpdate;if(r.performUpdate=function(){this.__initialized=!0,c.call(this)},t.subscribe){let h=r.connectedCallback,u=r.disconnectedCallback,_=new WeakMap;r.connectedCallback=function(){h.call(this);let k=this;if(k.__unbsubLocalStorage||(k.__unbsubLocalStorage=a?.(this)),_.has(k)){let R=_.get(k);_.delete(k),R!==i.getValue(n)&&k.requestUpdate(e,R)}},r.disconnectedCallback=function(){u.call(this);let k=this;k.__unbsubLocalStorage?.(),k.__unbsubLocalStorage=void 0,_.set(k,i.getValue(n))}}let d=Object.getOwnPropertyDescriptor(r,e),p;if(d===void 0)p={get(){return s()},set(h){(this.__initialized||s()===void 0)&&l(this,h)},configurable:!0,enumerable:!0};else{let h=d.set;p={...d,get(){return s()},set(u){(this.__initialized||s()===void 0)&&l(this,u),h?.call(this,u)}}}Object.defineProperty(r,e,p)}}var ut=(t=document)=>t.activeElement?.shadowRoot?.activeElement?ut(t.activeElement.shadowRoot):t.activeElement;import{mdiAppleKeyboardCommand as Ju}from"@mdi/js";import{html as Qu}from"lit";var Rr=/Mac/i.test(navigator.userAgent);var Lr=t=>Rr?"\u2318":t("ui.dialogs.shortcuts.keys.ctrl");var Ir=(t,r)=>m(t,"show-dialog",{dialogTag:"dialog-camera-stream-info",dialogImport:()=>Promise.resolve().then(()=>Mi(qt(),1)),dialogParams:r});import{css as ys,html as _s,LitElement as bs,nothing as vs}from"lit";import{customElement as Es,property as ws,state as xs}from"lit/decorators.js";var ge=class extends bs{render(){let r=this.status;if(!r)return vs;let e=r.disconnected?"disconnected":r.unavailable?"unavailable":r.connecting||!r.type?"connecting":"live";return _s`
      <button type="button" class=${e} aria-describedby="details">
        <span class="dot"></span>
        <span class="label"
          >${this._localize(`ui.components.camera-player.${e}`)}</span
        >
      </button>
      <span id="details" hidden
        >${this._localize("ui.components.camera-player.show_details")}</span
      >
    `}};ge.styles=ys`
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
  `,o([xs(),F()],ge.prototype,"_localize",2),o([ws({attribute:!1})],ge.prototype,"status",2),ge=o([Es("ha-camera-stream-badge")],ge);var Fe={scale:1,x:0,y:0},ft=5,ye=t=>t.scale>1,ri=({width:t,height:r},e)=>{if(!e?.width||!e.height||!t||!r)return{width:t,height:r,picture:{x:0,y:0,width:t,height:r}};let i=Math.min(t/e.width,r/e.height),n=e.width*i,a=e.height*i;return{width:t,height:r,picture:{x:(t-n)/2,y:(r-a)/2,width:n,height:a}}},Or=(t,r,e,i,n)=>{let a=n*r;if(a<=e)return(e-a)/2-i*r;let s=e-(i+n)*r,l=0-i*r;return Math.min(l,Math.max(s,t))},ht=({scale:t,x:r,y:e},i,n=ft)=>{let a=Math.min(Math.max(t,1),n);if(a===1)return Fe;let{picture:s}=i;return{scale:a,x:Or(r,a,i.width,s.x,s.width),y:Or(e,a,i.height,s.y,s.height)}},gt=(t,r,e,i,n=ft)=>{let a=Math.min(Math.max(r,1),n),s=a/t.scale;return ht({scale:a,x:e.x-(e.x-t.x)*s,y:e.y-(e.y-t.y)*s},i,n)},ni=(t,r,e,i,n=ft)=>ht({...t,x:t.x+r,y:t.y+e},i,n),Pr=(t,r,e,i=ft)=>{let{scale:n}=t,a=r.picture,s=e.picture;if(!ye(t)||!a.width||!a.height)return ht(t,e,i);let l=((r.width/2-t.x)/n-a.x)/a.width,c=((r.height/2-t.y)/n-a.y)/a.height;return ht({scale:n,x:e.width/2-(s.x+l*s.width)*n,y:e.height/2-(s.y+c*s.height)*n},e,i)},Fr=({scale:t,x:r,y:e},{width:i,height:n,picture:a})=>{if(!a.width||!a.height)return{x:0,y:0,width:1,height:1};let s=Math.max(0,(-r/t-a.x)/a.width),l=Math.min(1,((i-r)/t-a.x)/a.width),c=Math.max(0,(-e/t-a.y)/a.height),d=Math.min(1,((n-e)/t-a.y)/a.height);return{x:s,y:c,width:l-s,height:d-c}};var Fs=3e3,$s=1500,Hs=10,zs=300,Ns=.0025,$r=64,Vs=16/9,y=class extends Os{constructor(){super(...arguments);this.allowExoPlayer=!1;this.keepAwake=!1;this.fill=!1;this._status={connecting:!0,hasAudio:!1};this._streamInfoCallbacks=new Set;this._muted=!1;this._controlsVisible=!0;this._zoom=Fe;this._gesture=!1;this._fullscreen=!1;this._pictureInPicture=!1;this._wheelHint=!1;this._paused=!1;this._playingBeforeFullscreen=!1;this._pointers=new Map;this._multiPointer=!1;this._zoomViewport=ri({width:0,height:0});this._viewportResize=new Ss(this,{target:null,skipInitial:!0,callback:()=>this._refitZoom()});this._inputChanged=e=>{this._lastInput=e.type==="keydown"?"keyboard":e.pointerType};this._videoRequest=0;this._wakeLockRequest=0;this._wheelListener={handleEvent:e=>this._wheel(e),passive:!1};this._visibilityChanged=()=>{this._requestWakeLock(),this._resumeAfterEnteringFullscreen()};this._requestWakeLock=async()=>{if(!this.keepAwake||!this.isConnected||this._wakeLock||document.visibilityState!=="visible"||!("wakeLock"in navigator))return;let e=++this._wakeLockRequest;try{let i=await navigator.wakeLock.request("screen");if(e!==this._wakeLockRequest){i.release();return}this._wakeLock=i,i.addEventListener("release",()=>{this._wakeLock===i&&(this._wakeLock=void 0)})}catch{}};this._showControls=()=>{this._controlsVisible=!0,this._scheduleHideControls()};this._subscribeStreamInfo=e=>(this._streamInfoCallbacks.add(e),e(this._streamInfo()),()=>{this._streamInfoCallbacks.delete(e)});this._updatePaused=()=>{let e=this._video;this._paused=!!(e?.paused&&(e.srcObject||e.currentSrc)),this._resumeAfterEnteringFullscreen()};this._pictureInPictureChanged=e=>{this._pictureInPicture=e.type==="enterpictureinpicture"};this._fullscreenChanged=()=>{let e=this.shadowRoot?.fullscreenElement??("webkitFullscreenElement"in document?document.webkitFullscreenElement:null);this._fullscreen=!!(this._player&&e===this._player),this._resumeAfterEnteringFullscreen()};this._updatePictureSize=()=>{let e=this._stream?.pictureSize;e&&(e.width!==this._pictureSize?.width||e.height!==this._pictureSize.height)&&(this._pictureSize=e,this._storeAspectRatio(e.width/e.height)),this._refitZoom()};this._refitZoom=()=>{let e=this._zoomViewport;if(!ye(this._zoom)||!this._viewport||!e.width)return;let{viewport:i}=this._measureViewport();!i.width||!i.height||(this._zoom=Pr(this._zoom,e,i))}}get microphoneTrack(){return this._stream?.microphoneTrack}async toggleMicrophone(){await this._stream?.toggleMicrophone()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._visibilityChanged),this.hasUpdated&&this._requestWakeLock(),document.addEventListener("fullscreenchange",this._fullscreenChanged),document.addEventListener("webkitfullscreenchange",this._fullscreenChanged);let e={capture:!0,passive:!0};document.addEventListener("keydown",this._inputChanged,e),document.addEventListener("pointerdown",this._inputChanged,e),this._controlsVisible&&this._scheduleHideControls()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._visibilityChanged),this._releaseWakeLock(),document.removeEventListener("fullscreenchange",this._fullscreenChanged),document.removeEventListener("webkitfullscreenchange",this._fullscreenChanged),document.removeEventListener("keydown",this._inputChanged,!0),document.removeEventListener("pointerdown",this._inputChanged,!0),clearTimeout(this._controlsTimeout),clearTimeout(this._wheelHintTimeout),this._streamInfoCallbacks.clear(),this._unbindVideo(this._video),this._video=void 0,this._pointers.clear()}willUpdate(e){super.willUpdate(e);let i=e.get("stateObj");i&&i.entity_id!==this.stateObj?.entity_id&&(this._zoom=Fe,this._pictureSize=void 0,this._posterSize=void 0)}firstUpdated(){this._viewport&&this._viewportResize.observe(this._viewport)}updated(e){super.updated(e);let i=this._aspectRatio();if(i!==this._firedAspectRatio&&(this._firedAspectRatio=i,m(this,"camera-aspect-ratio-changed",{aspectRatio:i})),e.has("keepAwake")&&(this.keepAwake?this._requestWakeLock():this._releaseWakeLock()),e.has("_video")&&(this._unbindVideo(e.get("_video")),this._bindVideo(this._video)),e.has("_status")||e.has("_capabilities")){let n=this._streamInfo();this._streamInfoCallbacks.forEach(a=>a(n))}}render(){if(!this.stateObj)return Z;let e=this._status,i=!!e.inApp,n=!i&&ye(this._zoom),a=this._controlsVisible||e.connecting||!!e.unavailable||!!e.disconnected;return re`
      <div
        class=${$e({player:!0,fullscreen:this._fullscreen,idle:!this._controlsVisible})}
        @pointermove=${this._pointerMove}
        @pointerleave=${this._pointerLeave}
        @focusin=${this._showControls}
      >
        <div
          class=${$e({viewport:!0,zoomed:n,"camera-player-zoomed":n,gesture:this._gesture})}
          style=${bt({aspectRatio:this._fullscreen||this.fill?void 0:String(this._aspectRatio())})}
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
            style=${bt({"--picture-aspect-ratio":this.fill?String(this._aspectRatio()):void 0,transform:n?`translate(${this._zoom.x}px, ${this._zoom.y}px) scale(${this._zoom.scale})`:void 0})}
            @camera-stream-status-changed=${this._statusChanged}
            @load=${this._updateVideo}
            @camera-capabilities-changed=${this._capabilitiesChanged}
            @camera-poster-size-changed=${this._posterSizeChanged}
          ></ha-camera-stream>
          ${e.unavailable?re`<ha-camera-placeholder></ha-camera-placeholder>`:Z}
        </div>
        ${i?Z:this._renderControls(e,n,a)}
      </div>
    `}_renderControls(e,i,n){return re`
      ${this._paused&&!e.connecting&&!e.unavailable&&!e.disconnected?re`<ha-icon-button
              class="control pinned play"
              .label=${this._localize("ui.components.camera-player.play")}
              .path=${As}
              @click=${this._ensurePlaying}
            ></ha-icon-button>`:Z}
      <div class=${$e({overlay:!0,visible:this._controlsVisible})}>
        <div class="row">
          <ha-camera-stream-badge
            class=${$e({visible:n})}
            .status=${e}
            @click=${this._showStreamInfo}
          ></ha-camera-stream-badge>
          <div class="group">
            ${this._wheelHint?re`<span class="wheel-hint" aria-hidden="true">
                    ${this._localize("ui.components.camera-player.zoom_hint",{modifier:Lr(this._localize)})}
                  </span>`:Z}
            ${i?this._renderMinimap():Z}
            ${i?re`<ha-icon-button
                    class="control"
                    .label=${this._localize("ui.components.camera-player.reset_zoom")}
                    .path=${Ms}
                    @click=${this._resetZoom}
                  ></ha-icon-button>`:Z}
          </div>
        </div>
        <div class="row">
          <div class="group">
            ${e.hasAudio?re`<ha-icon-button
                    class=${$e({control:!0,pinned:this._muted})}
                    .label=${this._localize(this._muted?"ui.components.camera-player.unmute":"ui.components.camera-player.mute")}
                    .path=${this._muted?Ls:Rs}
                    @click=${this._toggleMute}
                  ></ha-icon-button>`:Z}
          </div>
          <div class="group">
            ${this._supportsPictureInPicture()?re`<ha-icon-button
                    class="control"
                    .label=${this._localize(this._pictureInPicture?"ui.components.camera-player.exit_picture_in_picture":"ui.components.camera-player.picture_in_picture")}
                    .path=${this._pictureInPicture?ks:Ds}
                    @click=${this._togglePictureInPicture}
                  ></ha-icon-button>`:Z}
            ${this._supportsFullscreen()?re`<ha-icon-button
                    class="control"
                    .label=${this._localize(this._fullscreen?"ui.components.camera-player.exit_fullscreen":"ui.components.camera-player.fullscreen")}
                    .path=${this._fullscreen?Cs:Ts}
                    @click=${this._toggleFullscreen}
                  ></ha-icon-button>`:Z}
          </div>
        </div>
      </div>
    `}_renderMinimap(){let{width:e,height:i}=this._zoomViewport.picture;if(!e||!i)return Z;let n=Math.max(e,i),a=Fr(this._zoom,this._zoomViewport);return re`<div
      class=${$e({minimap:!0,gesture:this._gesture})}
      style=${bt({width:`${$r*e/n}px`,height:`${$r*i/n}px`})}
      aria-hidden="true"
    >
      <div
        class="area"
        style=${bt({left:`${a.x*100}%`,top:`${a.y*100}%`,width:`${a.width*100}%`,height:`${a.height*100}%`})}
      ></div>
    </div>`}_releaseWakeLock(){this._wakeLockRequest++,this._wakeLock?.release(),this._wakeLock=void 0}_scheduleHideControls(){clearTimeout(this._controlsTimeout),this._controlsTimeout=window.setTimeout(()=>{if(this._controlsTimeout=void 0,this._lastInput==="mouse"&&this._overlay?.querySelector(".control:hover, ha-camera-stream-badge:hover")||this._hasKeyboardFocus()){this._scheduleHideControls();return}this._controlsVisible=!1},Fs)}_hasKeyboardFocus(){return!!(this._lastInput==="keyboard"&&this.shadowRoot&&ut(this.shadowRoot)?.matches(":focus-visible"))}_hideControls(){clearTimeout(this._controlsTimeout),this._controlsTimeout=void 0,this._controlsVisible=!1}_statusChanged(e){let i=this._status;this._status=e.detail,(e.detail.inApp||e.detail.unavailable)&&(this._zoom=Fe),(i.connecting!==e.detail.connecting||i.unavailable!==e.detail.unavailable||i.disconnected!==e.detail.disconnected)&&this._showControls(),(i.connecting!==e.detail.connecting||i.type!==e.detail.type)&&this._updateVideo()}_capabilitiesChanged(e){this._capabilities=e.detail.capabilities}_aspectRatio(){if(this._pictureSize)return this._pictureSize.width/this._pictureSize.height;let e=this.stateObj&&this._storedAspectRatios?.[this.stateObj.entity_id];return e||(this._posterSize?this._posterSize.width/this._posterSize.height:Vs)}_posterSizeChanged(e){this._posterSize=e.detail.size}_streamInfo(){return{status:this._status,supportedTypes:this._capabilities?.frontend_stream_types}}_showStreamInfo(){Ir(this,{subscribe:this._subscribeStreamInfo})}async _updateVideo(){let e=++this._videoRequest;await Ze(),e===this._videoRequest&&(this._video=this._stream?.videoElement,this._updatePictureSize(),await this.updateComplete,this._status.connecting||this._ensurePlaying())}async _ensurePlaying(){let e=this._video;if(!(!e||!e.paused||!e.srcObject&&!e.currentSrc))try{await e.play()}catch(i){i instanceof DOMException&&i.name==="NotAllowedError"&&(this._muted=!0,e.muted=!0,await e.play().catch(()=>{e===this._video&&(this._paused=!0)}))}}_bindVideo(e){if(!e){this._pictureInPicture=!1,this._paused=!1;return}for(let i of["play","pause","emptied"])e.addEventListener(i,this._updatePaused);e.addEventListener("resize",this._updatePictureSize),this._paused=!1,e.addEventListener("enterpictureinpicture",this._pictureInPictureChanged),e.addEventListener("leavepictureinpicture",this._pictureInPictureChanged),this._pictureInPicture=!1}_unbindVideo(e){for(let i of["play","pause","emptied"])e?.removeEventListener(i,this._updatePaused);e?.removeEventListener("resize",this._updatePictureSize),e?.removeEventListener("enterpictureinpicture",this._pictureInPictureChanged),e?.removeEventListener("leavepictureinpicture",this._pictureInPictureChanged)}_toggleMute(){this._muted=!this._muted,this._muted||this._ensurePlaying()}_supportsPictureInPicture(){return!!(this._video&&document.pictureInPictureEnabled&&!this._video.disablePictureInPicture)}async _togglePictureInPicture(){try{this._pictureInPicture?await document.exitPictureInPicture():await this._stream?.requestPictureInPicture()}catch{}}_supportsFullscreen(){let e=this._video;return document.fullscreenEnabled||"webkitFullscreenEnabled"in document&&!!document.webkitFullscreenEnabled||!!e?.webkitSupportsFullscreen}_resumeAfterEnteringFullscreen(){le&&this._playingBeforeFullscreen&&this._paused&&document.visibilityState==="visible"&&Wt()&&(this._playingBeforeFullscreen=!1,this._ensurePlaying())}async _toggleFullscreen(){let e=this._player;if(e)try{if(this._fullscreen){document.exitFullscreen?await document.exitFullscreen():"webkitExitFullscreen"in document&&document.webkitExitFullscreen();return}this._playingBeforeFullscreen=!!(this._video&&!this._video.paused),Ji(),e.requestFullscreen?await e.requestFullscreen():"webkitRequestFullscreen"in e?e.webkitRequestFullscreen():this._video?.webkitEnterFullscreen?.()}catch{Xi()}}_storeAspectRatio(e){let i=this.stateObj?.entity_id;!i||this._storedAspectRatios?.[i]===e||(this._storedAspectRatios={...this._storedAspectRatios,[i]:e})}_measureViewport(){let e=this._viewport.getBoundingClientRect();return this._zoomViewport=ri({width:e.width,height:e.height},this._stream?.pictureSize??this._pictureSize??this._posterSize),{rect:e,viewport:this._zoomViewport}}_canZoom(){return!this._status.inApp&&!this._status.unavailable}_resetZoom(){this._zoom=Fe}_wheel(e){if(!this._viewport||!this._canZoom())return;if(!e.ctrlKey&&!e.metaKey){this._showWheelHint();return}e.preventDefault(),this._hideWheelHint();let{rect:i,viewport:n}=this._measureViewport(),a=e.deltaMode===WheelEvent.DOM_DELTA_LINE?e.deltaY*33:e.deltaY,s=Math.max(-100,Math.min(100,a));this._zoom=gt(this._zoom,this._zoom.scale*Math.exp(-s*Ns),{x:e.clientX-i.left,y:e.clientY-i.top},n)}_showWheelHint(){this._wheelHint=!0,clearTimeout(this._wheelHintTimeout),this._wheelHintTimeout=window.setTimeout(()=>{this._wheelHint=!1},$s)}_hideWheelHint(){clearTimeout(this._wheelHintTimeout),this._wheelHint=!1}_preventDrag(e){e.preventDefault()}_doubleClick(e){if(!this._viewport||!this._canZoom())return;if(ye(this._zoom)){this._resetZoom();return}let{rect:i,viewport:n}=this._measureViewport();this._zoom=gt(this._zoom,2,{x:e.clientX-i.left,y:e.clientY-i.top},n)}_pointerDown(e){this._status.inApp||e.pointerType==="mouse"&&e.button!==0||(this._pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,startTime:e.timeStamp,type:e.pointerType}),e.currentTarget.setPointerCapture(e.pointerId),this._pointers.size>1&&(this._multiPointer=!0),(this._multiPointer||ye(this._zoom))&&(this._gesture=!0))}_pointerMove(e){e.pointerType==="mouse"&&!this._pointers.size&&(this._hasKeyboardFocus()||(this._lastInput="mouse"),this._showControls());let i=this._pointers.get(e.pointerId);if(!i||!this._viewport||!this._canZoom())return;let{rect:n,viewport:a}=this._measureViewport();if(this._pointers.size===2){let[c,d]=[...this._pointers.values()],p=Math.hypot(c.x-d.x,c.y-d.y),h={x:(c.x+d.x)/2,y:(c.y+d.y)/2};i.x=e.clientX,i.y=e.clientY;let u=Math.hypot(c.x-d.x,c.y-d.y),_={x:(c.x+d.x)/2,y:(c.y+d.y)/2};if(!p)return;let k=gt(this._zoom,this._zoom.scale*u/p,{x:h.x-n.left,y:h.y-n.top},a);this._zoom=ni(k,_.x-h.x,_.y-h.y,a);return}let s=e.clientX-i.x,l=e.clientY-i.y;i.x=e.clientX,i.y=e.clientY,this._pointers.size===1&&ye(this._zoom)&&(this._zoom=ni(this._zoom,s,l,a))}_pointerUp(e){let i=this._pointers.get(e.pointerId),n=this._multiPointer;this._pointerCancel(e),!(!i||n||!(Math.hypot(e.clientX-i.startX,e.clientY-i.startY)<Hs&&e.timeStamp-i.startTime<zs))&&(i.type!=="mouse"&&this._controlsVisible?this._hideControls():this._showControls())}_pointerCancel(e){this._pointers.delete(e.pointerId),this._pointers.size||(this._gesture=!1,this._multiPointer=!1)}_pointerLeave(e){e.pointerType==="mouse"&&!this._pointers.size&&!this._hasKeyboardFocus()&&this._hideControls()}};y.styles=Is`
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
  `,o([N(),F()],y.prototype,"_localize",2),o([yt({attribute:!1})],y.prototype,"stateObj",2),o([yt({type:Boolean,attribute:"allow-exoplayer"})],y.prototype,"allowExoPlayer",2),o([yt({type:Boolean,attribute:"keep-awake"})],y.prototype,"keepAwake",2),o([yt({type:Boolean,reflect:!0})],y.prototype,"fill",2),o([N()],y.prototype,"_status",2),o([N()],y.prototype,"_capabilities",2),o([N()],y.prototype,"_video",2),o([N()],y.prototype,"_muted",2),o([N()],y.prototype,"_controlsVisible",2),o([N()],y.prototype,"_zoom",2),o([N()],y.prototype,"_pictureSize",2),o([N()],y.prototype,"_posterSize",2),o([Ar({key:"cameraAspectRatios",state:!0,subscribe:!1})],y.prototype,"_storedAspectRatios",2),o([N()],y.prototype,"_gesture",2),o([N()],y.prototype,"_fullscreen",2),o([N()],y.prototype,"_pictureInPicture",2),o([N()],y.prototype,"_wheelHint",2),o([N()],y.prototype,"_paused",2),o([_t("ha-camera-stream")],y.prototype,"_stream",2),o([_t(".player")],y.prototype,"_player",2),o([_t(".viewport")],y.prototype,"_viewport",2),o([_t(".overlay")],y.prototype,"_overlay",2),y=o([Ps("ha-camera-player")],y);import Hr from"@home-assistant/webawesome/dist/components/tooltip/tooltip.js";import{css as Us}from"lit";import{customElement as Ws,property as zr}from"lit/decorators.js";var He=class extends Hr{constructor(){super(...arguments);this.showDelay=350;this.hideDelay=150}static get styles(){return[Hr.styles,Us`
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
      `]}};o([zr({attribute:"show-delay",type:Number})],He.prototype,"showDelay",2),o([zr({attribute:"hide-delay",type:Number})],He.prototype,"hideDelay",2),He=o([Ws("ha-tooltip")],He);var Nr=["microphone_denied","server_unavailable","signaling_failed","connection_failed","timeout","interrupted","unsupported_stream_type","unknown"];var Vr=t=>!!t?.config.webrtc?.hasCameraMicrophoneStream,Ur=t=>Nr.includes(t),Wr=async(t,r)=>{let{session_id:e}=await t.sendMessage({type:"webrtc/stream/start",payload:{stream_type:"microphone",entity_id:r}});return e},oi=(t,r)=>t.fireMessage({type:"webrtc/stream/stop",payload:{session_id:r}}),Br=t=>{let r=e=>t(e.detail);return window.addEventListener("webrtc-stream-stopped",r),()=>window.removeEventListener("webrtc-stream-stopped",r)};var Js="calc(var(--ha-space-4) * 2 + 40px)",H=class extends Gs{constructor(){super(...arguments);this._attached=!1;this._microphoneState="off";this._supportsTwoWayAudio=!1;this._appMicrophoneRequest=0;this._appStreamStopped=e=>{e.session_id===this._appMicrophoneSession&&(this._clearAppMicrophoneSession(),this._microphoneState="off",e.code!=="interrupted"&&me(this,{message:this._appErrorMessage(e)}))}}connectedCallback(){super.connectedCallback(),this._attached=!0}disconnectedCallback(){super.disconnectedCallback(),this._attached=!1,this._stopMicrophoneMeter(),this._resetMicrophone()}willUpdate(e){super.willUpdate(e);let i=e.get("stateObj");i&&i.entity_id!==this.stateObj?.entity_id&&this._resetMicrophone()}_resetMicrophone(){this._stopAppMicrophone(),this._microphoneState="off"}updated(e){if(super.updated(e),e.has("_supportsTwoWayAudio")&&m(this,"camera-controls-height-changed",{height:this._supportsTwoWayAudio?Js:void 0}),e.has("_microphoneState")){this._stopMicrophoneMeter();let i=this._cameraStream?.microphoneTrack;this._microphoneState==="on"&&i&&(this._stopAudioLevel=gr(i,n=>{this._microphoneMeter?.style.setProperty("--microphone-level",String(n))}))}}_stopMicrophoneMeter(){this._stopAudioLevel?.(),this._stopAudioLevel=void 0,this._microphoneMeter?.style.removeProperty("--microphone-level")}render(){return!this._attached||!this.stateObj?vt:_e`
      <ha-camera-player
        .stateObj=${this.stateObj}
        allow-exoplayer
        keep-awake
        ?fill=${this._dialogMode==="bottom-sheet"}
        @microphone-changed=${this._microphoneChanged}
        @stream-type-changed=${this._streamTypeChanged}
        @camera-capabilities-changed=${this._capabilitiesChanged}
      ></ha-camera-player>
      ${this._supportsTwoWayAudio?this._renderMicrophoneButton():vt}
    `}get _useAppMicrophone(){return!window.isSecureContext&&Vr(this._config?.auth.external)}_microphoneDisabledReason(){if(!window.isSecureContext&&!this._useAppMicrophone)return this._localize("ui.dialogs.more_info_control.camera.microphone_not_secure");if(this._streamType!==P)return this._localize("ui.dialogs.more_info_control.camera.microphone_webrtc_only");if(this._microphoneState==="denied")return this._localize("ui.dialogs.more_info_control.camera.microphone_denied")}_renderMicrophoneButton(){let e=this._microphoneDisabledReason(),i=this._microphoneState==="on"||this._microphoneState==="connecting",n=!i&&(e!==void 0||this.stateObj.state===Q),a=_e`
      <ha-button
        .appearance=${i?"accent":"filled"}
        .disabled=${n}
        @click=${this._toggleMicrophone}
      >
        ${this._microphoneState==="connecting"?_e`<ha-spinner slot="start" size="tiny"></ha-spinner>`:_e`<ha-svg-icon
                slot="start"
                .path=${i?Bs:js}
              ></ha-svg-icon>`}
        ${this._localize(`ui.dialogs.more_info_control.camera.${i?"stop_talking":"start_talking"}`)}
      </ha-button>
    `;return _e`
      <div class="buttons">
        <div
          id="microphone-button"
          class="microphone-meter"
          tabindex=${Zs(n&&e?"0":void 0)}
        >
          ${this._microphoneState==="on"?_e`<span class="microphone-waves"></span>`:vt}
          ${a}
        </div>
        ${n&&e?_e`<ha-tooltip for="microphone-button"
                >${e}</ha-tooltip
              >`:vt}
      </div>
    `}_toggleMicrophone(){if(this._useAppMicrophone){this._toggleAppMicrophone();return}this._cameraStream?.toggleMicrophone()}async _toggleAppMicrophone(){if(this._appMicrophoneSession||this._microphoneState==="connecting"){this._stopAppMicrophone();return}let e=++this._appMicrophoneRequest;this._microphoneState="connecting";try{let i=await Wr(this._config.auth.external,this.stateObj.entity_id);if(e!==this._appMicrophoneRequest){oi(this._config.auth.external,i);return}this._appMicrophoneSession=i,this._unsubAppStreamStopped=Br(this._appStreamStopped),this._microphoneState="on"}catch(i){if(e!==this._appMicrophoneRequest)return;this._microphoneState="off",me(this,{message:this._appErrorMessage(i)})}}_appErrorMessage({code:e,message:i}){return e==="unknown"||!Ur(e)?this._localize("ui.dialogs.more_info_control.camera.app_microphone_error.unknown",{message:i}):this._localize(`ui.dialogs.more_info_control.camera.app_microphone_error.${e}`)}_stopAppMicrophone(){this._appMicrophoneRequest++,this._appMicrophoneSession&&(oi(this._config.auth.external,this._appMicrophoneSession),this._clearAppMicrophoneSession()),this._useAppMicrophone&&(this._microphoneState="off")}_clearAppMicrophoneSession(){this._appMicrophoneSession=void 0,this._unsubAppStreamStopped?.(),this._unsubAppStreamStopped=void 0}_streamTypeChanged(e){this._streamType=e.detail.type,e.detail.type!==P&&!this._useAppMicrophone&&(this._microphoneState="off")}_capabilitiesChanged(e){this._supportsTwoWayAudio=e.detail.capabilities?.two_way_audio??!1}_microphoneChanged(e){this._useAppMicrophone||(this._microphoneState=e.detail.state)}};H.styles=qs`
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
  `,o([be(),F()],H.prototype,"_localize",2),o([be(),E({context:X,subscribe:!0})],H.prototype,"_config",2),o([Ks({attribute:!1})],H.prototype,"stateObj",2),o([be()],H.prototype,"_attached",2),o([be(),E({context:ei,subscribe:!0})],H.prototype,"_dialogMode",2),o([be()],H.prototype,"_microphoneState",2),o([be()],H.prototype,"_streamType",2),o([be()],H.prototype,"_supportsTwoWayAudio",2),o([jr("ha-camera-player")],H.prototype,"_cameraStream",2),o([jr(".microphone-meter")],H.prototype,"_microphoneMeter",2),H=o([Ys("more-info-camera")],H);import"@home-assistant/webawesome/dist/components/divider/divider.js";import{mdiBackupRestore as Wl,mdiChartBoxOutline as Bl,mdiClose as jl,mdiCodeBraces as ql,mdiCogOutline as Gl,mdiContentDuplicate as Yl,mdiDevices as Kl,mdiDotsVertical as Yn,mdiDownload as Zl,mdiInformationOutline as Jl,mdiLinkVariant as Xl,mdiPencil as Ql,mdiPencilOff as ec,mdiPencilOutline as tc,mdiPlusBoxMultipleOutline as Kn,mdiTransitConnectionVariant as ic}from"@mdi/js";import{css as rc,html as w,LitElement as nc,nothing as U}from"lit";import{customElement as oc,property as Zn,query as Jn,state as W}from"lit/decorators.js";import{cache as ac}from"lit/directives/cache.js";import{classMap as Xn}from"lit/directives/class-map.js";import{keyed as sc}from"lit/directives/keyed.js";import{styleMap as lc}from"lit/directives/style-map.js";import{noChange as Xs}from"lit";import{Directive as Qs,directive as el,PartType as tl}from"lit/directive.js";var et=el(class extends Qs{constructor(t){if(super(t),t.type!==tl.CHILD)throw new Error("dynamicElementDirective can only be used in content bindings")}update(t,[r,e]){return this._element&&this._element.localName===r?(e&&Object.entries(e).forEach(([i,n])=>{this._element[i]=n}),Xs):this.render(r,e)}render(t,r){return this._element=document.createElement(t),r&&Object.entries(r).forEach(([e,i])=>{this._element[e]=i}),this._element}});var A=window;var ai=t=>t.stopPropagation();var I=t=>t.substring(0,t.indexOf("."));function Et(t="en",r){return r[t]&&r[t].isRTL||!1}var qr=t=>t.name?.trim();import il from"memoize-one";function Gr(t){let r=new Set,e=new Set;for(let i of t)e.has(i)?r.add(i):e.add(i);return r}var wt=t=>{let r=t.name_by_user||t.name;return r!=null?String(r).trim():void 0};var wf=il(t=>{let r=Object.values(t).map(e=>wt(e)).filter(e=>e!==void 0);return Gr(r)});var Yr=t=>t.name?.trim();var Kr=t=>t.slice(t.indexOf(".")+1);var Zr=(t,r)=>r.friendly_name===void 0?Kr(t).replace(/_/g," "):(r.friendly_name??"").toString(),Jr=t=>Zr(t.entity_id,t.attributes);var Xr=(t,r)=>{if(t.area_id)return t.area_id;if(t.parent_device_id)return r[t.parent_device_id]?.area_id??void 0};var Qr=(t,r,e,i,n)=>{let a=r[t.entity_id];return a?si(a,r,e,i,n):{entity:null,device:null,parentDevice:null,area:null,floor:null}};var si=(t,r,e,i,n)=>{let a=r[t.entity_id],s=t?.device_id,l=s?e[s]:void 0,c=l?.parent_device_id?e[l.parent_device_id]:void 0,d=t?.area_id||(l?Xr(l,e):void 0),p=d?i[d]:void 0,h=p?.floor_id,u=h?n[h]:void 0;return{entity:a,device:l||null,parentDevice:c||null,area:p||null,floor:u||null}};var rl=t=>(t.name??("original_name"in t&&t.original_name!=null?String(t.original_name):void 0))||void 0,ci=(t,r,e)=>{let{device:i,parentDevice:n,area:a,floor:s}=si(t,r.entities,r.devices,r.areas,r.floors),l=rl(t),c=e?.followContext??!0,d=!c||t.next_name_part==="device"||!l?i:null,p=!c||t.next_name_part==="device"&&i?.next_name_part==="parent_device"?n:null;return{entity:l,device:d?wt(d):void 0,parent_device:p?wt(p):void 0,area:a?qr(a):void 0,floor:s?Yr(s):void 0}},xt=(t,r,e)=>{let i=r.entities[t.entity_id];return i?ci(i,r,e):{entity:Jr(t)}};var en={},di=[];var tn;var nl=async(t,r)=>{if(!(t in en))return!0;let e=await en[t].element;return e&&e.closeDialog?e.closeDialog(r)!==!1:!0};var rn=()=>{if(tn){let{pathname:t,search:r}=A.location;tn={pathname:t,search:r}}},nn=async()=>{for(let t=di.length-1;t>=0;t--)if(!(!di[t]||await nl(di[t].dialogTag)))return!1;return!0};var St=()=>A.location.pathname;var ol=500,an=()=>A.history.state,sn=t=>{A.history.replaceState({...A.history.state,...t},"")},pi=t=>{A.history.replaceState(A.history.state,"",t),rn(),dn()};var ln=async t=>{let{history:r}=A;return!r.state?.dialog||Date.now()-t>=ol?!0:await nn()?(await new Promise(i=>{setTimeout(i)}),ln(t)):(console.warn("Navigation blocked, because dialog refused to close"),!1)},al=new Set;var sl=()=>[...al].filter(t=>t.isDirty()),Tt,mi=0,cn=()=>({path:St(),from:A.history.state?.from});var ll=cn(),dn=()=>{ll=cn()};var cl=()=>{let t=sl();return t.length?(Tt||(Tt=(async()=>{try{for(let r of t)if(!await r.prompt())return!1;return!0}finally{Tt=void 0}})()),Tt):Promise.resolve(!0)},on=(t,r)=>{let e=typeof t=="object"?t:void 0;return r===void 0?e??null:{...e,from:r}},dl=async(t,r)=>{let e=r?.keepDialogs||!1;if(!await(e||ln(Date.now())))return!1;let n=r?.replace||!1,{history:a}=A;if(n&&e)a.replaceState(a.state,"",t);else if(n){let{root:s,from:l}=a.state??{},c=s?{root:!0}:r?.data;a.replaceState(on(c,l),"",t)}else a.pushState(on(r?.data,St()),"",t);return dn(),m(A,"location-changed",{replace:n}),mi+=1,!0},ui=async(t,r)=>{if(t!==St()){let e=mi;if(!await cl()||mi!==e)return!1}return dl(t,r)};var mn=["info","history","settings","related","add_to","details"],hi=t=>t!==void 0&&mn.includes(t);var pn="more-info-entity-id",un="more-info-view",hn=t=>{let r=typeof t=="string"?new URLSearchParams(t):t instanceof URLSearchParams?t:new URLSearchParams(t),e=r.get(pn)||void 0,i=r.get(un)||void 0;return{entityId:e,view:hi(i)?i:void 0}},fn=(t,r)=>{let e=new URL(t,window.location.origin);return e.searchParams.set(pn,r.entityId),e.searchParams.set(un,r.view),`${e.pathname}${e.search}${e.hash}`};import{mdiChevronLeft as ml,mdiChevronRight as pl}from"@mdi/js";import{html as ul,LitElement as gn}from"lit";import{customElement as hl,property as ze,state as yn}from"lit/decorators.js";var q=class extends gn{constructor(){super(...arguments);this.disabled=!1;this._icon=A.document.dir==="rtl"?pl:ml}render(){return ul`
      <ha-icon-button
        .disabled=${this.disabled}
        .label=${this.label||this._localize("ui.common.back")||"Back"}
        .path=${this._icon}
        .href=${this.href}
        .target=${this.target}
        .rel=${this.rel}
        .download=${this.download}
      ></ha-icon-button>
    `}};q.shadowRootOptions={...gn.shadowRootOptions,delegatesFocus:!0},o([ze({type:Boolean})],q.prototype,"disabled",2),o([ze()],q.prototype,"label",2),o([ze()],q.prototype,"href",2),o([ze()],q.prototype,"target",2),o([ze()],q.prototype,"rel",2),o([ze()],q.prototype,"download",2),o([yn()],q.prototype,"_icon",2),o([yn(),F()],q.prototype,"_localize",2),q=o([hl("ha-icon-button-prev")],q);import{createCollection as kg}from"home-assistant-js-websocket";import En from"memoize-one";import vn from"memoize-one";var _n="(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])",Ct=`(?:${_n}\\.){3}${_n}`,T="[0-9a-fA-F]{1,4}",ve=`(?:${T}:${T}|${Ct})`,fi=`(?:${[`(?:${T}:){6}${ve}`,`::(?:${T}:){5}${ve}`,`(?:${T})?::(?:${T}:){4}${ve}`,`(?:(?:${T}:){0,1}${T})?::(?:${T}:){3}${ve}`,`(?:(?:${T}:){0,2}${T})?::(?:${T}:){2}${ve}`,`(?:(?:${T}:){0,3}${T})?::${T}:${ve}`,`(?:(?:${T}:){0,4}${T})?::${ve}`,`(?:(?:${T}:){0,5}${T})?::${T}`,`(?:(?:${T}:){0,6}${T})?::`].join("|")})`,fl="(?:3[0-2]|[12]?[0-9])",gl="(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])",hg=`${Ct}|${fi}`,fg=`${Ct}(?:/${fl})?|${fi}(?:/${gl})?`,bn=t=>new RegExp(`^(?:${t})$`),gg=bn(Ct),yg=bn(fi);var wg=vn(t=>new Intl.Collator(t,{numeric:!0})),xg=vn(t=>new Intl.Collator(t,{sensitivity:"accent",numeric:!0}));var wn=(t,r)=>t({type:"config/entity_registry/get",entity_id:r});var xn=(t,r,e)=>t({type:"config/entity_registry/update",entity_id:r,...e});var Og=En(t=>{let r={};for(let e of t)r[e.entity_id]=e;return r}),Pg=En(t=>{let r={};for(let e of t)r[e.id]=e;return r});import{provide as _l}from"@lit/context";import bl from"deep-clone-simple";import{state as vl}from"lit/decorators.js";var Ee=(t,r,e)=>{if(t===r)return!0;if(t&&r&&typeof t=="object"&&typeof r=="object"){if(t.constructor!==r.constructor)return!1;let i,n;if(Array.isArray(t)){if(n=t.length,n!==r.length)return!1;for(i=n;i--!==0;)if(!Ee(t[i],r[i],e))return!1;return!0}if(t instanceof Map&&r instanceof Map){if(t.size!==r.size)return!1;for(i of t.entries())if(!r.has(i[0]))return!1;for(i of t.entries())if(!Ee(i[1],r.get(i[0]),e))return!1;return!0}if(t instanceof Set&&r instanceof Set){if(t.size!==r.size)return!1;for(i of t.entries())if(!r.has(i[0]))return!1;return!0}if(ArrayBuffer.isView(t)&&ArrayBuffer.isView(r)){if(n=t.length,n!==r.length)return!1;for(i=n;i--!==0;)if(t[i]!==r[i])return!1;return!0}if(t.constructor===RegExp)return t.source===r.source&&t.flags===r.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===r.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===r.toString();let a=Object.keys(t),s=Object.keys(r);if(n=a.length,n!==s.length)return!1;if(e?.compareKeyOrder){for(i=n;i--!==0;)if(a[i]!==s[i])return!1}for(i=n;i--!==0;)if(!Object.prototype.hasOwnProperty.call(r,a[i]))return!1;for(i=n;i--!==0;){let l=a[i];if(!Ee(t[l],r[l],e))return!1}if(e?.compareSymbols){let l=Object.getOwnPropertySymbols(t),c=Object.getOwnPropertySymbols(r);if(l.length!==c.length)return!1;for(let d of l)if(!Object.prototype.hasOwnProperty.call(r,d)||!Ee(t[d],r[d],e))return!1}return!0}return t!==t&&r!==r};var Sn=(t,r)=>{if(t===r)return!0;if(t&&r&&typeof t=="object"&&typeof r=="object"){if(t.constructor!==r.constructor)return!1;let e,i;if(Array.isArray(t)){if(i=t.length,i!==r.length)return!1;for(e=i;e--!==0;)if(t[e]!==r[e])return!1;return!0}if(t instanceof Map&&r instanceof Map){if(t.size!==r.size)return!1;for(e of t.entries())if(!r.has(e[0]))return!1;for(e of t.entries())if(e[1]!==r.get(e[0]))return!1;return!0}if(t instanceof Set&&r instanceof Set){if(t.size!==r.size)return!1;for(e of t.entries())if(!r.has(e[0]))return!1;return!0}if(ArrayBuffer.isView(t)&&ArrayBuffer.isView(r)){if(i=t.length,i!==r.length)return!1;for(e=i;e--!==0;)if(t[e]!==r[e])return!1;return!0}if(t.constructor===RegExp)return t.source===r.source&&t.flags===r.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===r.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===r.toString();let n=Object.keys(t);if(i=n.length,i!==Object.keys(r).length)return!1;for(e=i;e--!==0;)if(!Object.prototype.hasOwnProperty.call(r,n[e]))return!1;for(e=i;e--!==0;){let a=n[e];if(t[a]!==r[a])return!1}return!0}return t!==t&&r!==r};import{createContext as yl}from"@lit/context";var gi="__default__",Tn=yl("dirtyState");var Mt=new Map,yi=()=>{let t=Array.from(Mt.values()).some(Boolean);t!==window.isDirtyState&&(window.isDirtyState=t,m(window,"dirty-state-changed",{isDirty:t}))},Cn=()=>t=>{class r extends t{constructor(){super(...arguments);this._dirtySlices=new Map;this._dirtyCompareFn=Ee;this._dirtyCloneFn=n=>n;this._dirtyStateContext=this._buildContextValue()}_normalizeEffective(n){return this._effectiveNormalize?this._effectiveNormalize(n):n}_buildContextValue(){let n=Array.from(this._dirtySlices.values());return{isDirty:n.some(({initial:a,current:s})=>!this._dirtyCompareFn(a,s)),isEffectiveDirty:n.some(({normalizedInitial:a,current:s})=>!this._dirtyCompareFn(a,this._normalizeEffective(s))),setState:(a,s)=>{this._writeSlice(s,a)},markClean:()=>{this._markDirtyStateClean()}}}_publishContext(){this._dirtyStateContext=this._buildContextValue()}get _blocksReload(){return this.isDirtyState}connectedCallback(){super.connectedCallback(),Mt.set(this,this._blocksReload),yi()}updated(n){super.updated(n),this.isConnected&&(Mt.set(this,this._blocksReload),yi())}disconnectedCallback(){Mt.delete(this),yi(),super.disconnectedCallback()}_writeSlice(n,a){let s=this._dirtySlices.get(n);if(!s){let l=this._dirtyCloneFn(a);this._dirtySlices.set(n,{initial:l,current:a,normalizedInitial:this._normalizeEffective(l)}),this._publishContext();return}this._dirtyCompareFn(s.current,a)||(s.current=a,this._publishContext())}_initDirtyTracking(n,a,s){switch(this._effectiveNormalize=s,n.type){case"deep":{let l={compareKeyOrder:n.compareKeyOrder};this._dirtyCompareFn=(c,d)=>Ee(c,d,l),this._dirtyCloneFn=c=>bl(c);break}case"shallow":this._dirtyCompareFn=(l,c)=>Sn(l,c),this._dirtyCloneFn=l=>l;break;default:this._dirtyCompareFn=n.compare,this._dirtyCloneFn=l=>l}if(this._dirtySlices.clear(),a!==void 0){let l=this._dirtyCloneFn(a);this._dirtySlices.set(gi,{initial:l,current:a,normalizedInitial:this._normalizeEffective(l)})}this._publishContext()}_updateDirtyState(n){this._writeSlice(gi,n)}_markDirtyStateClean(){for(let n of this._dirtySlices.values())n.initial=this._dirtyCloneFn(n.current),n.normalizedInitial=this._normalizeEffective(n.initial);this._publishContext()}_discardDirtyStateChanges(){for(let n of this._dirtySlices.values())n.current=this._dirtyCloneFn(n.initial);this._publishContext()}get isDirtyState(){return this._dirtyStateContext.isDirty}get isEffectiveDirtyState(){return this._dirtyStateContext.isEffectiveDirty}}return o([_l({context:Tn}),vl()],r.prototype,"_dirtyStateContext",2),r};var Ne=t=>I(t.entity_id);var Mn=t=>{let r=t.attributes.entity_id||[],e=[...new Set(r.map(i=>I(i)))];return e.length===1?e[0]:void 0},Dn=(t,r)=>{let e=r?.capabilities?.group_entities??t.attributes.group_entities??t.attributes.entity_id;return Array.isArray(e)?e:void 0};import V from"memoize-one";import{timeZonesNames as wl}from"@vvo/tzdb";var xl=t=>!!t&&(t==="UTC"||t==="Etc/UTC"||wl.includes(t)),kn=[globalThis.__haNativeTimeZone,Intl.DateTimeFormat?.().resolvedOptions?.().timeZone].find(xl);var Sl=kn??"UTC",v=(t,r)=>t==="local"&&kn?Sl:r;var uy=V((t,r)=>new Intl.DateTimeFormat(t.language,{weekday:"long",month:"long",day:"numeric",timeZone:v(t.time_zone,r)}));var hy=V((t,r)=>new Intl.DateTimeFormat(t.language,{year:"numeric",month:"long",day:"numeric",timeZone:v(t.time_zone,r)}));var fy=V((t,r)=>new Intl.DateTimeFormat(t.language,{year:"numeric",month:"short",day:"numeric",timeZone:v(t.time_zone,r)}));var gy=V((t,r)=>{let e=t.date_format==="system"?void 0:t.language;return t.date_format==="language"||t.date_format==="system"?new Intl.DateTimeFormat(e,{year:"numeric",month:"numeric",day:"numeric",timeZone:v(t.time_zone,r)}):new Intl.DateTimeFormat(e,{year:"numeric",month:"numeric",day:"numeric",timeZone:v(t.time_zone,r)})});var yy=V((t,r)=>new Intl.DateTimeFormat(t.language,{day:"numeric",month:"short",timeZone:v(t.time_zone,r)}));var _y=V((t,r)=>new Intl.DateTimeFormat(t.language,{month:"long",year:"numeric",timeZone:v(t.time_zone,r)}));var by=V((t,r)=>new Intl.DateTimeFormat(t.language,{month:"long",timeZone:v(t.time_zone,r)}));var vy=V((t,r)=>new Intl.DateTimeFormat(t.language,{month:"short",timeZone:v(t.time_zone,r)}));var Ey=V((t,r)=>new Intl.DateTimeFormat(t.language,{year:"numeric",timeZone:v(t.time_zone,r)}));var wy=V((t,r)=>new Intl.DateTimeFormat(t.language,{weekday:"long",timeZone:v(t.time_zone,r)}));var xy=V((t,r)=>new Intl.DateTimeFormat(t.language,{weekday:"short",timeZone:v(t.time_zone,r)}));var Sy=V((t,r)=>new Intl.DateTimeFormat(t.language,{weekday:"short",month:"short",day:"numeric",timeZone:v(t.time_zone,r)}));var Ty=V((t,r)=>new Intl.DateTimeFormat(t.language,{weekday:"short",month:"short",day:"numeric",year:"numeric",timeZone:v(t.time_zone,r)}));var Cy=V(t=>new Intl.DateTimeFormat(t,{month:"long",year:"numeric",timeZone:"UTC"}));import Ve from"memoize-one";import tt from"memoize-one";import Tl from"memoize-one";var D=Tl(t=>{if(t.time_format==="language"||t.time_format==="system"){let r=t.time_format==="language"?t.language:void 0;return new Date("January 1, 2023 22:00:00").toLocaleString(r).includes("10")}return t.time_format==="12"});var Py=tt((t,r)=>new Intl.DateTimeFormat(t.language,{hour:"numeric",minute:"2-digit",hourCycle:D(t)?"h12":"h23",timeZone:v(t.time_zone,r)}));var Fy=tt((t,r)=>new Intl.DateTimeFormat(t.language,{hour:D(t)?"numeric":"2-digit",minute:"2-digit",second:"2-digit",hourCycle:D(t)?"h12":"h23",timeZone:v(t.time_zone,r)}));var $y=tt((t,r)=>new Intl.DateTimeFormat(t.language,{hour:D(t)?"numeric":"2-digit",minute:"2-digit",second:"2-digit",fractionalSecondDigits:3,hourCycle:D(t)?"h12":"h23",timeZone:v(t.time_zone,r)}));var Hy=tt((t,r)=>new Intl.DateTimeFormat(t.language,{weekday:"long",hour:D(t)?"numeric":"2-digit",minute:"2-digit",hourCycle:D(t)?"h12":"h23",timeZone:v(t.time_zone,r)}));var zy=tt((t,r)=>new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"2-digit",hour12:!1,timeZone:v(t.time_zone,r)}));var Gy=Ve((t,r)=>new Intl.DateTimeFormat(t.language,{year:"numeric",month:"long",day:"numeric",hour:D(t)?"numeric":"2-digit",minute:"2-digit",hourCycle:D(t)?"h12":"h23",timeZone:v(t.time_zone,r)}));var Yy=Ve(()=>new Intl.DateTimeFormat(void 0,{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}));var Ky=Ve((t,r)=>new Intl.DateTimeFormat(t.language,{year:"numeric",month:"short",day:"numeric",hour:D(t)?"numeric":"2-digit",minute:"2-digit",hourCycle:D(t)?"h12":"h23",timeZone:v(t.time_zone,r)}));var Zy=Ve((t,r)=>new Intl.DateTimeFormat(t.language,{month:"short",day:"numeric",hour:D(t)?"numeric":"2-digit",minute:"2-digit",hourCycle:D(t)?"h12":"h23",timeZone:v(t.time_zone,r)}));var Jy=Ve((t,r)=>new Intl.DateTimeFormat(t.language,{month:"short",day:"numeric",hour:D(t)?"numeric":"2-digit",minute:"2-digit",second:"2-digit",hourCycle:D(t)?"h12":"h23",timeZone:v(t.time_zone,r)}));var Xy=Ve((t,r)=>new Intl.DateTimeFormat(t.language,{year:"numeric",month:"long",day:"numeric",hour:D(t)?"numeric":"2-digit",minute:"2-digit",second:"2-digit",hourCycle:D(t)?"h12":"h23",timeZone:v(t.time_zone,r)}));import Ue from"memoize-one";var _i=[["days","day"],["hours","hour"],["minutes","minute"],["seconds","second"],["milliseconds","millisecond"]],An=t=>{let r=_i.map(([i])=>Number(t[i]??0)),e=r.some(i=>i<0);if(!r.every(i=>Number.isInteger(i))||e&&r.some(i=>i>0))throw new RangeError("Invalid duration");return e},Ml=(t,r)=>{let e=r.style==="narrow"?"narrow":"long",i=new Intl.ListFormat(t,{type:"unit",style:e}),n=_i.map(([,a])=>new Intl.NumberFormat(t,{style:"unit",unit:a,unitDisplay:e}));return a=>{let s=An(a),l=[];return _i.forEach(([c],d)=>{let p=Math.abs(a[c]??0);(p||r[`${c}Display`]==="always")&&l.push(n[d].format(s&&!l.length?-p:p))}),i.format(l)}},Dl=(t,r)=>{let e=new Intl.ListFormat(t,{type:"unit",style:"short"}),i=new Intl.NumberFormat(t,{style:"unit",unit:"day",unitDisplay:"short"}),n=new Intl.NumberFormat(t,{useGrouping:!1}),a=new Intl.NumberFormat(t,{minimumIntegerDigits:2,maximumFractionDigits:3,useGrouping:!1});return s=>{let l=An(s)?"-":"",c=Math.abs(s.days??0),d=Math.abs(s.hours??0),p=Math.abs(s.minutes??0),h=Math.abs(s.seconds??0)+Math.abs(s.milliseconds??0)/1e3,u=`${a.format(p)}:${a.format(h)}`;return(d||r.hoursDisplay!=="auto")&&(u=`${n.format(d)}:${u}`),c?e.format([l+i.format(c),u]):l+u}},We=(t,r)=>{if("DurationFormat"in Intl){let e=new Intl.DurationFormat(t,r);return i=>e.format(i)}return r.style==="digital"?Dl(t,r):Ml(t,r)},n_=Ue(t=>We(t.language,{style:"long"}));var o_=Ue(t=>We(t.language,{style:"narrow"}));var a_=Ue(t=>We(t.language,{style:"digital",hoursDisplay:"auto"}));var s_=Ue(t=>We(t.language,{style:"narrow",daysDisplay:"always"})),l_=Ue(t=>We(t.language,{style:"narrow",hoursDisplay:"always"})),c_=Ue(t=>We(t.language,{style:"narrow",minutesDisplay:"always"}));var Rn=["absolute_humidity","apparent_power","aqi","area","atmospheric_pressure","battery","blood_glucose_concentration","carbon_dioxide","carbon_monoxide","conductivity","current","data_rate","data_size","distance","duration","energy","energy_distance","energy_storage","frequency","gas","humidity","illuminance","irradiance","moisture","monetary","nitrogen_dioxide","nitrogen_monoxide","nitrous_oxide","ozone","ph","pm1","pm10","pm25","pm4","power","power_factor","precipitation","precipitation_intensity","pressure","radon","reactive_energy","reactive_power","signal_strength","sound_pressure","speed","sulphur_dioxide","temperature","temperature_delta","volatile_organic_compounds","volatile_organic_compounds_parts","voltage","volume","volume_flow_rate","volume_storage","water","weight","wind_direction","wind_speed"];var bi=t=>t!=null&&Rn.includes(t);var Al=["ai_task","button","conversation","event","image","infrared","input_button","notify","radio_frequency","scene","stt","tag","tts","wake_word","datetime"],Rl=new Set(Al);import{getWeekStartByLocale as Y_}from"weekstart";var Ll=["counter","input_number","number"],Il=t=>Ll.includes(t),Ol=t=>"unit_of_measurement"in t||"state_class"in t;var vi=(t,r,e,i=!1)=>i||Il(t)||r!=null&&Ol(r.attributes)||r!=null&&t==="sensor"&&bi(r.attributes.device_class)||e!=null;var Ln=["counter","proximity"];var On=["camera","configurator"],Ei=["scene","automation"],wi=["script"],In=["alarm_control_panel","cover","climate","conversation","fan","humidifier","input_boolean","lawn_mower","light","lock","siren","script","switch","timer","vacuum","valve","water_heater","weather","media_player"],Pn=["camera","update"],we=["alarm_control_panel","automation","calendar","camera","climate","configurator","conversation","counter","cover","date","datetime","fan","group","humidifier","image","input_boolean","input_datetime","lawn_mower","light","lock","media_player","person","remote","script","scene","siren","sun","switch","time","timer","timer_list","update","vacuum","valve","water_heater","weather"],Fn=["input_number","input_select","input_text","number","scene","select","text","update"],$n=["camera","configurator"],Dt=(t,r)=>Ke(t.config,"history")&&!$n.includes(I(r)),kt=(t,r)=>{if(!Ke(t.config,"logbook"))return!1;let e=t.states[r];if(!e)return!1;let i=I(r);return!(Ln.includes(i)||i==="sensor"&&vi(i,e,void 0)||$n.includes(i))},Hn=t=>{let r=I(t.entity_id);if(r==="group"){let e=Mn(t);return e!=null&&e!=="group"&&In.includes(e)}return In.includes(r)};var At=()=>{};import{css as Nl,html as Be,LitElement as Vl,nothing as Gn}from"lit";import{customElement as Ul,property as rt}from"lit/decorators.js";import{css as Fl,html as Vn,LitElement as $l,nothing as xi}from"lit";import{customElement as Hl,property as it,state as zl}from"lit/decorators.js";import Un from"memoize-one";var zn=()=>{};var Nn=t=>{let r=Ne(t);return Pl(r)},Pl=t=>we.includes(t)?t:Fn.includes(t)?"hidden":"default";var J=class extends $l{constructor(){super(...arguments);this._lightMainControl="brightness";this._getEntityMemberIds=Un((e,i,n)=>{if(Ne(e)!=="group")return Dn(e,i)?.filter(a=>!n[a]?.hidden)});this._entitiesSectionConfig=Un((e,i)=>{let n=this.hass,a=e.map(R=>{if(n.entities[R]?.hidden)return null;let O=n.states[R];if(!O)return null;let se=xt(O,n).entity,{area:je,device:Rt}=Qr(O,n.entities,n.devices,n.areas,n.floors),Lt=je?.area_id,It=Rt?.id;return{entityId:R,entityName:se,areaId:Lt,deviceId:It}}).filter(Boolean),l=new Set(a.map(R=>R.entityName)).size===1,d=new Set(a.map(R=>R.areaId)).size===1,h=new Set(a.map(R=>R.deviceId)).size===1,u=[];h||u.push({type:"device"}),(!l||h)&&u.push({type:"entity"});let _=["state"];return d||_.push("area_name"),{type:"grid",cards:a.map(({entityId:R})=>{let oe=[],O={entity_id:R};return(void 0)(n,O)?oe.push({type:"cover-position"}):i==="color"&&(void 0)(n,O)?oe.push({type:"light-color"}):i==="color_temp"&&(void 0)(n,O)?oe.push({type:"light-color-temp"}):(void 0)(n,O)&&oe.push({type:"light-brightness"}),{type:"tile",entity:R,name:u,state_content:_,features_position:"inline",features:oe,grid_options:{columns:12}}})}})}firstUpdated(e){super.firstUpdated(e),this.addEventListener("light-main-control-changed",i=>{this._lightMainControl=i.detail.control})}render(){let e;if(!this.stateObj||!this.hass)return xi;if(this.stateObj.attributes&&"custom_ui_more_info"in this.stateObj.attributes)e=this.stateObj.attributes.custom_ui_more_info;else{let n=Nn(this.stateObj);zn(n),e=n==="hidden"?void 0:`more-info-${n}`}if(!e)return xi;let i=this._getEntityMemberIds(this.stateObj,this.entry,this.hass.entities);return Vn`
      ${et(e,{hass:this.hass,stateObj:this.stateObj,entry:this.entry,editMode:this.editMode,data:this.data})}
      ${i?.length?Vn`
              <hui-section
                .hass=${this.hass}
                .config=${this._entitiesSectionConfig(i,this._lightMainControl)}
              >
              </hui-section>
            `:xi}
    `}};J.styles=Fl`
    hui-section {
      width: 100%;
      display: block;
      margin-top: var(--ha-space-4);
    }
  `,o([it({attribute:!1})],J.prototype,"hass",2),o([it({attribute:!1})],J.prototype,"stateObj",2),o([it({attribute:!1})],J.prototype,"entry",2),o([it({attribute:!1})],J.prototype,"editMode",2),o([it({attribute:!1})],J.prototype,"data",2),o([zl()],J.prototype,"_lightMainControl",2),J=o([Hl("more-info-content")],J);var ne=class extends Vl{render(){let r=this.entityId,e=this.hass.states[r],i=this.hass.entities[r],n=I(r),a=e&&Hn(e),s=a||Pn.includes(n);return Be`
      <div class="container" data-domain=${n}>
        ${e?Gn:Be`<ha-alert alert-type="warning">
                ${this.entry?.disabled_by?this.hass.localize("ui.dialogs.entity_registry.editor.entity_disabled"):this.hass.localize("ui.dialogs.entity_registry.editor.unavailable")}
              </ha-alert>`}
        ${e?.attributes.restored&&i?Be`<ha-alert alert-type="warning">
                ${this.hass.localize("ui.dialogs.more_info_control.restored.no_longer_provided",{integration:i.platform})}
              </ha-alert>`:Gn}
        <div class="content">
          ${On.includes(n)||a?"":Be`
                  <state-card-content
                    in-dialog
                    .stateObj=${e}
                  ></state-card-content>
                `}
          ${we.includes(n)||!Dt(this.hass,r)?"":Be`<ha-more-info-history
                  .hass=${this.hass}
                  .entityId=${this.entityId}
                ></ha-more-info-history>`}
          ${we.includes(n)||!kt(this.hass,r)?"":Be`<ha-more-info-logbook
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
    `}};ne.styles=Nl`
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
  `,o([rt({attribute:!1})],ne.prototype,"hass",2),o([rt({attribute:!1})],ne.prototype,"entityId",2),o([rt({attribute:!1})],ne.prototype,"entry",2),o([rt({attribute:!1})],ne.prototype,"editMode",2),o([rt({attribute:!1})],ne.prototype,"data",2),ne=o([Ul("ha-more-info-info")],ne);var Y="info",cc=["area","parent_device","device","entity"],S=class extends Cn()(ke(nc)){constructor(){super(...arguments);this.large=!1;this._fill=!1;this._open=!1;this._parentEntityIds=[];this._currView=Y;this._initialView=Y;this._childViewStack=[];this._infoEditMode=!1;this._detailsYamlMode=!1;this._isEscapeEnabled=!0;this.scrollFadeThreshold=24;this._enableEscapeKeyClose=()=>{this._isEscapeEnabled=!0};this._disableEscapeKeyClose=()=>{this._isEscapeEnabled=!1}}get _childView(){return this._childViewStack[this._childViewStack.length-1]}get scrollableElement(){return this._contentElement||null}showDialog(e){if(e.entityId!==this._entityId&&(this._cameraAspectRatio=void 0,this._cameraControlsHeight=void 0),this._entityId=e.entityId,!this._entityId){this.closeDialog();return}let i=e.view||e.tab||Y;this._data=e.data,this._returnUrl=e.returnUrl,this._currView=i,this._initialView=i,this._childViewStack=[],this._infoEditMode=!1,this._detailsYamlMode=!1,this.large=e.large??!1,this._fill=!1,this._open=!0,this._loadEntityRegistryEntry()}async _loadEntityRegistryEntry(){if(this._entityId)try{this._entry=await wn(this.hass.callWS,this._entityId)}catch{this._entry=null}}closeDialog(){let e=this._dialogElement?.shadowRoot?.querySelector("ha-dialog");e&&m(e,"dialog-set-fullscreen",!1),this._open=!1}_dialogClosed(){this._returnUrl&&hn(A.location.search).entityId===this._entityId&&pi(this._returnUrl),this._entityId=void 0,this._parentEntityIds=[],this._entry=void 0,this._infoEditMode=!1,this._detailsYamlMode=!1,this._initialView=Y,this._currView=Y,this._childViewStack=[],this._returnUrl=void 0,this._cameraAspectRatio=void 0,this._cameraControlsHeight=void 0,this._isEscapeEnabled=!0,window.removeEventListener("dialog-closed",this._enableEscapeKeyClose),window.removeEventListener("show-dialog",this._disableEscapeKeyClose),m(this,"dialog-closed",{dialog:this.localName})}_shouldShowEditIcon(e,i){return i?!!(Ei.includes(e)&&i.attributes.id||wi.includes(e)||e==="person"&&i.attributes.editable!=="false"):!1}_shouldShowHistory(e){return we.includes(e)&&(Dt(this.hass,this._entityId)||kt(this.hass,this._entityId))}_shouldShowAddEntityTo(){return!!this.hass.user?.is_admin||!!this.hass.auth.external?.config.hasEntityAddTo}_getDeviceId(){return this.hass.entities[this._entityId]?.device_id??null}_setView(e){sn({dialogParams:{...an()?.dialogParams,view:e}}),this._currView=e,this._syncUrl()}_syncUrl(){!this._returnUrl||!this._entityId||pi(fn(this._returnUrl,{entityId:this._entityId,view:this._currView}))}_goBack(){if(this._childView){let e=this._dialogElement?.shadowRoot?.querySelector("ha-dialog");e&&m(e,"dialog-set-fullscreen",!1),this._childViewStack=this._childViewStack.slice(0,-1),this._detailsYamlMode=!1;return}if(this._initialView!==Y&&this._currView===this._initialView){this._resetInitialView();return}if(this._initialView!==this._currView){this._setView(this._initialView);return}this._parentEntityIds.length>0&&(this._entityId=this._parentEntityIds.pop(),this._currView=Y,this._loadEntityRegistryEntry(),this._syncUrl())}_resetInitialView(){this._initialView=Y,this._setView(Y)}_goToHistory(){this._setView("history")}_goToSettings(){this._setView("settings")}_computeViewTitle(){switch(this._currView){case"details":return this.hass.localize("ui.dialogs.more_info_control.details");case"related":return this.hass.localize("ui.dialogs.more_info_control.related");case"add_to":return this.hass.localize("ui.dialogs.more_info_control.add_to.item");case"settings":return this._childView?.viewTitle||this.hass.localize("ui.dialogs.more_info_control.settings");default:return this._childView?.viewTitle}}_showChildView(e){this._pushChildView(e.detail)}_pushChildView(e){e.viewImport&&e.viewImport(),e.viewHeaderImport&&e.viewHeaderImport(),this._childViewStack=[...this._childViewStack,e]}_goToDevice(){let e=this._getDeviceId();e&&(ui(`/config/devices/device/${e}`),this.closeDialog())}_goToEdit(){let e=this.hass.states[this._entityId],i=I(this._entityId),n=e.entity_id;if((Ei.includes(i)||i==="person")&&(n=e.attributes.id),wi.includes(i)){if(!this._entry)return;n=this._entry.unique_id}ui(`/config/${i}/edit/${n}`),this.closeDialog()}_toggleInfoEditMode(){Oe(()=>{this._infoEditMode=!this._infoEditMode})}_toggleDetailsYamlMode(){let e=this._dialogElement?.shadowRoot?.querySelector("ha-dialog");e&&m(e,"dialog-set-fullscreen",!1),this._detailsYamlMode=!this._detailsYamlMode}_handleToggleInfoEditModeEvent(e){Oe(()=>{this._infoEditMode=e.detail})}_goToRelated(){this._setView("related")}_getFavoritesContext(){let e=this._entityId,i=e&&this.hass.states[e];if(!(!this._entry||!i))return{host:this,hass:this.hass,entry:this._entry,stateObj:i}}_handleMenuAction(e){switch(e.detail?.item?.value){case"device":this._goToDevice();break;case"edit":this._goToEdit();break;case"toggle_edit":this._toggleInfoEditMode();break;case"reset_favorites":this._resetFavorites();break;case"copy_favorites":this._copyFavorites();break;case"related":this._goToRelated();break;case"add_to":this._setView("add_to");break;case"info":this._resetInitialView();break;case"details":this._setView("details");break;case"download_snapshot":this._downloadSnapshot();break;default:break}}async _resetFavorites(){let e=this._getFavoritesContext();if(!e)return;let i=At(e.stateObj);if(!i)return;let n=i.getLabels(this.hass);if(!await(void 0)(this,{title:n.reset,text:n.resetText,dismissText:this.hass.localize("ui.common.cancel"),confirmText:this.hass.localize("ui.common.reset"),destructive:!0}))return;let a=await xn(this.hass.callWS,e.entry.entity_id,{options_domain:i.domain,options:i.getResetOptions(e.stateObj)});this._entry=a.entity_entry}async _copyFavorites(){let e=this._getFavoritesContext();if(!e)return;let i=At(e.stateObj);i&&await i.copy(e)}_goToAddEntityTo(){this._setView("add_to")}async _downloadSnapshot(){try{await Vi(this._api,this._entityId)}catch{me(this,{message:this.hass.localize("ui.dialogs.more_info_control.camera.failed_to_download")})}}_breadcrumbClick(e){e.stopPropagation(),this._setView("related")}render(){if(!this._entityId)return U;let e=this._entityId,i=this.hass.states[e],n=I(e),a=this.hass.user.is_admin,s=this._getDeviceId(),l=s&&this.hass.devices[s].entry_type||"device",c=this._currView===Y&&!this._childView,d=c&&this._parentEntityIds.length===0&&!this._childView,p=i?xt(i,this.hass):this._entry?ci(this._entry,this.hass):void 0,h=(p?cc.map(Pt=>p[Pt]):[e]).filter(Pt=>!!Pt),u=this.hass.localize("ui.dialogs.more_info_control.add_to.item"),_=n==="camera"?w`
            <ha-dropdown-item
              value="download_snapshot"
              .disabled=${i?.state===Q}
            >
              <ha-svg-icon slot="icon" .path=${Zl}></ha-svg-icon>
              ${this.hass.localize("ui.dialogs.more_info_control.camera.download_snapshot")}
            </ha-dropdown-item>
          `:U,k=this._computeViewTitle(),R=h[h.length-1]||e;k||h.pop();let oe=k||R,O=this._entry&&i?{host:this,hass:this.hass,entry:this._entry,stateObj:i}:void 0,se=O?At(O.stateObj):void 0,je=se?.getLabels(this.hass),Rt=!!(se&&O),Lt=O&&se?!se.hasCustomFavorites(O.entry):!1,It=O&&se?.canCopy?!se.canCopy(O.entry):!1,Si=Et(this.hass.language,this.hass.translationMetadata.translations),Ti=this._childView?w`
          <div class="child-view">
            ${et(this._childView.viewTag,{hass:this.hass,entry:this._entry,params:this._childView.viewParams})}
          </div>
        `:U,Ot=n==="camera"&&c?this._cameraAspectRatio:void 0;return w`
      <ha-adaptive-dialog
        .open=${this._open}
        .width=${this._fill?"full":this.large||Ot?"large":"medium"}
        class=${Xn({camera:n==="camera"})}
        style=${lc({"--more-info-camera-controls-height":this._cameraControlsHeight,"--ha-dialog-width-lg":Ot?`clamp(var(--ha-dialog-width-md, 580px), calc(var(--video-max-height) * ${Ot}), 1920px)`:void 0})}
        @camera-aspect-ratio-changed=${this._cameraAspectRatioChanged}
        @camera-controls-height-changed=${this._cameraControlsHeightChanged}
        .accessibleLabel=${oe}
        @closed=${this._dialogClosed}
        @opened=${this._handleOpened}
        @show-child-view=${this._showChildView}
        .preventScrimClose=${(this._currView==="settings"||this._childView)&&this.isDirtyState||!this._isEscapeEnabled}
        flexcontent
      >
        ${d?w`
                <ha-icon-button
                  slot="headerNavigationIcon"
                  @click=${this.closeDialog}
                  .label=${this.hass.localize("ui.common.close")}
                  .path=${jl}
                ></ha-icon-button>
              `:w`
                <ha-icon-button-prev
                  slot="headerNavigationIcon"
                  @click=${this._goBack}
                  .label=${this.hass.localize("ui.dialogs.more_info_control.back_to_info")}
                ></ha-icon-button-prev>
              `}
        <span slot="headerTitle" @click=${this._enlarge} class="title">
          ${h.length>0?a?w`
                    <button class="breadcrumb" @click=${this._breadcrumbClick}>
                      ${h.join(Si?" \u25C2 ":" \u25B8 ")}
                    </button>
                  `:w`
                    <p class="breadcrumb">
                      ${h.join(Si?" \u25C2 ":" \u25B8 ")}
                    </p>
                  `:U}
          <p class="main">${oe}</p>
        </span>
        ${c?w`
                ${this._shouldShowHistory(n)?w`
                        <ha-icon-button
                          slot="headerActionItems"
                          .label=${this.hass.localize("ui.dialogs.more_info_control.history")}
                          .path=${Bl}
                          @click=${this._goToHistory}
                        ></ha-icon-button>
                      `:U}
                ${a?w`
                        <ha-icon-button
                          slot="headerActionItems"
                          .label=${this.hass.localize("ui.dialogs.more_info_control.settings")}
                          .path=${Gl}
                          @click=${this._goToSettings}
                        ></ha-icon-button>
                        <ha-dropdown
                          slot="headerActionItems"
                          @closed=${ai}
                          @wa-select=${this._handleMenuAction}
                          placement="bottom-end"
                        >
                          <ha-icon-button
                            slot="trigger"
                            .label=${this.hass.localize("ui.common.menu")}
                            .path=${Yn}
                          ></ha-icon-button>

                          ${n==="camera"?w`
                                  ${_}
                                  <wa-divider></wa-divider>
                                `:U}
                          ${this._shouldShowAddEntityTo()?w`
                                  <ha-dropdown-item value="add_to">
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${Kn}
                                    ></ha-svg-icon>
                                    ${u}
                                  </ha-dropdown-item>

                                  <wa-divider></wa-divider>
                                `:U}
                          ${Rt?w`
                                  <ha-dropdown-item value="toggle_edit">
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${this._infoEditMode?ec:Ql}
                                    ></ha-svg-icon>
                                    ${this._infoEditMode?this.hass.localize("ui.dialogs.more_info_control.exit_edit_mode"):je?.editMode}
                                  </ha-dropdown-item>
                                  <ha-dropdown-item
                                    value="reset_favorites"
                                    .disabled=${Lt}
                                  >
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${Wl}
                                    ></ha-svg-icon>
                                    ${je?.reset}
                                  </ha-dropdown-item>
                                  <ha-dropdown-item
                                    value="copy_favorites"
                                    .disabled=${It}
                                  >
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${Yl}
                                    ></ha-svg-icon>
                                    ${je?.copy}
                                  </ha-dropdown-item>
                                  <wa-divider></wa-divider>
                                `:U}
                          ${s?w`
                                  <ha-dropdown-item value="device">
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${l==="service"?ic:Kl}
                                    ></ha-svg-icon>
                                    ${this.hass.localize(`ui.dialogs.more_info_control.${l}_info`)}
                                  </ha-dropdown-item>
                                `:U}
                          ${this._shouldShowEditIcon(n,i)?w`
                                  <ha-dropdown-item value="edit">
                                    <ha-svg-icon
                                      slot="icon"
                                      .path=${tc}
                                    ></ha-svg-icon>
                                    ${this.hass.localize(`ui.dialogs.more_info_control.edit_domain.${n}`)||this.hass.localize("ui.dialogs.more_info_control.edit")}
                                  </ha-dropdown-item>
                                `:U}
                          <ha-dropdown-item value="related">
                            <ha-svg-icon
                              slot="icon"
                              .path=${Xl}
                            ></ha-svg-icon>
                            ${this.hass.localize("ui.dialogs.more_info_control.related")}
                          </ha-dropdown-item>
                          <ha-dropdown-item value="details">
                            <ha-svg-icon
                              slot="icon"
                              .path=${Jl}
                            ></ha-svg-icon>
                            ${this.hass.localize("ui.dialogs.more_info_control.details")}
                          </ha-dropdown-item>
                        </ha-dropdown>
                      `:w`
                        ${this._shouldShowAddEntityTo()?w`
                                <ha-icon-button
                                  slot="headerActionItems"
                                  .label=${u}
                                  .path=${Kn}
                                  @click=${this._goToAddEntityTo}
                                ></ha-icon-button>
                              `:U}
                        ${n==="camera"?w`
                                <ha-dropdown
                                  slot="headerActionItems"
                                  @closed=${ai}
                                  @wa-select=${this._handleMenuAction}
                                  placement="bottom-end"
                                >
                                  <ha-icon-button
                                    slot="trigger"
                                    .label=${this.hass.localize("ui.common.menu")}
                                    .path=${Yn}
                                  ></ha-icon-button>
                                  ${_}
                                </ha-dropdown>
                              `:U}
                      `}
              `:this._currView==="details"?w`
                  <ha-icon-button
                    slot="headerActionItems"
                    .label=${this.hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
                    .path=${ql}
                    @click=${this._toggleDetailsYamlMode}
                  ></ha-icon-button>
                `:this._childView?.viewHeaderTag?et(this._childView.viewHeaderTag,{slot:"headerActionItems",hass:this.hass,params:this._childView.viewParams}):U}
        <div
          class=${Xn({"content-wrapper":!0,"settings-view":this._currView==="settings"})}
        >
          ${sc(this._entityId,w`
              <div
                class="content ha-scrollbar"
                tabindex="-1"
                @entity-entry-updated=${this._entryUpdated}
                @toggle-edit-mode=${this._handleToggleInfoEditModeEvent}
                @hass-more-info=${this._handleMoreInfoEvent}
              >
                ${this._currView==="settings"?w`
                        <div ?hidden=${!!this._childView}>
                          <ha-more-info-settings
                            .hass=${this.hass}
                            .entityId=${this._entityId}
                            .entry=${this._entry}
                          ></ha-more-info-settings>
                        </div>
                        ${Ti}
                      `:ac(this._childView?Ti:this._currView==="info"?w`
                                <ha-more-info-info
                                  .hass=${this.hass}
                                  .entityId=${this._entityId}
                                  .entry=${this._entry}
                                  .editMode=${this._infoEditMode}
                                  .data=${this._data}
                                ></ha-more-info-info>
                              `:this._currView==="history"?w`
                                  <ha-more-info-history-and-logbook
                                    .hass=${this.hass}
                                    .entityId=${this._entityId}
                                  ></ha-more-info-history-and-logbook>
                                `:this._currView==="related"?w`
                                    <ha-more-info-related
                                      .hass=${this.hass}
                                      .entry=${this._entry}
                                      .params=${{entityId:e}}
                                    ></ha-more-info-related>
                                  `:this._currView==="add_to"?w`
                                      <ha-more-info-add-to
                                        .entityId=${e}
                                        @add-to-action-selected=${this._goBack}
                                      ></ha-more-info-add-to>
                                    `:this._currView==="details"?w`
                                        <ha-more-info-details
                                          .hass=${this.hass}
                                          .entry=${this._entry}
                                          .params=${{entityId:e}}
                                          .yamlMode=${this._detailsYamlMode}
                                        ></ha-more-info-details>
                                      `:U)}
              </div>
            `)}
          ${this.renderScrollableFades()}
        </div>
      </ha-adaptive-dialog>
    `}firstUpdated(e){super.firstUpdated(e),this.addEventListener("close-dialog",()=>this.closeDialog()),this.addEventListener("close-child-view",()=>this._goBack())}updated(e){super.updated(e);let i=e.get("_currView");if(i==="settings"&&this._currView!=="settings"&&this._discardDirtyStateChanges(),i==="details"&&this._currView!=="details"){let n=this._dialogElement?.shadowRoot?.querySelector("ha-dialog");n&&m(n,"dialog-set-fullscreen",!1)}this._currView==="settings"&&this._entry&&(e.has("_currView")&&e.get("_currView")!=="settings"||e.has("_entry")&&!e.get("_entry"))&&this._initDirtyTracking({type:"deep"}),e.has("_currView")&&(this._infoEditMode=!1,this._detailsYamlMode=!1),e.has("_entityId")&&this._reportShownEntityToExternalApp(e.get("_entityId"))}_reportShownEntityToExternalApp(e){let i=this.hass.auth.external;i&&(this._entityId?i.fireMessage({type:"more_info/opened",payload:{entity_id:this._entityId}}):e&&i.fireMessage({type:"more_info/closed",payload:{entity_id:e}}))}_entryUpdated(e){this._entry=e.detail}_cameraAspectRatioChanged(e){this._cameraAspectRatio=e.detail.aspectRatio}_cameraControlsHeightChanged(e){this._cameraControlsHeight=e.detail.height}_enlarge(){Oe(()=>{this._fill=!this._fill})}_handleOpened(){window.addEventListener("dialog-closed",this._enableEscapeKeyClose),window.addEventListener("show-dialog",this._disableEscapeKeyClose)}_handleMoreInfoEvent(e){e.stopPropagation();let i=e.detail.entityId;if(!i)return;let n=e.detail.view||e.detail.tab||Y;if(i===this._entityId){this._infoEditMode=!1,this._detailsYamlMode=!1,this._setView(n);return}this._parentEntityIds=[...this._parentEntityIds,this._entityId],this._entityId=i,this._currView=n==="details"?n:Y,this._initialView=n,this._infoEditMode=!1,this._detailsYamlMode=!1,this._childViewStack=[],this._loadEntityRegistryEntry(),this._syncUrl()}static get styles(){return[...super.styles,Er,wr,Re,rc`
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
      `]}};o([Zn({attribute:!1})],S.prototype,"hass",2),o([E({context:ce,subscribe:!0})],S.prototype,"_api",2),o([Zn({type:Boolean,reflect:!0})],S.prototype,"large",2),o([W()],S.prototype,"_fill",2),o([W()],S.prototype,"_cameraAspectRatio",2),o([W()],S.prototype,"_cameraControlsHeight",2),o([W()],S.prototype,"_open",2),o([W()],S.prototype,"_parentEntityIds",2),o([Jn(".content")],S.prototype,"_contentElement",2),o([Jn("ha-adaptive-dialog")],S.prototype,"_dialogElement",2),o([W()],S.prototype,"_entityId",2),o([W()],S.prototype,"_data",2),o([W()],S.prototype,"_currView",2),o([W()],S.prototype,"_initialView",2),o([W()],S.prototype,"_childViewStack",2),o([W()],S.prototype,"_entry",2),o([W()],S.prototype,"_infoEditMode",2),o([W()],S.prototype,"_detailsYamlMode",2),o([W()],S.prototype,"_isEscapeEnabled",2),S=o([oc("ha-more-info-dialog")],S);
