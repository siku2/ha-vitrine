// Generated from home-assistant/frontend 20261125.7 (Apache-2.0) by update.ts.
var Fe=Object.defineProperty;var Oe=Object.getOwnPropertyDescriptor;var n=(r,s,e,t)=>{for(var i=t>1?void 0:t?Oe(s,e):s,o=r.length-1,l;o>=0;o--)(l=r[o])&&(i=(t?l(s,e,i):l(i))||i);return t&&i&&Fe(s,e,i),i};import{STATE_RUNNING as Le}from"home-assistant-js-websocket";import{css as Yt,html as P,LitElement as Gt,nothing as H}from"lit";import{customElement as Jt,property as R,query as Q,state as g}from"lit/decorators.js";import{repeat as Xt}from"lit/directives/repeat.js";import{styleMap as Ie}from"lit/directives/style-map.js";import Ue from"memoize-one";import{ContextEvent as $e}from"@lit/context";var q=class{constructor(s,e,t,i=!0){this._host=s;this._context=e;this._assign=t;this._subscribe=i;this._callback=(s,e)=>{this._unsubscribe&&this._unsubscribe!==e&&this._unsubscribe(),this._subscribe?this._unsubscribe=e:(e?.(),this._unsubscribe=void 0),this._assign(s)};this._host.addController(this)}hostConnected(){this._host.dispatchEvent(new $e(this._context,this._host,this._callback,this._subscribe))}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}},De=({context:r,subscribe:s=!1})=>(e,t)=>{if(typeof t=="object")throw new Error("This decorator does not support this compilation type.");e.constructor.addInitializer(i=>{new q(i,r,o=>{i[t]=o},s)})},f=De;var h=(r,s,e,t)=>{t=t||{},e=e??{};let i=new Event(s,{bubbles:t.bubbles===void 0?!0:t.bubbles,cancelable:!!t.cancelable,composed:t.composed===void 0?!0:t.composed});return i.detail=e,r.dispatchEvent(i),i};var ee=r=>new Promise(s=>{let e=new Image;e.onload=()=>s(e),e.onerror=()=>s(void 0),e.src=r});var te=(r,s)=>ze(r.attributes,s),ze=(r,s)=>(r.supported_features&s)!==0;var ie=async(r,s,e,t,i,...o)=>{let l=t[r];l||(l=t[r]={});let a=l[i];if(a)return a;let c=e(t,i,...o);return l[i]=c,c.then(()=>setTimeout(()=>{l[i]=void 0},s),()=>{l[i]=void 0}),c};var M=window.externalAppV2||window.externalApp||window.webkit?.messageHandlers?.getExternalAuth||location.search.includes("external_auth=1"),We=window.externalApp||window.externalAppV2;var ne=(r,s)=>r.callWS({type:"auth/sign_path",path:s});var _="web_rtc",x="mjpeg",re=({supportedTypes:r,hlsStreams:s,webRtcStreams:e})=>{if(!r)return[];if(r.length===0)return[{type:x,visible:!0}];if(r.length===1)return r[0]==="hls"&&s?.hasVideo===!1||r[0]===_&&e?.hasVideo===!1?[{type:x,visible:!0}]:[{type:r[0],visible:!0}];let t=s?.hasVideo===!1;return e?.hasVideo?[{type:_,visible:!0}]:e?.hasVideo===!1?t?[{type:x,visible:!0}]:[{type:"hls",visible:!0}]:t?[{type:_,visible:!0}]:[{type:"hls",visible:!0},{type:_,visible:!1}]},se=(r,s,e,t)=>{let i=r.find(c=>c.visible);if(!i)return{connecting:!0,hasAudio:!1};let o=r.find(c=>!c.visible),l=i.type==="hls"?e:i.type===_?t:void 0,a=!s.has(i.type);return{type:i.type,connecting:a,upgrading:o&&!a?o.type:void 0,hasAudio:!a&&(l?.hasAudio??!1)}};var je=(r,s,e)=>`${r}&width=${s}&height=${e}`,oe=r=>r.attributes.access_token?`/api/camera_proxy_stream/${r.entity_id}?token=${r.attributes.access_token}`:void 0,ae=async(r,s,e,t)=>{let i=await ie("_cameraTmbUrl",9e3,Ne,r,s);return je(i,e,t)},Ne=async(r,s)=>{let e=await ne(r,`/api/camera_proxy/${s}`);return r.hassUrl(e.path)};var ce=async(r,s,e)=>{let t={type:"camera/stream",entity_id:s};e&&(t.format=e);let i=await r.callWS(t);return i.url=r.hassUrl(i.url),i},le=(r,s,e,t)=>r.connection.subscribeMessage(t,{type:"camera/webrtc/offer",entity_id:s,offer:e}),K=(r,s,e,t)=>r.callWS({type:"camera/webrtc/candidate",entity_id:s,session_id:e,candidate:t});var de=async(r,s)=>r.callWS({type:"camera/capabilities",entity_id:s}),pe=async(r,s)=>r.callWS({type:"camera/webrtc/get_client_config",entity_id:s});import{createContext as d}from"@lit/context";var Ri=d("hassRegistries"),He=d("states"),Si=d("services"),he=d("hassInternationalization"),L=d("hassApi"),I=d("hassConnection"),ki=d("hassUi"),z=d("hassConfig"),ue=d("hassFormatters"),Be=d("entities"),Ai=d("devices"),Mi=d("areas"),Li=d("floors"),Ii=d("narrowViewport"),Ui=d("reducedMotion"),Pi=d("brandsAccessToken"),Fi=d("labels"),Oi=d("extendedEntities"),$i=d("configEntries"),Di=d("manifests"),zi=d("triggerDescriptions"),Wi=d("conditionDescriptions"),Vi=d("connection"),ji=d("localize"),Ni=d("locale"),Hi=d("config"),Bi=d("themes"),qi=d("selectedTheme"),Ki=d("user"),Yi=d("userData"),Gi=d("panels"),Ji=d("auth"),Xi=d("related");var me=r=>(s,e)=>r.includes(s,e);var W="unavailable",qe="unknown";var Ke="off",Ye=[W,qe,Ke],tn=me(Ye);import{mdiVideoOffOutline as Ge}from"@mdi/js";import{css as Je,html as Xe,LitElement as Ze}from"lit";import{customElement as Qe}from"lit/decorators.js";var O=class extends Ze{render(){return Xe`<ha-svg-icon .path=${Ge}></ha-svg-icon>`}};O.styles=Je`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      --mdc-icon-size: 40px;
    }
  `,O=n([Qe("ha-camera-placeholder")],O);import{ResizeController as _t}from"@lit-labs/observers/resize-controller.js";import{css as yt,html as G,LitElement as gt}from"lit";import{customElement as bt,property as E,query as vt,state as U}from"lit/decorators.js";import{styleMap as Ct}from"lit/directives/style-map.js";var fe=(r,s)=>r&&r.components.includes(s);function _e(r){return(s,e)=>{if(typeof e=="object")throw new Error("This decorator does not support this compilation type.");let t=String(e),i=s;if(i._transformers){if(!i.hasOwnProperty("_transformers")){let a=i._transformers;i._transformers=new Map,a.forEach((c,b)=>i._transformers.set(b,c))}}else{i._transformers=new Map,i._watching=new Map;let a=i.willUpdate;i.willUpdate=function(c){a.call(this,c);let b=new Set;c.forEach((v,B)=>{let A=this._watching.get(B);A!==void 0&&A.forEach(Pe=>b.add(Pe))}),b.forEach(v=>{this[v]=this[`__original_${String(v)}`]})}}i._transformers.set(e,r.transformer),r.watch&&r.watch.forEach(a=>{let c=i._watching.get(a);c||(c=new Set,i._watching.set(a,c)),c.add(e)});let o=Object.getOwnPropertyDescriptor(s,e),l;if(o===void 0)l={get(){return this[`__transform_${t}`]},set(a){let c=this[`__transform_${t}`],b=this._transformers.get(t);b?this[`__transform_${t}`]=b.call(this,a):this[`__transform_${t}`]=a,this[`__original_${t}`]=a,this.requestUpdate(t,c)},configurable:!0,enumerable:!0};else{let a=o.set;l={...o,set(c){let b=this[`__transform_${t}`],v=this._transformers.get(t);v?this[`__transform_${t}`]=v.call(this,c):this[`__transform_${t}`]=c,this[`__original_${t}`]=c,this.requestUpdate(t,b),a?.call(this,c)}}}Object.defineProperty(s,e,l)}}var et=r=>f({context:r,subscribe:!0}),tt=(r,s,e)=>{let t=_e({transformer:function(o){return e.call(this,o)},watch:s?[s]:[]}),i=et(r);return(o,l)=>{t(o,l),i(o,l)}};var T=()=>tt(he,void 0,({localize:r})=>r);var be=0,ye=0,ge=new WeakMap;var it=()=>Date.now()-be<1e3,V=r=>!it()||ge.get(r)===ye?!1:(ge.set(r,ye),be=Date.now(),!0);var nt=r=>{requestAnimationFrame(()=>setTimeout(r,0))},ve=()=>new Promise(r=>{nt(r)});import{mdiAlertCircleOutline as ot,mdiAlertOutline as at,mdiCheckboxMarkedCircleOutline as ct,mdiClose as lt,mdiInformationOutline as dt}from"@mdi/js";import{css as pt,html as Y,LitElement as ht,nothing as Te}from"lit";import{customElement as ut,property as j,state as mt}from"lit/decorators.js";import{classMap as we}from"lit/directives/class-map.js";var Ce="\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC",Ee="A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\u02B8\u0300-\u0590\u0800-\u1FFF\u200E\u2C00-\uFB1C\uFE00-\uFE6F\uFEFD-\uFFFF",rt=new RegExp(`^[^${Ee}]*[${Ce}]`),st=new RegExp(`^[^${Ce}]*[${Ee}]`);function xe(r){let s=String(r||"");return rt.test(s)?"rtl":st.test(s)?"ltr":"neutral"}var ft={info:dt,warning:at,error:ot,success:ct},C=class extends ht{constructor(){super(...arguments);this.title="";this.alertType="info";this.dismissable=!1;this.narrow=!1}render(){return Y`
      <div
        class="issue-type ${we({[this.alertType]:!0,ltr:xe(this.title)!=="rtl"})}"
        role="alert"
      >
        <div class="icon ${this.title?"":"no-title"}">
          <slot name="icon">
            <ha-svg-icon .path=${ft[this.alertType]}></ha-svg-icon>
          </slot>
        </div>
        <div class=${we({content:!0,narrow:this.narrow})}>
          <div class="main-content">
            ${this.title?Y`<div class="title">${this.title}</div>`:Te}
            <slot></slot>
          </div>
          <div class="action">
            <slot name="action">
              ${this.dismissable?Y`<ha-icon-button
                      @click=${this._dismissClicked}
                      .label=${this._localize?.("ui.common.dismiss_alert")}
                      .path=${lt}
                    ></ha-icon-button>`:Te}
            </slot>
          </div>
        </div>
      </div>
    `}_dismissClicked(){h(this,"alert-dismissed-clicked")}};C.styles=pt`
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
  `,n([j()],C.prototype,"title",2),n([j({attribute:"alert-type"})],C.prototype,"alertType",2),n([j({type:Boolean})],C.prototype,"dismissable",2),n([mt(),T()],C.prototype,"_localize",2),n([j({type:Boolean})],C.prototype,"narrow",2),C=n([ut("ha-alert")],C);var Et=6e4,u=class extends gt{constructor(){super(...arguments);this.controls=!1;this.muted=!1;this.autoPlay=!1;this.playsInline=!1;this.allowExoPlayer=!1;this._errorIsFatal=!1;this._exoPlayer=!1;this._exoPlayerResize=new _t(this,{target:null,skipInitial:!0,callback:()=>this._resizeExoPlayer()});this._cleanUpCount=0;this._handleVisibilityChange=()=>{if(!document.pictureInPictureElement)if(document.hidden){if(M&&!V(this)){this._cleanUp();return}this._hiddenCleanupTimeout=window.setTimeout(()=>{this._hiddenCleanupTimeout=void 0,this._cleanUp()},M?1e3:Et)}else this._hiddenCleanupTimeout?(clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0):this._restartHls()};this._resizeExoPlayer=()=>{if(!this._videoEl)return;let e=this._videoEl.getBoundingClientRect();this._config.auth.external.fireMessage({type:"exoplayer/resize",payload:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}})}}get videoElement(){return this._exoPlayer?void 0:this._videoEl??void 0}connectedCallback(){super.connectedCallback(),u.streamCount+=1,this.hasUpdated&&this._restartHls(),document.addEventListener("visibilitychange",this._handleVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._handleVisibilityChange),clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0,u.streamCount-=1,this._cleanUp()}render(){return G`
      ${this._error?G`<ha-alert
              alert-type="error"
              class=${this._errorIsFatal?"fatal":"retry"}
            >
              ${this._error}
            </ha-alert>`:""}
      ${this._errorIsFatal?"":G`<video
              .poster=${this.posterUrl}
              ?autoplay=${this.autoPlay}
              .muted=${this.muted}
              ?playsinline=${this.playsInline}
              ?controls=${this.controls}
              @loadeddata=${this._loadedData}
              style=${Ct({height:this.aspectRatio==null?"100%":"auto",aspectRatio:this.aspectRatio,objectFit:this.fitMode})}
            ></video>`}
    `}updated(e){super.updated(e);let t=e.has("entityid"),i=e.has("url");t?this._getStreamUrlFromEntityId():i&&this.url&&(this._cleanUp(),this._resetError(),this._url=this.url,this._startHls())}_restartHls(){if(this.entityid){this._getStreamUrlFromEntityId();return}this._cleanUp(),this._resetError(),this._startHls()}async _getStreamUrlFromEntityId(){if(this._cleanUp(),this._resetError(),this._url=void 0,!fe(this._config.config,"stream")){this._setFatalError("Streaming component is not loaded.");return}let e=this.entityid;if(!e)return;let t=this._cleanUpCount;try{let{url:i}=await ce({callWS:this._api.callWS,hassUrl:this._connection.hassUrl},e);if(t!==this._cleanUpCount)return;this._url=this._connection.hassUrl(i),this._cleanUp(),this._resetError(),this._startHls()}catch(i){if(console.error(i),t!==this._cleanUpCount||e!==this.entityid)return;h(this,"streams",{hasAudio:!1,hasVideo:!1})}}async _startHls(){let e=this._url;if(!e)return;let t=this._cleanUpCount,i=fetch(e),o=(await import("hls.js/dist/hls.light.mjs")).default;if(t!==this._cleanUpCount||!this.isConnected)return;let l=o.isSupported();if(l||(l=this._videoEl.canPlayType("application/vnd.apple.mpegurl")!==""),!l){this._setFatalError(this._localize("ui.components.media-browser.video_not_supported"));return}let a=this.allowExoPlayer&&this._config.auth.external?.config.hasExoPlayer,c=await(await i).text();if(t!==this._cleanUpCount||!this.isConnected)return;let b=/#EXT-X-STREAM-INF:.*?(?:CODECS=".*?([^.]*)?\..*?,([^.]*)?\..*?".*?)?(?:\n|\r\n)(.+)/g,v=b.exec(c),B=b.exec(c),k;v!==null&&B===null?k=new URL(v[3],e).href:k=e;let A=v?`${v[1]},${v[2]}`:void 0;this._reportStreams(A),a&&(A?.includes("hevc")||A?.includes("hev1"))?this._renderHLSExoPlayer(k):o.isSupported()?this._renderHLSPolyfill(this._videoEl,o,k):this._renderHLSNative(this._videoEl,k)}async _renderHLSExoPlayer(e){this._exoPlayer=!0,h(this,"exoplayer-changed",{active:!0}),window.addEventListener("resize",this._resizeExoPlayer),this._exoPlayerResize.observe(this._videoEl),this.updateComplete.then(()=>ve()).then(this._resizeExoPlayer),this._videoEl.style.visibility="hidden",await this._config.auth.external.fireMessage({type:"exoplayer/play_hls",payload:{url:e,muted:this.muted}})}_isLLHLSSupported(){if(u.streamCount<=2)return!0;if(!("performance"in window)||performance.getEntriesByType("resource").length===0)return!1;let e=performance.getEntriesByType("resource")[0];return"nextHopProtocol"in e&&e.nextHopProtocol==="h2"}async _renderHLSPolyfill(e,t,i){let o=new t({backBufferLength:60,fragLoadingTimeOut:3e4,manifestLoadingTimeOut:3e4,levelLoadingTimeOut:3e4,maxLiveSyncPlaybackRate:2,lowLatencyMode:this._isLLHLSSupported()});this._hlsPolyfillInstance=o,o.loadSource(i),o.attachMedia(e),o.on(t.Events.FRAG_LOADED,(l,a)=>{this._resetError()}),o.on(t.Events.ERROR,(l,a)=>{if(a.fatal)if(a.type===t.ErrorTypes.NETWORK_ERROR){switch(a.details){case t.ErrorDetails.MANIFEST_LOAD_ERROR:{let c="Error starting stream, see logs for details";a.response!==void 0&&a.response.code!==void 0&&(a.response.code>=500?c+=" (Server failure)":a.response.code>=400?c+=" (Stream never started)":c+=` (${a.response.code})`),this._setRetryableError(c);break}case t.ErrorDetails.MANIFEST_LOAD_TIMEOUT:this._setRetryableError("Timeout while starting stream");break;default:this._setRetryableError("Stream network error");break}o.startLoad()}else a.type===t.ErrorTypes.MEDIA_ERROR?(this._setRetryableError("Error with media stream contents"),o.recoverMediaError()):this._setFatalError("Error playing stream")})}async _renderHLSNative(e,t){e.src=t,e.addEventListener("loadedmetadata",()=>{e.play()},{once:!0})}_cleanUp(){this._cleanUpCount++,this._hlsPolyfillInstance&&(this._hlsPolyfillInstance.destroy(),this._hlsPolyfillInstance=void 0),this._exoPlayer&&(window.removeEventListener("resize",this._resizeExoPlayer),this._exoPlayerResize.unobserve(this._videoEl),this._config.auth.external.fireMessage({type:"exoplayer/stop"}),this._exoPlayer=!1,h(this,"exoplayer-changed",{active:!1})),this._videoEl&&(this._videoEl.removeAttribute("src"),this._videoEl.load())}_resetError(){this._error=void 0,this._errorIsFatal=!1}_setFatalError(e){this._error=e,this._errorIsFatal=!0,h(this,"streams",{hasAudio:!1,hasVideo:!1})}_setRetryableError(e){this._error=e,this._errorIsFatal=!1,h(this,"streams",{hasAudio:!1,hasVideo:!1})}_reportStreams(e){let t=e?.split(",");h(this,"streams",{hasAudio:t?.includes("mp4a")??!1,hasVideo:t?.includes("mp4a")?t?.length>1:!!t?.length})}_loadedData(){h(this,"load")}};u.streamCount=0,u.styles=yt`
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
  `,n([U(),T()],u.prototype,"_localize",2),n([U(),f({context:z,subscribe:!0})],u.prototype,"_config",2),n([U(),f({context:L,subscribe:!0})],u.prototype,"_api",2),n([U(),f({context:I,subscribe:!0})],u.prototype,"_connection",2),n([E()],u.prototype,"entityid",2),n([E()],u.prototype,"url",2),n([E({attribute:"poster-url"})],u.prototype,"posterUrl",2),n([E({attribute:!1})],u.prototype,"aspectRatio",2),n([E({attribute:!1})],u.prototype,"fitMode",2),n([E({type:Boolean,attribute:"controls"})],u.prototype,"controls",2),n([E({type:Boolean,attribute:"muted"})],u.prototype,"muted",2),n([E({type:Boolean,attribute:"autoplay"})],u.prototype,"autoPlay",2),n([E({type:Boolean,attribute:"playsinline"})],u.prototype,"playsInline",2),n([E({type:Boolean,attribute:"allow-exoplayer"})],u.prototype,"allowExoPlayer",2),n([vt("video")],u.prototype,"_videoEl",2),n([U()],u.prototype,"_error",2),n([U()],u.prototype,"_errorIsFatal",2),u=n([bt("ha-hls-player")],u);import{css as xt,html as Re,LitElement as Tt,nothing as Se}from"lit";import{customElement as wt,property as N,query as ke,state as Ae}from"lit/decorators.js";import{live as Rt}from"lit/directives/live.js";import{styleMap as St}from"lit/directives/style-map.js";var kt=250,At=15,y=class extends Tt{constructor(){super(...arguments);this._loaded=!1;this._canCopy=!1;this._copyingFrame=!1;this._stopVideo=()=>{clearInterval(this._drawInterval),this._drawInterval=void 0,this._stream?.getTracks().forEach(e=>e.stop()),this._stream=void 0,this._videoEl&&(this._videoEl.srcObject=null)}}get videoElement(){return this._canCopy?this._videoEl:void 0}get pictureSize(){let e=this._imageEl;return e?.naturalWidth?{width:e.naturalWidth,height:e.naturalHeight}:void 0}async requestPictureInPicture(){let e=this._videoEl;if(!(!this._canCopy||!e))try{this._stream||(this._copyFrame(),this._stream=this._canvas.captureStream(),e.srcObject=this._stream,this._drawInterval=window.setInterval(()=>this._copyFrame(),1e3/At)),await e.play(),await e.requestPictureInPicture()}catch(t){throw this._stopVideo(),t}}restart(){this.hasUpdated&&(this._imageEl?.removeAttribute("src"),this._loaded=!1,this._canCopy=!1,this.requestUpdate(),this._startLoadCheck())}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this._loaded&&this._startLoadCheck()}disconnectedCallback(){super.disconnectedCallback(),this._stopLoadCheck(),this._stopVideo()}firstUpdated(){this._startLoadCheck()}render(){if(!this.src)return Se;let e=St({aspectRatio:this.aspectRatio,objectFit:this.fitMode});return Re`
      ${this._loaded?Se:Re`<div class="placeholder"></div>`}
      <img
        id="stream"
        class=${this._loaded?"":"loading"}
        .src=${Rt(this.src)}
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
    `}_startLoadCheck(){this._stopLoadCheck(),this._loadCheckInterval=window.setInterval(()=>this._checkLoaded(),kt)}_stopLoadCheck(){clearInterval(this._loadCheckInterval),this._loadCheckInterval=void 0}_checkLoaded(){this._imageEl?.naturalWidth&&(this._canCopy=this._testCopy(),this._setLoaded())}_setLoaded(){this._stopLoadCheck(),this._loaded||(this._loaded=!0,h(this,"load"))}_testCopy(){let e=this._imageEl;try{return this._drawFrame(e,e.naturalWidth,e.naturalHeight),this._canvas.getContext("2d")?.getImageData(0,0,1,1),!0}catch{return!1}}async _copyFrame(){let e=this._imageEl;if(!(this._copyingFrame||!e?.naturalWidth)){this._copyingFrame=!0;try{let t=await createImageBitmap(e);this._drawFrame(t,t.width,t.height),t.close()}catch{}finally{this._copyingFrame=!1}}}_drawFrame(e,t,i){this._canvas||(this._canvas=document.createElement("canvas"));let o=this._canvas;(o.width!==t||o.height!==i)&&(o.width=t,o.height=i),o.getContext("2d")?.drawImage(e,0,0)}};y.styles=xt`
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
  `,n([N()],y.prototype,"src",2),n([N()],y.prototype,"alt",2),n([N({attribute:!1})],y.prototype,"aspectRatio",2),n([N({attribute:!1})],y.prototype,"fitMode",2),n([Ae()],y.prototype,"_loaded",2),n([Ae()],y.prototype,"_canCopy",2),n([ke("#stream")],y.prototype,"_imageEl",2),n([ke("video")],y.prototype,"_videoEl",2),y=n([wt("ha-mjpeg-player")],y);import{css as Ot,html as Z,LitElement as $t,nothing as Dt}from"lit";import{customElement as zt,property as w,query as Wt,state as D}from"lit/decorators.js";import{ifDefined as Vt}from"lit/directives/if-defined.js";import{styleMap as jt}from"lit/directives/style-map.js";import{css as Mt,html as Lt,LitElement as It,nothing as Ut}from"lit";import{property as Me}from"lit/decorators.js";var S=class extends It{defaultLabel(){return"Loading"}static get observedAttributes(){return[...super.observedAttributes,"aria-hidden"]}attributeChangedCallback(s,e,t){super.attributeChangedCallback(s,e,t),s==="aria-hidden"&&this.requestUpdate()}render(){return Lt`
      <svg
        part="spinner base"
        role="progressbar"
        aria-label=${this.accessibleLabel||this.defaultLabel()}
        aria-hidden=${this.getAttribute("aria-hidden")??Ut}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}static{this.styles=Mt`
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
  `}};n([Me({reflect:!0})],S.prototype,"size",2),n([Me({attribute:"accessible-label"})],S.prototype,"accessibleLabel",2);import{customElement as Pt,state as Ft}from"lit/decorators.js";var $=class extends S{defaultLabel(){return this._localize?.("ui.common.loading")||super.defaultLabel()}};n([Ft(),T()],$.prototype,"_localize",2),$=n([Pt("ha-spinner")],$);var X=(r,s)=>h(r,"hass-notification",s);var Nt=6e4,Ht=2e4,Bt=3e4,qt=1,Kt=1e3,m=class extends $t{constructor(){super(...arguments);this.controls=!1;this.muted=!1;this.autoPlay=!1;this.playsInline=!1;this._timerRunning=!1;this._microphoneConnecting=!1;this._microphoneDenied=!1;this._microphoneRequest=0;this._candidatesList=[];this._cleanUpCount=0;this._retries=0;this._hasPlayed=!1;this._handleVisibilityChange=()=>{if(!document.pictureInPictureElement)if(document.hidden){if(M&&!V(this)){this._cleanUp();return}this._hiddenCleanupTimeout=window.setTimeout(()=>{this._hiddenCleanupTimeout=void 0,this._cleanUp()},M?1e3:Nt)}else this._hiddenCleanupTimeout?(clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0):this._restartWebRtc()};this._startNegotiation=async()=>{let e=this._peerConnection;if(!e)return;let t={offerToReceiveAudio:!0,offerToReceiveVideo:!0};this._logEvent("start createOffer",t);let i=await e.createOffer(t);if(this._peerConnection!==e||(this._logEvent("end createOffer",i),this._logEvent("start setLocalDescription"),await e.setLocalDescription(i),this._peerConnection!==e||!this.entityid))return;this._logEvent("end setLocalDescription");let o="";for(;this._candidatesList.length;){let a=this._candidatesList.pop();a&&(o+=`a=${a.candidate}\r
`)}let l=i.sdp+o;this._logEvent("start webRtcOffer",l),this._startConnectTimeout(Ht),this._unsub=le(this._connection,this.entityid,l,a=>this._handleOfferEvent(e,a)),this._unsub.catch(a=>{this._peerConnection===e&&(this._unsub=void 0,this._failStart({type:"start_failed",message:a.message}))})};this._iceConnectionStateChanged=()=>{this._logEvent("ice connection state change",this._peerConnection?.iceConnectionState);let e=this._peerConnection?.iceConnectionState;e==="connected"||e==="completed"?(clearTimeout(this._connectTimeout),this._connectTimeout=void 0):e==="failed"&&this._retryOrFail({type:"no_connection"})};this._handleIceCandidate=e=>{!this.entityid||!e.candidate?.candidate||(this._logEvent("local ice candidate",e.candidate?.candidate,e.candidate?.sdpMLineIndex),this._sessionId?K(this._api,this.entityid,this._sessionId,e.candidate.toJSON()):this._candidatesList.push(e.candidate))};this._addTrack=async e=>{this._remoteStream&&(this._remoteStream.addTrack(e.track),this.hasUpdated||await this.updateComplete,this._videoEl.srcObject=this._remoteStream)}}get microphoneState(){return this._microphoneDenied?"denied":this._microphoneConnecting||this._retryMicrophoneTrack?"connecting":this._localReturnAudioTrack?"on":"off"}get videoElement(){return this._videoEl??void 0}get microphoneTrack(){return this._localReturnAudioTrack}async toggleMicrophone(){if(this._localReturnAudioTrack||this._microphoneConnecting||this._retryMicrophoneTrack){this._microphoneRequest++,this._localReturnAudioTrack?.stop(),this._localReturnAudioTrack=void 0,this._retryMicrophoneTrack?.stop(),this._retryMicrophoneTrack=void 0,this._microphoneConnecting=!1,this._fireMicrophoneChanged(),await this._microphoneSender?.replaceTrack(null).catch(()=>{});return}if(this._microphoneDenied)return;let e=++this._microphoneRequest;this._microphoneConnecting=!0,this._fireMicrophoneChanged();let t=await this._getMicrophoneTrack();if(e!==this._microphoneRequest||!this.isConnected){t?.stop();return}if(!t){this._logEvent("unable to add audio send track"),this._microphoneConnecting=!1,this._fireMicrophoneChanged();return}if(this._logEvent("found microphone to use for audio return track"),this._microphoneSender){let i=this._microphoneSender;try{await i.replaceTrack(t)}catch{t.stop(),e===this._microphoneRequest&&(this._microphoneConnecting=!1,this._fireMicrophoneChanged());return}if(e!==this._microphoneRequest){t.stop();return}this._localReturnAudioTrack=t,this._microphoneConnecting=!1,this._fireMicrophoneChanged();return}this._captureReconnectFrame(),await this._startWebRtc(t)}_captureReconnectFrame(){let e=this._videoEl;if(!e?.videoWidth||!e.videoHeight)return;let t=document.createElement("canvas");t.width=e.videoWidth,t.height=e.videoHeight,t.getContext("2d")?.drawImage(e,0,0),this._reconnectPoster=t.toDataURL("image/jpeg")}_fireMicrophoneChanged(){h(this,"microphone-changed",{state:this.microphoneState})}render(){return this._error?Z`<ha-alert alert-type="error">
        ${this._localize(`ui.components.web-rtc-player.${this._error.type}`,{message:this._error.message??""})}
      </ha-alert>`:Z`
      <video
        id="remote-stream"
        ?autoplay=${this.autoPlay}
        .muted=${this.muted}
        ?playsinline=${this.playsInline}
        ?controls=${this.controls}
        poster=${Vt(this._reconnectPoster??this.posterUrl)}
        @loadeddata=${this._loadedData}
        @resize=${this._videoResized}
        style=${jt({height:this.aspectRatio==null?"100%":"auto",aspectRatio:this.aspectRatio,objectFit:this.fitMode})}
      ></video>
      ${this._reconnectPoster?Z`<div class="reconnecting">
              <ha-spinner size="medium"></ha-spinner>
            </div>`:Dt}
    `}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.entityid&&this._restartWebRtc(),document.addEventListener("visibilitychange",this._handleVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._handleVisibilityChange),clearTimeout(this._hiddenCleanupTimeout),this._hiddenCleanupTimeout=void 0,this._cleanUp()}willUpdate(e){super.willUpdate(e),e.has("entityid")&&this._restartWebRtc()}_restartWebRtc(){this._retries=0,this._hasPlayed=!1,this._startWebRtc()}async _startWebRtc(e){if(this._cleanUp(),e&&(this._localReturnAudioTrack=e,this._microphoneConnecting=!0,this._fireMicrophoneChanged()),typeof RTCPeerConnection>"u"){this._error={type:"not_supported"},h(this,"streams",{hasAudio:!1,hasVideo:!1});return}if(!this._api||!this._connection||!this.entityid||!this.isConnected)return;this._error=void 0,this._startTimer();let t=this._cleanUpCount;this._logEvent("start clientConfig");let i;try{i=await pe(this._api,this.entityid)}catch(o){t===this._cleanUpCount&&this._failStart({type:"start_failed",message:o.message});return}t===this._cleanUpCount&&(this._clientConfig=i,this._logEvent("end clientConfig",this._clientConfig),this._peerConnection=new RTCPeerConnection(this._clientConfig.configuration),this._clientConfig.dataChannel&&this._peerConnection.createDataChannel(this._clientConfig.dataChannel),this._peerConnection.onnegotiationneeded=this._startNegotiation,this._peerConnection.onicecandidate=this._handleIceCandidate,this._peerConnection.oniceconnectionstatechange=this._iceConnectionStateChanged,this._peerConnection.onsignalingstatechange=o=>{o.target.signalingState==="stable"?this._logEvent("ICE negotiation complete"):this._logEvent("Signaling state changed",o.target.signalingState)},this._remoteStream=new MediaStream,this._peerConnection.ontrack=this._addTrack,this._localReturnAudioTrack?this._microphoneSender=this._peerConnection.addTransceiver(this._localReturnAudioTrack,{direction:"sendrecv"}).sender:this._peerConnection.addTransceiver("audio",{direction:"recvonly"}),this._peerConnection.addTransceiver("video",{direction:"recvonly"}))}_startConnectTimeout(e){clearTimeout(this._connectTimeout),this._connectTimeout=window.setTimeout(()=>{this._connectTimeout=void 0,this._logEvent("connect timeout"),this._retryOrFail({type:"no_connection"})},e)}_retryOrFail(e){if(this._retries>=qt||e.type==="no_connection"&&!this._hasPlayed||this._localReturnAudioTrack&&this._microphoneConnecting&&this._retries===0){this._failStart(e);return}this._retries++,this._logEvent("retry",this._retries,e),this._captureReconnectFrame();let t=this._localReturnAudioTrack;this._localReturnAudioTrack=void 0,this._cleanUp(),t&&(this._retryMicrophoneTrack=t,this._fireMicrophoneChanged()),this._retryTimeout=window.setTimeout(()=>{this._retryTimeout=void 0;let i=this._retryMicrophoneTrack;this._retryMicrophoneTrack=void 0,this._startWebRtc(i)},Kt)}async _handleOfferEvent(e,t){if(!(this._peerConnection!==e||!this.entityid)){if(t.type==="session"&&(this._sessionId=t.session_id,this._candidatesList.forEach(i=>K(this._api,this.entityid,t.session_id,i.toJSON())),this._candidatesList=[]),t.type==="answer"){let i=e.iceConnectionState;i!=="connected"&&i!=="completed"&&this._startConnectTimeout(Bt),this._logEvent("answer",t.answer),this._handleAnswer(e,t)}if(t.type==="candidate"){this._logEvent("remote ice candidate",t.candidate);try{let i=t.candidate.sdpMid||t.candidate.sdpMLineIndex!=null?new RTCIceCandidate(t.candidate):new RTCIceCandidate({candidate:t.candidate.candidate,sdpMid:"0"});await e.addIceCandidate(i)}catch(i){console.error(i)}}t.type==="error"&&this._retryOrFail({type:"start_failed",message:t.message})}}async _handleAnswer(e,t){if(["stable","closed"].includes(e.signalingState))return;let i=new RTCSessionDescription({type:"answer",sdp:t.answer});try{this._logEvent("start setRemoteDescription",i),await e.setRemoteDescription(i)}catch(o){if(this._peerConnection!==e)return;this._failStart({type:"connect_failed",message:o.message})}this._logEvent("end setRemoteDescription")}async _getMicrophoneTrack(){try{return(await navigator.mediaDevices.getUserMedia({audio:!0})).getAudioTracks()[0]}catch(e){if(e instanceof DOMException&&e.name==="NotAllowedError"){this._microphoneDenied=!0;return}X(this,{message:this._localize("ui.components.web-rtc-player.microphone_failed",{message:e instanceof Error?e.message:String(e)})});return}}_failStart(e){if(this._localReturnAudioTrack&&this._microphoneConnecting&&this._retries===0){X(this,{message:this._localize("ui.components.web-rtc-player.microphone_connect_failed",{message:e.message??""})}),this._startWebRtc();return}this._error=e,this._reconnectPoster=void 0,this._cleanUp(),h(this,"streams",{hasAudio:!1,hasVideo:!1})}_cleanUp(){this._cleanUpCount++,this._microphoneRequest++,clearTimeout(this._connectTimeout),this._connectTimeout=void 0,clearTimeout(this._retryTimeout),this._retryTimeout=void 0,this._remoteStream&&(this._remoteStream.getTracks().forEach(t=>{t.stop()}),this._remoteStream=void 0),(this._localReturnAudioTrack||this._microphoneConnecting||this._retryMicrophoneTrack)&&(this._localReturnAudioTrack?.stop(),this._localReturnAudioTrack=void 0,this._retryMicrophoneTrack?.stop(),this._retryMicrophoneTrack=void 0,this._microphoneConnecting=!1,this._fireMicrophoneChanged());let e=this._videoEl;e&&(e.srcObject=null,e.removeAttribute("src"),e.load()),this._peerConnection&&(this._peerConnection.close(),this._peerConnection.onnegotiationneeded=null,this._peerConnection.onicecandidate=null,this._peerConnection.oniceconnectionstatechange=null,this._peerConnection.onicegatheringstatechange=null,this._peerConnection.ontrack=null,this._peerConnection.onsignalingstatechange=null,this._peerConnection=void 0,this._microphoneSender=void 0,this._logEvent("stopped"),this._stopTimer()),this._unsub?.then(t=>t(),()=>{}),this._unsub=void 0,this._sessionId=void 0,this._candidatesList=[]}_loadedData(){let t=this._videoEl.srcObject,i={hasAudio:!!t?.getAudioTracks().length,hasVideo:!!t?.getVideoTracks().length};h(this,"load"),h(this,"streams",i),this._logEvent("loadedData",i),this._stopTimer(),this._retries=0,this._hasPlayed=!0,this._microphoneConnecting&&this._localReturnAudioTrack&&(this._microphoneConnecting=!1,this._fireMicrophoneChanged())}_videoResized(){this._videoEl.videoWidth&&this._videoEl.videoHeight&&(this._reconnectPoster=void 0)}_startTimer(){}_stopTimer(){}_logEvent(e,...t){}};m.styles=Ot`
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
  `,n([D(),f({context:L,subscribe:!0})],m.prototype,"_api",2),n([D(),f({context:I,subscribe:!0})],m.prototype,"_connection",2),n([D(),T()],m.prototype,"_localize",2),n([w()],m.prototype,"entityid",2),n([w({attribute:!1})],m.prototype,"aspectRatio",2),n([w({attribute:!1})],m.prototype,"fitMode",2),n([w({type:Boolean,attribute:"controls"})],m.prototype,"controls",2),n([w({type:Boolean,attribute:"muted"})],m.prototype,"muted",2),n([w({type:Boolean,attribute:"autoplay"})],m.prototype,"autoPlay",2),n([w({type:Boolean,attribute:"playsinline"})],m.prototype,"playsInline",2),n([w({attribute:"poster-url"})],m.prototype,"posterUrl",2),n([D()],m.prototype,"_error",2),n([D()],m.prototype,"_reconnectPoster",2),n([Wt("#remote-stream")],m.prototype,"_videoEl",2),m=n([zt("ha-web-rtc-player")],m);var p=class extends Gt{constructor(){super(...arguments);this.controls=!1;this.muted=!1;this.allowExoPlayer=!1;this.mjpegVideo=!1;this.measurePoster=!1;this._connected=!1;this._loadedStreams=new Set;this._hlsInApp=!1;this._webRtcFailed=!1;this._mjpegImageFailed=!1;this._capabilitiesRequest=0;this._thumbnailApi=Ue((e,t)=>({callWS:e.callWS,hassUrl:t.hassUrl}));this._streams=Ue((e,t,i)=>re({supportedTypes:e,hlsStreams:t,webRtcStreams:i}))}willUpdate(e){let t=e.has("stateObj")&&this.stateObj&&e.get("stateObj")?.entity_id!==this.stateObj.entity_id,i=e.get("_config"),o=e.has("_config")&&this._config&&this.stateObj&&i&&this._config.config.state===Le&&i.config?.state!==Le,l=e.get("stateObj"),a=!t&&this.stateObj!==void 0&&l?.state===W&&!this._unavailable;(t||o||a)&&(this._unavailable?this._clearCapabilities():(this._getCapabilities(),this._getPosterUrl())),l&&l.attributes.access_token!==this.stateObj?.attributes.access_token&&(this._mjpegImageFailed=!1);let c=e.get("_connection");c&&!c.connected&&this._connection.connected&&this._restartMjpeg()}get _unavailable(){return this.stateObj?.state===W}get microphoneTrack(){return this._webRtcPlayer?.microphoneTrack}get videoElement(){return this._visiblePlayer?.videoElement}get pictureSize(){let e=this._visiblePlayer;if(e&&e===this._mjpegPlayer)return this._mjpegPlayer.pictureSize;let t=e?.videoElement;return t?.videoWidth?{width:t.videoWidth,height:t.videoHeight}:void 0}async requestPictureInPicture(){let e=this._visiblePlayer;if(e&&"requestPictureInPicture"in e){await e.requestPictureInPicture();return}await this.videoElement?.requestPictureInPicture()}async toggleMicrophone(){await this._webRtcPlayer?.toggleMicrophone()}connectedCallback(){super.connectedCallback(),this._connected=!0,this.hasUpdated&&this._resetStreams()}disconnectedCallback(){super.disconnectedCallback(),this._connected=!1}updated(e){super.updated(e),e.has("_capabilities")&&h(this,"camera-capabilities-changed",{capabilities:this._capabilities});let t=this._currentStreams(),i=t.find(l=>l.visible)?.type;i!==this._visibleStreamType&&(this._visibleStreamType=i,h(this,"stream-type-changed",{type:i}));let o=this._computeStatus(t,i);(!this._status||o.type!==this._status.type||o.connecting!==this._status.connecting||o.upgrading!==this._status.upgrading||o.hasAudio!==this._status.hasAudio||o.inApp!==this._status.inApp||o.unavailable!==this._status.unavailable||o.disconnected!==this._status.disconnected)&&(this._status=o,h(this,"camera-stream-status-changed",o))}_computeStatus(e,t){let i=t===_&&this._loadedStreams.has(_),o=t==="hls"&&this._hlsInApp;return!this._connection.connected&&!i?{connecting:!1,hasAudio:!1,inApp:o,disconnected:"home_assistant",unavailable:this._unavailable}:this._unavailable?{connecting:!1,hasAudio:!1,unavailable:!0}:this._webRtcFailed?{connecting:!1,hasAudio:!1,disconnected:"stream_failed"}:{...se(e,this._loadedStreams,this._hlsStreams,this._webRtcStreams),inApp:o}}render(){if(!this.stateObj)return H;let e=this._currentStreams();return P`${Xt(e,t=>t.type+this.stateObj.entity_id,t=>this._renderStream(t))}`}_renderStream(e){if(!this.stateObj)return H;if(e.type===x){let t=oe(this.stateObj),i=this._connected?t&&this._connection.hassUrl(t):this._posterUrl;return i?this.mjpegVideo?P`<ha-mjpeg-player
          .src=${i}
          .alt=${`Preview of the ${this._formatters?.formatEntityName(this.stateObj)??""} camera.`}
          .aspectRatio=${this.aspectRatio}
          .fitMode=${this.fitMode}
          @load=${this._handleMjpegLoad}
        ></ha-mjpeg-player>`:this._mjpegImageFailed?P`<ha-camera-placeholder
          style=${Ie({aspectRatio:this.aspectRatio??16/9})}
        ></ha-camera-placeholder>`:P`<img
        .src=${i}
        style=${Ie({aspectRatio:this.aspectRatio,objectFit:this.fitMode})}
        alt=${`Preview of the ${this._formatters?.formatEntityName(this.stateObj)??""} camera.`}
        @load=${this._handleImageLoad}
        @error=${this._handleImageError}
      />`:H}return e.type==="hls"?P`<ha-hls-player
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
      ></ha-hls-player>`:e.type===_?P`<ha-web-rtc-player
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
      ></ha-web-rtc-player>`:H}_currentStreams(){return this._unavailable?[]:this._streams(this._capabilities?.frontend_stream_types,this._hlsStreams,this._webRtcStreams)}_clearCapabilities(){return this._capabilities=void 0,this._resetStreams(),++this._capabilitiesRequest}async _getCapabilities(){let e=this._clearCapabilities();if(!te(this.stateObj,2)){this._capabilities={frontend_stream_types:[],two_way_audio:!1};return}let t=await de(this._api,this.stateObj.entity_id);e===this._capabilitiesRequest&&(this._capabilities=t)}_resetStreams(){this._hlsStreams=void 0,this._webRtcStreams=void 0,this._loadedStreams=new Set,this._hlsInApp=!1,this._webRtcFailed=!1,this._mjpegImageFailed=!1,this._mjpegPlayer?.restart()}_restartMjpeg(){this._setLoaded(x,!1),this._mjpegImageFailed=!1,this._mjpegPlayer?.restart()}_setLoaded(e,t){if(this._loadedStreams.has(e)===t)return;let i=new Set(this._loadedStreams);t?i.add(e):i.delete(e),this._loadedStreams=i}async _getPosterUrl(){let e=this.stateObj.entity_id,t;try{t=await ae(this._thumbnailApi(this._api,this._connection),e,this.clientWidth,this.clientHeight)}catch{}if(!this.measurePoster){this.stateObj?.entity_id===e&&(this._posterUrl=t);return}let i=t?await ee(t):void 0;this.stateObj?.entity_id===e&&(this._posterUrl=t,h(this,"camera-poster-size-changed",{size:i?.naturalWidth?{width:i.naturalWidth,height:i.naturalHeight}:void 0},{bubbles:!1,composed:!1}))}_handleImageLoad(){this._setLoaded(x,!0),h(this,"load")}_handleImageError(){this._mjpegImageFailed=!0,this._setLoaded(x,!1)}_handleMjpegLoad(){this._setLoaded(x,!0)}_handleHlsLoad(){this._setLoaded("hls",!0)}_handleExoPlayerChanged(e){this._hlsInApp=e.detail.active}_handleWebRtcLoad(){this._webRtcFailed=!1,this._setLoaded(_,!0)}_handleHlsStreams(e){this._hlsStreams=e.detail,e.detail.hasVideo||this._setLoaded("hls",!1)}_handleWebRtcStreams(e){if(!e.detail.hasVideo&&!e.detail.hasAudio&&this._capabilities?.frontend_stream_types.length===1&&typeof RTCPeerConnection<"u"){this._webRtcFailed=!0,this._setLoaded(_,!1);return}this._webRtcStreams=e.detail,e.detail.hasVideo||this._setLoaded(_,!1)}};p.styles=Yt`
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
  `,n([g(),f({context:z,subscribe:!0})],p.prototype,"_config",2),n([g(),f({context:L,subscribe:!0})],p.prototype,"_api",2),n([g(),f({context:I,subscribe:!0})],p.prototype,"_connection",2),n([g(),f({context:ue,subscribe:!0})],p.prototype,"_formatters",2),n([R({attribute:!1})],p.prototype,"stateObj",2),n([R({attribute:!1})],p.prototype,"aspectRatio",2),n([R({attribute:!1})],p.prototype,"fitMode",2),n([R({type:Boolean,attribute:"controls"})],p.prototype,"controls",2),n([R({type:Boolean,attribute:"muted"})],p.prototype,"muted",2),n([R({type:Boolean,attribute:"allow-exoplayer"})],p.prototype,"allowExoPlayer",2),n([R({type:Boolean,attribute:"mjpeg-video"})],p.prototype,"mjpegVideo",2),n([R({type:Boolean,attribute:"measure-poster"})],p.prototype,"measurePoster",2),n([g()],p.prototype,"_posterUrl",2),n([g()],p.prototype,"_connected",2),n([g()],p.prototype,"_capabilities",2),n([g()],p.prototype,"_hlsStreams",2),n([g()],p.prototype,"_webRtcStreams",2),n([g()],p.prototype,"_loadedStreams",2),n([g()],p.prototype,"_hlsInApp",2),n([g()],p.prototype,"_webRtcFailed",2),n([g()],p.prototype,"_mjpegImageFailed",2),n([Q("ha-web-rtc-player")],p.prototype,"_webRtcPlayer",2),n([Q("ha-mjpeg-player")],p.prototype,"_mjpegPlayer",2),n([Q("ha-hls-player:not(.hidden), ha-web-rtc-player:not(.hidden), ha-mjpeg-player")],p.prototype,"_visiblePlayer",2),p=n([Jt("ha-camera-stream")],p);export{p as HaCameraStream};
