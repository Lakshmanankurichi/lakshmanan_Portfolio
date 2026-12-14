(function(){
  "use strict";
  document.documentElement.classList.remove("no-js");
  /* mobile menu */
  var b=document.querySelector(".burger"),n=document.getElementById("nav");
  if(b&&n){
    b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o);b.textContent=o?"Close":"Menu";});
    n.addEventListener("click",function(e){if(e.target.tagName==="A"&&n.classList.contains("open")){n.classList.remove("open");b.setAttribute("aria-expanded","false");b.textContent="Menu";}});
  }
  /* reveal */
  var els=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{rootMargin:"0px 0px -8% 0px",threshold:.08});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add("in");});
  /* reading progress */
  var p=document.querySelector(".progress");
  if(p){var f=function(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;p.style.width=(m>0?h.scrollTop/m*100:0)+"%";};addEventListener("scroll",f,{passive:true});f();}
  /* active toc */
  var toc=document.querySelectorAll(".toc a");
  if(toc.length&&"IntersectionObserver" in window){
    var map={};toc.forEach(function(a){map[a.getAttribute("href").slice(1)]=a;});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){toc.forEach(function(a){a.classList.remove("on");});var a=map[e.target.id];if(a)a.classList.add("on");}});},{rootMargin:"-40% 0px -55% 0px"});
    Object.keys(map).forEach(function(id){var s=document.getElementById(id);if(s)so.observe(s);});
  }
  /* missing images */
  document.querySelectorAll(".frame img").forEach(function(img){
    function miss(){img.closest(".frame").classList.add("missing");img.remove();}
    if(img.complete&&img.naturalWidth===0&&img.getAttribute("src"))miss(); else img.addEventListener("error",miss);
  });
  document.querySelectorAll(".logos img,.tool img").forEach(function(img){img.addEventListener("error",function(){img.style.display="none";});});
  /* prototype player */
  document.querySelectorAll(".proto").forEach(function(pr){
    var btn=pr.querySelector(".proto-play");if(!btn)return;
    btn.addEventListener("click",function(){
      var st=pr.querySelector(".proto-stage"),f=document.createElement("iframe");
      f.src=pr.getAttribute("data-embed");f.title=pr.getAttribute("data-title")||"Prototype";f.allowFullscreen=true;f.setAttribute("allow","fullscreen");
      st.innerHTML="";st.appendChild(f);
    });
  });
  /* videos: play only when visible */
  var vids=document.querySelectorAll("video[data-auto]");
  if(vids.length&&"IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});}else v.pause();});},{threshold:.25});
    vids.forEach(function(v){vo.observe(v);});
  }
})();
