/* The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

Copyright (c) 2017 Dailymotion (http://www.dailymotion.com)

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

src/remux/mp4-generator.js and src/demux/exp-golomb.ts implementation in this project
are derived from the HLS library for video.js (https://github.com/videojs/videojs-contrib-hls)

That work is also covered by the Apache 2 License, following copyright:
Copyright (c) 2013-2015 Brightcove


THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
import{c as w,d as u,e as k,f as z,h as L,i as q}from"./chunk-UXI62FKP.js";var H={ko:"Meta Quest\uB85C \uBCF4\uB0B4\uAE30",en:"Send to Meta Quest",ja:"Meta Quest \u306B\u9001\u308B","zh-Hans":"\u53D1\u9001\u5230 Meta Quest","zh-Hant":"\u50B3\u9001\u81F3 Meta Quest",es:"Enviar a Meta Quest",fr:"Envoyer vers Meta Quest",de:"An Meta Quest senden"},S={ko:["VR \uD654\uC9C8","\uBD80\uB4DC\uB7EC\uC6B4 \uC6C0\uC9C1\uC784","\uADE0\uD615","\uACE0\uD654\uC9C8"],en:["VR quality","Smooth motion","Balanced","High detail"],ja:["VR \u753B\u8CEA","\u6ED1\u3089\u304B\u306A\u52D5\u304D","\u30D0\u30E9\u30F3\u30B9","\u9AD8\u753B\u8CEA"],"zh-Hans":["VR \u753B\u8D28","\u6D41\u7545","\u5747\u8861","\u9AD8\u6E05"],"zh-Hant":["VR \u756B\u8CEA","\u6D41\u66A2","\u5747\u8861","\u9AD8\u756B\u8CEA"],es:["Calidad de RV","Fluidez","Equilibrada","Alta calidad"],fr:["Qualit\xE9 VR","Fluidit\xE9","\xC9quilibr\xE9e","Haute qualit\xE9"],de:["VR-Qualit\xE4t","Fl\xFCssig","Ausgewogen","Hohe Qualit\xE4t"]},Q={ko:["VR\uB85C \uC785\uC7A5","\uC77C\uBC18 \uC804\uC2DC \uBCF4\uAE30","\uBC14\uB2E5\uC758 \uC6D0\uC774\uB098 \uBA54\uB274\uB97C \uAC00\uB9AC\uCF1C \uD2B8\uB9AC\uAC70\uB97C \uB204\uB974\uAC70\uB098 \uC190\uAC00\uB77D\uC744 \uB9DE\uB300\uC138\uC694. \uC785\uB825 \uC7A5\uCE58\uAC00 \uC5C6\uC73C\uBA74 \uD654\uBA74 \uC911\uC559\uC5D0 1.5\uCD08\uAC04 \uB9DE\uCDB0 \uBCF4\uC138\uC694.","\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 VR\uC744 \uC2DC\uC791\uD560 \uC218 \uC5C6\uC5B4\uC694. \uD5E4\uB4DC\uC14B\uC5D0\uC11C WebXR\uC744 \uC9C0\uC6D0\uD558\uB294 \uBE0C\uB77C\uC6B0\uC800\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694.","VR \uAD8C\uD55C\uACFC \uD5E4\uB4DC\uC14B \uC5F0\uACB0\uC744 \uD655\uC778\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."],en:["Enter VR","View on screen","Point at a floor circle or the menu and press the trigger or pinch. Without a controller or hands, hold the target in the centre for 1.5 seconds.","VR is not available here. Open this page in a WebXR browser with a headset.","Check your headset and VR permissions, then try again."],ja:["VR\u3067\u5165\u5834","\u901A\u5E38\u7248\u3092\u898B\u308B","\u5E8A\u306E\u5186\u3084\u30E1\u30CB\u30E5\u30FC\u3092\u6307\u3057\u3001\u30C8\u30EA\u30AC\u30FC\u3092\u62BC\u3059\u304B\u6307\u3092\u3064\u307E\u307F\u307E\u3059\u3002\u5165\u529B\u6A5F\u5668\u304C\u306A\u3044\u5834\u5408\u306F\u8996\u91CE\u306E\u4E2D\u592E\u306B1.5\u79D2\u5408\u308F\u305B\u307E\u3059\u3002","\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306FVR\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30D8\u30C3\u30C9\u30BB\u30C3\u30C8\u3067WebXR\u5BFE\u5FDC\u30D6\u30E9\u30A6\u30B6\u3092\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002","\u30D8\u30C3\u30C9\u30BB\u30C3\u30C8\u306E\u63A5\u7D9A\u3068VR\u306E\u6A29\u9650\u3092\u78BA\u8A8D\u3057\u3001\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002"],"zh-Hans":["\u8FDB\u5165 VR","\u666E\u901A\u6A21\u5F0F","\u5BF9\u51C6\u5730\u9762\u5706\u5708\u6216\u83DC\u5355\uFF0C\u6309\u6273\u673A\u6216\u634F\u5408\u624B\u6307\u3002\u6CA1\u6709\u8F93\u5165\u8BBE\u5907\u65F6\uFF0C\u5C06\u76EE\u6807\u4FDD\u6301\u5728\u89C6\u91CE\u4E2D\u592E 1.5 \u79D2\u3002","\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 VR\u3002\u8BF7\u5728\u5934\u663E\u4E2D\u4F7F\u7528\u652F\u6301 WebXR \u7684\u6D4F\u89C8\u5668\u3002","\u8BF7\u68C0\u67E5\u5934\u663E\u8FDE\u63A5\u548C VR \u6743\u9650\uFF0C\u7136\u540E\u91CD\u8BD5\u3002"],"zh-Hant":["\u9032\u5165 VR","\u4E00\u822C\u6A21\u5F0F","\u5C0D\u6E96\u5730\u9762\u5713\u5708\u6216\u9078\u55AE\uFF0C\u6309\u4E0B\u6273\u6A5F\u6216\u634F\u5408\u624B\u6307\u3002\u6C92\u6709\u8F38\u5165\u88DD\u7F6E\u6642\uFF0C\u5C07\u76EE\u6A19\u4FDD\u6301\u5728\u8996\u91CE\u4E2D\u592E 1.5 \u79D2\u3002","\u76EE\u524D\u7684\u700F\u89BD\u5668\u4E0D\u652F\u63F4 VR\u3002\u8ACB\u5728\u982D\u6234\u88DD\u7F6E\u4F7F\u7528\u652F\u63F4 WebXR \u7684\u700F\u89BD\u5668\u3002","\u8ACB\u6AA2\u67E5\u982D\u6234\u88DD\u7F6E\u548C VR \u6B0A\u9650\u5F8C\u91CD\u8A66\u3002"],es:["Entrar en VR","Ver en pantalla","Apunta al c\xEDrculo o al men\xFA y pulsa el gatillo o junta los dedos. Sin mando ni manos, centra el objetivo durante 1,5 segundos.","Abre esta p\xE1gina en un navegador WebXR con un visor de VR.","Revisa el visor y los permisos de VR e int\xE9ntalo de nuevo."],fr:["Entrer en VR","Voir sur \xE9cran","Visez un cercle ou le menu et appuyez sur la g\xE2chette ou pincez les doigts. Sans commande, centrez la cible pendant 1,5 seconde.","Ouvrez cette page dans un navigateur WebXR avec un casque VR.","V\xE9rifiez le casque et les autorisations VR, puis r\xE9essayez."],de:["VR starten","Am Bildschirm ansehen","Auf einen Kreis oder das Men\xFC zeigen und den Ausl\xF6ser dr\xFCcken oder die Finger zusammenf\xFChren. Ohne Eingabeger\xE4t das Ziel 1,5 Sekunden in der Mitte halten.","\xD6ffne die Seite mit einem VR-Headset in einem WebXR-Browser.","Pr\xFCfe das Headset und die VR-Berechtigungen und versuche es erneut."]};function C(e,a){let n=u(new URL("./",e),a),i=new URL("https://www.oculus.com/open_url/");return i.searchParams.set("url",n.href),i.href}var s=e=>document.getElementById(e),m=new URL(location.href),V=w(m.searchParams.get("lang")),g=s("enter"),X=s("status"),y=s("web"),d=s("language"),f=s("send"),R=s("quality"),c,o=!1,r=V.lang,t="checking",M=0;function l(){let e=L(r),[a,n,i,p,v]=Q[r];document.documentElement.lang=r,document.title=e.title+" \xB7 VR",s("title").textContent=q[r].lines.join(`
`),y.textContent=n;let h=t==="unsupported"||t==="blocked";f.hidden=!h,s("qualityRow").hidden=t==="checking"||h||t==="failed",s("hint").textContent=t==="checking"||h?"":i,j(o?"VR \u2026":h?"VR \xB7 "+e.retry:t==="failed"?e.retry:a,o),X.textContent={unsupported:p,blocked:v,denied:v,failed:e.error,loading:e.loading+"  "+M+"%"}[t]??""}function W(e){r=e.lang;let[a,...n]=S[r];s("qualityRow").querySelector("span").textContent=a,n.forEach((i,p)=>{R.options[p].textContent=i}),f.href=C(m,e.mode),f.querySelector("span").textContent=H[r],y.href=u(new URL("../",m),e.mode),z([d],e),l(),c?.translate(r)}W(V);var A=k(V,W);d.onchange=()=>{let e=d.value;try{history.replaceState(history.state,"",u(location.href,e))}catch{}A(e)};function j(e,a=!1){g.disabled=a,g.textContent=e,g.classList.toggle("primary",!a),y.classList.toggle("primary",a)}async function b(){if(c||o)return;o=!0,t="checking",l();let e;try{let n=await Promise.race([navigator.xr?.isSessionSupported("immersive-vr"),new Promise(i=>{e=setTimeout(()=>i(null),5e3)})]);n||(t=n===null?"blocked":"unsupported")}catch{t="blocked"}finally{clearTimeout(e)}if(t!=="checking"){o=!1,l();return}t="loading";let a=n=>{M=n,l()};a(0);try{let{prepare:n}=await import("./room-YWI7VW4H.js");c=await n(r,a),await c.translate(r),t="ready"}catch(n){console.error(n),t="failed"}o=!1,l()}g.onclick=async()=>{if(!o){if(t==="unsupported"||t==="blocked")return b();if(!c)return location.reload();o=!0,R.disabled=d.disabled=!0,t="ready",l();try{await c.enter(R.value)}catch(e){console.error(e),t="denied"}finally{R.disabled=d.disabled=!1,o=!1,l()}}};navigator.xr?.addEventListener?.("devicechange",b);b();
