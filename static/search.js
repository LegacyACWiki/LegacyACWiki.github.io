
(function(){
  var T=null, box, sug, sel=-1, items=[];
  function load(cb){ if(T) return cb(); var s=document.createElement('script'); s.src='/static/titles.js';
    s.onload=function(){T=window.ACW_TITLES; cb();}; document.head.appendChild(s); }
  function norm(s){ return s.toLowerCase().replace(/_/g,' ').trim(); }
  function find(q, max){ q=norm(q); if(!q) return []; var a=[], b=[];
    for(var i=0;i<T.length;i++){ var t=norm(T[i][0]); if(t.indexOf(q)===0) a.push(T[i]); else if(t.indexOf(q)>0) b.push(T[i]);
      if(a.length>=max) break; }
    return a.concat(b).slice(0,max); }
  function render(){ if(!items.length){ sug.innerHTML=''; return; }
    sug.innerHTML='<ul>'+items.map(function(it,i){ return '<li'+(i===sel?' class="sel"':'')+'><a href="'+it[1]+'">'+
      it[0].replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</a></li>'; }).join('')+'</ul>'; }
  window.ACW_find=function(q,max,cb){ load(function(){ cb(find(q,max)); }); };
  document.addEventListener('DOMContentLoaded', init); if(document.readyState!=='loading') init();
  var NAV={"Home":"/wiki/Home.html","Quests":"/wiki/Quests.html","Creatures":"/wiki/Creatures.html","Items":"/wiki/Items.html","Locations":"/wiki/Locations.html","Tailoring":"/wiki/Tailoring.html","Patches":"/wiki/Patches.html","Live Events":"/wiki/Live_Event.html","Getting Started":"/wiki/Category~3AGetting_Started.html"};
  function fixNav(){ var a=document.querySelectorAll('#p-navigation a'); for(var i=0;i<a.length;i++){ var u=NAV[a[i].textContent.trim()]; if(u){ a[i].href=u; a[i].className=''; } } }
  function init(){ if(box) return; fixNav();
    var ps=document.getElementById('p-search'); if(ps && ps.parentNode!==document.body) document.body.appendChild(ps);
    box=document.getElementById('searchInput'); sug=document.getElementById('acw-suggest'); if(!box) return;
    box.addEventListener('focus', function(){ load(function(){}); });
    box.addEventListener('input', function(){ load(function(){ sel=-1; items=find(box.value,12); render(); }); });
    box.addEventListener('keydown', function(e){
      if(e.key==='ArrowDown'){ sel=Math.min(sel+1,items.length-1); render(); e.preventDefault(); }
      else if(e.key==='ArrowUp'){ sel=Math.max(sel-1,-1); render(); e.preventDefault(); }
      else if(e.key==='Enter'){ var q=norm(box.value);
        var pick = sel>=0 ? items[sel] : items.filter(function(it){ return norm(it[0])===q; })[0];
        if(pick){ location.href=pick[1]; e.preventDefault(); } } });
    document.addEventListener('click', function(e){ if(!sug.contains(e.target) && e.target!==box){ items=[]; render(); } });
  }
})();
