const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/style-CsUDhMuy.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new Map;function t(t){if(!t||typeof t.id!=`string`||typeof t.mount!=`function`)throw Error(`registerGame: اللعبة تحتاج id و mount على الأقل`);return e.set(t.id,t),t}function n(){return[...e.values()]}function r(t){return e.get(t)||null}var i=null;function a(e,t,{onExit:n}={}){o();let r={exit(){typeof n==`function`&&n()},setHint(e){let t=document.querySelector(`[data-hint]`);t&&(t.textContent=e||``)}},a=e.mount(t,r);return i=()=>{try{typeof a==`function`&&a()}catch(e){console.error(`game cleanup failed`,e)}try{typeof e.unmount==`function`&&e.unmount(t)}catch(e){console.error(`game unmount failed`,e)}t.replaceChildren()},r}function o(){if(!i)return;let e=i;i=null,e()}var s=`a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])`,c={ArrowUp:`up`,ArrowDown:`down`,ArrowLeft:`left`,ArrowRight:`right`,Up:`up`,Down:`down`,Left:`left`,Right:`right`},l={37:`left`,38:`up`,39:`right`,40:`down`},u=new Set([13]),d=new Set([`Escape`,`Esc`,`Backspace`,`BrowserBack`,`GoBack`,`Exit`]),f=new Set([27,8,461,10009,166]);function p(e){let t=e.getBoundingClientRect();return t.width>0&&t.height>0}function m(e){let t=e.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}function h(e){return[...e.querySelectorAll(s)].filter(p)}function g(e){let[t]=h(e);return t&&t.focus(),t||null}function _(e,t){let n=h(e);if(!n.length)return null;let r=document.activeElement;if(!n.includes(r))return n[0].focus(),n[0];let i=m(r),a=null,o=1/0;for(let e of n){if(e===r)continue;let n=m(e),s=n.x-i.x,c=n.y-i.y,l=t===`left`||t===`right`,u=t===`left`?-s:t===`right`?s:t===`up`?-c:c;if(u<=4)continue;let d=u+Math.abs(l?c:s)*2;d<o&&(o=d,a=e)}return a&&a.focus(),a}function v(e,{onBack:t}={}){let n=n=>{if(n.defaultPrevented||n.altKey||n.ctrlKey||n.metaKey)return;let r=c[n.key]||l[n.keyCode];if(r)n.preventDefault(),_(e,r);else if(n.key===`Enter`||n.key===` `||n.key===`Spacebar`||u.has(n.keyCode)){let t=document.activeElement;if(!t||!e.contains(t)||n.key===`Enter`)return;n.preventDefault(),t.click()}else(d.has(n.key)||f.has(n.keyCode))&&typeof t==`function`&&(n.preventDefault(),t())};return document.addEventListener(`keydown`,n),()=>document.removeEventListener(`keydown`,n)}var y=`/ard-almarah-preview/assets/hero-CLDdwZDr.png`,b=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20aria-hidden='true'%20width='32'%20height='32'%20viewBox='0%200%20256%20256'%3e%3cpath%20fill='%23F7DF1E'%20d='M0%200h256v256H0V0Z'/%3e%3cpath%20d='m67.312%20213.932l19.59-11.856c3.78%206.701%207.218%2012.371%2015.465%2012.371c7.905%200%2012.89-3.092%2012.89-15.12v-81.798h24.057v82.138c0%2024.917-14.606%2036.259-35.916%2036.259c-19.245%200-30.416-9.967-36.087-21.996m85.07-2.576l19.588-11.341c5.157%208.421%2011.859%2014.607%2023.715%2014.607c9.969%200%2016.325-4.984%2016.325-11.858c0-8.248-6.53-11.17-17.528-15.98l-6.013-2.58c-17.357-7.387-28.87-16.667-28.87-36.257c0-18.044%2013.747-31.792%2035.228-31.792c15.294%200%2026.292%205.328%2034.196%2019.247l-18.732%2012.03c-4.125-7.389-8.591-10.31-15.465-10.31c-7.046%200-11.514%204.468-11.514%2010.31c0%207.217%204.468%2010.14%2014.778%2014.608l6.014%202.577c20.45%208.765%2031.963%2017.7%2031.963%2037.804c0%2021.654-17.012%2033.51-39.867%2033.51c-22.339%200-36.774-10.654-43.819-24.574'/%3e%3c/svg%3e`,x=`/ard-almarah-preview/assets/vite-BF8QNONU.svg`;function S(e){let t=0,n=n=>{t=n,e.innerHTML=`Count is ${t}`};e.addEventListener(`click`,()=>n(t+1)),n(0)}var C=`modulepreload`,w=function(e){return`/ard-almarah-preview/`+e},T={},E={},D=function(e){return e.pathname.endsWith(`.css`)},O=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},k=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=w(t,n);let r=s(t),i=D(r);return O(T,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?E[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:C,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete E[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(E[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},A=`
<section id="center">
  <div class="hero">
    <img src="${y}" class="base" width="170" height="179">
    <img src="${b}" class="framework" alt="JavaScript logo"/>
    <img src="${x}" class="vite" alt="Vite logo" />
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
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
    <h2>Documentation</h2>
    <p>Your questions, answered</p>
    <ul>
      <li>
        <a href="https://vite.dev/" target="_blank">
          <img class="logo" src="${x}" alt="" />
          Explore Vite
        </a>
      </li>
      <li>
        <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
          <img class="button-icon" src="${b}" alt="">
          Learn more
        </a>
      </li>
    </ul>
  </div>
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2>Connect with us</h2>
    <p>Join the Vite community</p>
    <ul>
      <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
      <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`,j=!1;async function M(e){j||=(await k(()=>Promise.resolve({}),__vite__mapDeps([0])),!0);let t=document.createElement(`div`);return t.id=`app`,t.innerHTML=A,e.append(t),S(t.querySelector(`#counter`)),()=>{e.replaceChildren()}}var N={appTitle:`الألعاب`,menuTitle:`اختر لعبة`,menuEmpty:`ما في ألعاب بعد.`,originalLink:`الصفحة الأصلية`,originalTitle:`الصفحة الأصلية`,back:`رجوع للقائمة`,hintMenu:`تنقّل بالأسهم واختَر بـ Enter، أو اضغط بإصبعك.`,hintGame:`ترجع للقائمة بزر «رجوع للقائمة» أو بمفتاح Escape أو زر الرجوع على الريموت.`,gameNotFound:`هاي اللعبة غير موجودة.`,counterTitle:`العدّاد`,counterDescription:`زر بسيط يزيد العدد مع كل ضغطة. أول لعبة تجريبية داخل النظام.`,counterHint:`اضغط الزر باللمس أو بـ Enter. الرجوع بزر «رجوع للقائمة» أو Escape.`};function P(e){e.id=`shell`,e.className=`app`,e.replaceChildren(),e.innerHTML=`
    <header class="app-header">
      <h1 class="app-title">${N.appTitle}</h1>
      <a class="nav-link" href="#/original">${N.originalLink}</a>
    </header>
    <main class="app-main" data-view-root></main>
    <footer class="app-footer"><p class="app-hint" data-hint></p></footer>
  `;let t=e.querySelector(`[data-view-root]`),i=e.querySelector(`[data-hint]`),s=null,c=null;v(e,{onBack:()=>{typeof c==`function`&&c()}});let l=e=>{i.textContent=e||``},u=()=>{if(s){let e=s;s=null,e()}o(),t.replaceChildren()},d=e=>{let t=document.createElement(`div`);return t.className=`view-bar`,t.innerHTML=`
      <button class="btn-back" type="button" data-back>${N.back}</button>
      <h2 class="view-title">${e}</h2>
    `,t.querySelector(`[data-back]`).addEventListener(`click`,()=>{window.location.hash=`#/menu`}),t};return{showMenu:()=>{u();let e=n(),r=document.createElement(`section`);if(r.className=`menu`,r.innerHTML=`<h2 class="menu-title">${N.menuTitle}</h2>`,e.length){let t=document.createElement(`ul`);t.className=`menu-grid`;for(let n of e){let e=document.createElement(`li`);e.className=`menu-item`,e.innerHTML=`
          <a class="game-card" href="#/play/${encodeURIComponent(n.id)}" data-game-id="${n.id}">
            <span class="game-card-icon" aria-hidden="true">${n.icon||`🎮`}</span>
            <span class="game-card-title">${n.title}</span>
            <span class="game-card-desc">${n.description||``}</span>
          </a>
        `,t.append(e)}r.append(t)}else{let e=document.createElement(`p`);e.className=`menu-empty`,e.textContent=N.menuEmpty,r.append(e)}t.append(r),l(N.hintMenu),g(r)},showGame:e=>{u();let n=r(e),i=document.createElement(`section`);if(i.className=`game`,i.append(d(n?n.title:N.gameNotFound)),!n){t.append(i),l(``),g(i);return}let o=document.createElement(`div`);o.className=`game-stage`,i.append(o),t.append(i),a(n,o,{onExit:()=>{window.location.hash=`#/menu`}}),l(n.hint||N.hintGame);let[s]=h(o);s?s.focus():g(i)},showOriginal:async()=>{u();let e=document.createElement(`section`);e.className=`original`,e.append(d(N.originalTitle));let n=document.createElement(`div`);n.className=`original-body`,e.append(n),t.append(e),l(``),g(e),s=await M(n)},setHint:l,focusMenu:()=>{let e=t.querySelector(`.menu`);e&&g(e)},bindBack:e=>{c=e}}}function F(e){let t=`#${e}`;window.location.hash!==t&&(window.location.hash=t)}function I(){let e=window.location.hash.replace(/^#/,``).split(`/`).filter(Boolean);return e[0]===`play`&&e[1]?{name:`game`,id:decodeURIComponent(e[1])}:e[0]===`original`?{name:`original`}:{name:`menu`}}function L(e){let t=()=>{let t=I();t.name===`game`?e.showGame(t.id):t.name===`original`?e.showOriginal():e.showMenu()};return window.addEventListener(`hashchange`,t),e.bindBack(()=>{I().name===`menu`?e.focusMenu():F(`/menu`)}),document.title=N.appTitle,t(),t}t({id:`counter`,title:N.counterTitle,description:N.counterDescription,icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 12h8M12 8v8"/></svg>`,hint:N.counterHint,mount(e){let t=document.createElement(`div`);t.className=`counter-game`;let n=document.createElement(`button`);return n.type=`button`,n.className=`counter`,t.append(n),e.append(t),S(n),()=>{t.remove()}}}),L(P(document.querySelector(`#app`)));