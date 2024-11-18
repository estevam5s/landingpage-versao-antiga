const g=function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerpolicy&&(o.referrerPolicy=n.referrerpolicy),n.crossorigin==="use-credentials"?o.credentials="include":n.crossorigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=a(n);fetch(n.href,o)}};g();const d=document.querySelector("#events-container"),l=document.querySelector("#eventAmt"),p=(e,t)=>Math.floor(Math.random()*(t-e+1))+e,f=e=>["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][e],m=e=>["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e],h=e=>e<12,c=e=>e<=12?e:e-12,$=e=>e===0?"00":e;function r(e){const t=c(e.getHours())===0?!1:c(e.getHours()),a=$(e.getMinutes()),s=`<small>${h(e.getHours())?"AM":"PM"}</small>`,n=t&&`${t}:${a}${s}`;return{month:f(e.getMonth()),weekday:m(e.getDay()),time:n,date:e.getDate()}}function y(e){const t=e.start.dateTime?r(new Date(e.start.dateTime)):r(new Date(`${e.start.date}T00:00:00`)),a=e.end.dateTime?r(new Date(e.end.dateTime)):r(new Date(`${e.end.date}T00:00:00`));let s;return t.date!==a.date?s=`${t.month} ${t.date}\u2013${a.month} ${a.date}`:t.time?s=`${t.weekday}, ${t.time}\u2013${a.time}`:s=`${t.month} ${t.date}`,{name:e.summary,description:e.description,location:e.location,start:t,end:a,dateRange:s,link:e.htmlLink}}function v(e,t){const a=["blue","amber","rose","indigo","pink"],s=a[p(0,a.length-1)];return`<article class="bg-white dark:bg-slate-800 shadow-xl shadow-slate-200 dark:shadow-slate-800 rounded-lg">
          <div class="p-3 shadow bg-${s}-500 text-indigo-50 uppercase grid place-items-center rounded-t-lg">
            <div class="text-sm">${e.start.month}</div>
            <div class="text-3xl font-bold">${e.start.date}</div>
          </div>
          <div class="p-4 md:p-6 lg:p-8 grid gap-4 md:gap-6">
            <div class="grid gap-1">
              <p class="text-slate-400 text-sm">${e.dateRange}</p>
              <h2 class="font-bold text-2xl">
              <a href="${e.link}">${e.name}</a>
              ${e.location?`<p class="text-slate-400 text-sm">${e.location}</p>`:""}
              </h2>
              ${e.description?`<div class="grid gap-1">
                <button class="text-slate-400 flex gap-1 items-center cursor-pointer" aria-expanded="false" aria-controls="details-${t}" id="btn-${t}">
                  <p class="pointer-events-none">See details</p>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 pointer-events-none transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div class="grid gap-1 hidden" id="details-${t}" aria-labelledby="btn-${t}">
                  <p class="text-slate-400">${e.description}</p>
                </div>
              </div>
            </div>`:'<div class="h-4"></div>'}
            <a href="${e.link}" class="bg-${s}-500 rounded-md px-4 py-2 text-${s}-50 shadow-2xl shadow-${s}-200 dark:shadow-none text-center font-bold hover:shadow-none ring ring-offset-0 ring-${s}-500 focus:outline-none focus:ring-offset-2">View Event</a>
          </div>
        </article>`}async function u(e=8){try{const s=(await(await fetch(`/api/calFetch?maxResults=${e}`)).json()).map(n=>y(n));d.innerHTML=s.map((n,o)=>v(n,o)).join("")}catch(t){d.innerHTML='<p class="text-center text-3xl">\u{1F640} Something went wrong!</p>',console.log(t)}}u();d.addEventListener("click",e=>{e.target.hasAttribute("aria-expanded")&&(e.target.setAttribute("aria-expanded",e.target.getAttribute("aria-expanded")==="false"?"true":"false"),e.target.querySelector("svg").classList.toggle("rotate-180"),e.target.nextElementSibling.classList.toggle("hidden"))});l.addEventListener("change",e=>u(l.value));
