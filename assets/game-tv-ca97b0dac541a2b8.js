
(function () {
  var el = window.Element.prototype;
  if (!el.replaceChildren) el.replaceChildren = function () {
    while (this.firstChild) this.removeChild(this.firstChild);
    for (var i = 0; i < arguments.length; i++) this.append(arguments[i]);
  };
  if (!el.append) el.append = function () {
    for (var i = 0; i < arguments.length; i++) {
      var value = arguments[i];
      this.appendChild(typeof value === 'object' && value !== null && typeof value.nodeType === 'number' ? value : this.ownerDocument.createTextNode(String(value)));
    }
  };
  if (!el.remove) el.remove = function () {
    if (this.parentNode) this.parentNode.removeChild(this);
  };
  if (!Array.prototype.includes) Object.defineProperty(Array.prototype, 'includes', { configurable: true, writable: true, value: function (value, start) {
    var length = Number(this.length) || 0;
    var i = Number(start) || 0;
    i = i < 0 ? Math.max(0, length + Math.ceil(i)) : Math.floor(i);
    for (; i < length; i++) if (this[i] === value || (this[i] !== this[i] && value !== value)) return true;
    return false;
  } });
  if (window.NodeList && window.Symbol && Symbol.iterator && !NodeList.prototype[Symbol.iterator])
    Object.defineProperty(NodeList.prototype, Symbol.iterator, { configurable: true, writable: true, value: Array.prototype[Symbol.iterator] });
}());
(()=>{var K=Object.create;var U=Object.defineProperty;var L=Object.getOwnPropertyDescriptor;var N=Object.getOwnPropertyNames;var $=Object.getPrototypeOf,H=Object.prototype.hasOwnProperty;var J=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(r){throw e=0,r}};var Y=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of N(e))!H.call(t,o)&&o!==r&&U(t,o,{get:()=>e[o],enumerable:!(i=L(e,o))||i.enumerable});return t};var P=(t,e,r)=>(r=t!=null?K($(t)):{},Y(e||!t||!t.__esModule?U(r,"default",{value:t,enumerable:!0}):r,t));var v=(t,e,r)=>new Promise((i,o)=>{var s=f=>{try{d(r.next(f))}catch(m){o(m)}},p=f=>{try{d(r.throw(f))}catch(m){o(m)}},d=f=>f.done?i(f.value):Promise.resolve(f.value).then(s,p);d((r=r.apply(t,e)).next())});var R=J(()=>{var _=document.createElement("link");_.rel="stylesheet";_.href="/ard-almarah-preview/assets/style-CsUDhMuy.css";document.head.appendChild(_)});var k=new Map;function F(t){if(!t||typeof t.id!="string"||typeof t.mount!="function")throw new Error("registerGame: \u0627\u0644\u0644\u0639\u0628\u0629 \u062A\u062D\u062A\u0627\u062C id \u0648 mount \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644");return k.set(t.id,t),t}function I(){return[...k.values()]}function E(t){return k.get(t)||null}var b=null;function V(t,e,{onExit:r}={}){B();let i={exit(){typeof r=="function"&&r()},setHint(s){let p=document.querySelector("[data-hint]");p&&(p.textContent=s||"")}},o=t.mount(e,i);return b=()=>{try{typeof o=="function"&&o()}catch(s){console.error("game cleanup failed",s)}try{typeof t.unmount=="function"&&t.unmount(e)}catch(s){console.error("game unmount failed",s)}e.replaceChildren()},i}function B(){if(!b)return;let t=b;b=null,t()}var W='a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',Q={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Up:"up",Down:"down",Left:"left",Right:"right"},q={37:"left",38:"up",39:"right",40:"down"},Z=new Set([13]),ee=new Set(["Escape","Esc","Backspace","BrowserBack","GoBack","Exit"]),te=new Set([27,8,461,10009,166]);function ie(t){let e=t.getBoundingClientRect();return e.width>0&&e.height>0}function O(t){let e=t.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2}}function y(t){return[...t.querySelectorAll(W)].filter(ie)}function h(t){let[e]=y(t);return e&&e.focus(),e||null}function re(t,e){let r=y(t);if(!r.length)return null;let i=document.activeElement;if(!r.includes(i))return r[0].focus(),r[0];let o=O(i),s=null,p=Number.POSITIVE_INFINITY;for(let d of r){if(d===i)continue;let f=O(d),m=f.x-o.x,x=f.y-o.y,n=e==="left"||e==="right",a=e==="left"?-m:e==="right"?m:e==="up"?-x:x;if(a<=4)continue;let l=Math.abs(n?x:m),u=a+l*2;u<p&&(p=u,s=d)}return s&&s.focus(),s}function D(t,{onBack:e}={}){let r=i=>{if(i.defaultPrevented||i.altKey||i.ctrlKey||i.metaKey)return;let o=Q[i.key]||q[i.keyCode];if(o){i.preventDefault(),re(t,o);return}if(i.key==="Enter"||i.key===" "||i.key==="Spacebar"||Z.has(i.keyCode)){let p=document.activeElement;if(!p||!t.contains(p)||i.key==="Enter")return;i.preventDefault(),p.click();return}(ee.has(i.key)||te.has(i.keyCode))&&typeof e=="function"&&(i.preventDefault(),e())};return document.addEventListener("keydown",r),()=>document.removeEventListener("keydown",r)}var C="/ard-almarah-preview/assets/hero-tv-LLYD47OP.png";var G="/ard-almarah-preview/assets/javascript-tv-76UPNW5L.svg";var S="/ard-almarah-preview/assets/vite-tv-67OCDO4H.svg";function w(t){let e=0,r=i=>{e=i,t.innerHTML=`Count is ${e}`};t.addEventListener("click",()=>r(e+1)),r(0)}var se=`
<section id="center">
  <div class="hero">
    <img src="${C}" class="base" width="170" height="179">
    <img src="${G}" class="framework" alt="JavaScript logo"/>
    <img src="${S}" class="vite" alt="Vite logo" />
  </div>
  <div>
    <h1>Get started</h1>
    <p>Edit <code>src/main.js</code> and save to test <code>HMR</code></p>
  </div>
  <button id="counter" type="button" class="counter"></button>
</section>

<div class="ticks"></div>

<section id="next-steps">
  <div id="docs">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/ard-almarah-preview/icons.svg#documentation-icon"></use></svg>
    <h2>Documentation</h2>
    <p>Your questions, answered</p>
    <ul>
      <li>
        <a href="https://vite.dev/" target="_blank">
          <img class="logo" src="${S}" alt="" />
          Explore Vite
        </a>
      </li>
      <li>
        <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
          <img class="button-icon" src="${G}" alt="">
          Learn more
        </a>
      </li>
    </ul>
  </div>
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/ard-almarah-preview/icons.svg#social-icon"></use></svg>
    <h2>Connect with us</h2>
    <p>Join the Vite community</p>
    <ul>
      <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/ard-almarah-preview/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/ard-almarah-preview/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/ard-almarah-preview/icons.svg#x-icon"></use></svg>X.com</a></li>
      <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/ard-almarah-preview/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`,z=!1;function M(t){return v(this,null,function*(){z||(yield Promise.resolve().then(()=>P(R(),1)),z=!0);let e=document.createElement("div");return e.id="app",e.innerHTML=se,t.append(e),w(e.querySelector("#counter")),()=>{t.replaceChildren()}})}var c={appTitle:"\u0627\u0644\u0623\u0644\u0639\u0627\u0628",menuTitle:"\u0627\u062E\u062A\u0631 \u0644\u0639\u0628\u0629",menuEmpty:"\u0645\u0627 \u0641\u064A \u0623\u0644\u0639\u0627\u0628 \u0628\u0639\u062F.",originalLink:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629",originalTitle:"\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629",back:"\u0631\u062C\u0648\u0639 \u0644\u0644\u0642\u0627\u0626\u0645\u0629",hintMenu:"\u062A\u0646\u0642\u0651\u0644 \u0628\u0627\u0644\u0623\u0633\u0647\u0645 \u0648\u0627\u062E\u062A\u064E\u0631 \u0628\u0640 Enter\u060C \u0623\u0648 \u0627\u0636\u063A\u0637 \u0628\u0625\u0635\u0628\u0639\u0643.",hintGame:"\u062A\u0631\u062C\u0639 \u0644\u0644\u0642\u0627\u0626\u0645\u0629 \u0628\u0632\u0631 \xAB\u0631\u062C\u0648\u0639 \u0644\u0644\u0642\u0627\u0626\u0645\u0629\xBB \u0623\u0648 \u0628\u0645\u0641\u062A\u0627\u062D Escape \u0623\u0648 \u0632\u0631 \u0627\u0644\u0631\u062C\u0648\u0639 \u0639\u0644\u0649 \u0627\u0644\u0631\u064A\u0645\u0648\u062A.",gameNotFound:"\u0647\u0627\u064A \u0627\u0644\u0644\u0639\u0628\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629.",counterTitle:"\u0627\u0644\u0639\u062F\u0651\u0627\u062F",counterDescription:"\u0632\u0631 \u0628\u0633\u064A\u0637 \u064A\u0632\u064A\u062F \u0627\u0644\u0639\u062F\u062F \u0645\u0639 \u0643\u0644 \u0636\u063A\u0637\u0629. \u0623\u0648\u0644 \u0644\u0639\u0628\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0646\u0638\u0627\u0645.",counterHint:"\u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u0628\u0627\u0644\u0644\u0645\u0633 \u0623\u0648 \u0628\u0640 Enter. \u0627\u0644\u0631\u062C\u0648\u0639 \u0628\u0632\u0631 \xAB\u0631\u062C\u0648\u0639 \u0644\u0644\u0642\u0627\u0626\u0645\u0629\xBB \u0623\u0648 Escape."};function T(t){t.id="shell",t.className="app",t.replaceChildren(),t.innerHTML=`
    <header class="app-header">
      <h1 class="app-title">${c.appTitle}</h1>
      <a class="nav-link" href="#/original">${c.originalLink}</a>
    </header>
    <main class="app-main" data-view-root></main>
    <footer class="app-footer"><p class="app-hint" data-hint></p></footer>
  `;let e=t.querySelector("[data-view-root]"),r=t.querySelector("[data-hint]"),i=null,o=null;D(t,{onBack:()=>{typeof o=="function"&&o()}});let s=n=>{r.textContent=n||""},p=()=>{if(i){let n=i;i=null,n()}B(),e.replaceChildren()},d=n=>{let a=document.createElement("div");return a.className="view-bar",a.innerHTML=`
      <button class="btn-back" type="button" data-back>${c.back}</button>
      <h2 class="view-title">${n}</h2>
    `,a.querySelector("[data-back]").addEventListener("click",()=>{window.location.hash="#/menu"}),a};return{showMenu:()=>{p();let n=I(),a=document.createElement("section");if(a.className="menu",a.innerHTML=`<h2 class="menu-title">${c.menuTitle}</h2>`,n.length){let l=document.createElement("ul");l.className="menu-grid";for(let u of n){let g=document.createElement("li");g.className="menu-item",g.innerHTML=`
          <a class="game-card" href="#/play/${encodeURIComponent(u.id)}" data-game-id="${u.id}">
            <span class="game-card-icon" aria-hidden="true">${u.icon||"\u{1F3AE}"}</span>
            <span class="game-card-title">${u.title}</span>
            <span class="game-card-desc">${u.description||""}</span>
          </a>
        `,l.append(g)}a.append(l)}else{let l=document.createElement("p");l.className="menu-empty",l.textContent=c.menuEmpty,a.append(l)}e.append(a),s(c.hintMenu),h(a)},showGame:n=>{p();let a=E(n),l=document.createElement("section");if(l.className="game",l.append(d(a?a.title:c.gameNotFound)),!a){e.append(l),s(""),h(l);return}let u=document.createElement("div");u.className="game-stage",l.append(u),e.append(l),V(a,u,{onExit:()=>{window.location.hash="#/menu"}}),s(a.hint||c.hintGame);let[g]=y(u);g?g.focus():h(l)},showOriginal:()=>v(null,null,function*(){p();let n=document.createElement("section");n.className="original",n.append(d(c.originalTitle));let a=document.createElement("div");a.className="original-body",n.append(a),e.append(n),s(""),h(n),i=yield M(a)}),setHint:s,focusMenu:()=>{let n=e.querySelector(".menu");n&&h(n)},bindBack:n=>{o=n}}}function le(t){let e=`#${t}`;window.location.hash!==e&&(window.location.hash=e)}function j(){let e=window.location.hash.replace(/^#/,"").split("/").filter(Boolean);return e[0]==="play"&&e[1]?{name:"game",id:decodeURIComponent(e[1])}:e[0]==="original"?{name:"original"}:{name:"menu"}}function A(t){let e=()=>{let i=j();if(i.name==="game"){t.showGame(i.id);return}if(i.name==="original"){t.showOriginal();return}t.showMenu()},r=()=>{if(j().name==="menu"){t.focusMenu();return}le("/menu")};return window.addEventListener("hashchange",e),t.bindBack(r),document.title=c.appTitle,e(),e}var X={id:"counter",title:c.counterTitle,description:c.counterDescription,icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 12h8M12 8v8"/></svg>',hint:c.counterHint,mount(t){let e=document.createElement("div");e.className="counter-game";let r=document.createElement("button");return r.type="button",r.className="counter",e.append(r),t.append(e),w(r),()=>{e.remove()}}};F(X);var ce=T(document.querySelector("#app"));A(ce);})();
