// script.js - page behaviors and demo data
document.addEventListener('DOMContentLoaded', function(){
  // reveal animation on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, {threshold:0.12});
  reveals.forEach(r=>io.observe(r));

  // Projects data (10 Java projects)
  const projects = [
    {id:'p1', title:'ServerBoost', tags:['Performance','Java','Spigot'], short:'Async chunk management and TPS stabilizer.', desc:'ServerBoost focust op automatische chunk-unloading, task batching en slimme cache om server-TPS te verbeteren.'},
    {id:'p2', title:'TradeMaster', tags:['Economy','Java','Bukkit'], short:'Configurable trading system with GUIs.', desc:'TradeMaster biedt veilige handelssystemen met anti-exploit checks en economy hooks.'},
    {id:'p3', title:'SkyWarsPlus', tags:['Minigame','Java','Paper'], short:'Team-based SkyWars with powerups.', desc:'Complete SkyWars plugin met matchmaking, lobbies en custom powerups.'},
    {id:'p4', title:'VoteRewardsX', tags:['Rewards','Java','MySQL'], short:'Reward system integrated with voting', desc:'Verwerkt votes van meerdere bronnen en geeft automatische beloningen via MySQL.'},
    {id:'p5', title:'AntiCheatLite', tags:['Security','Java','Spigot'], short:'Lightweight anti-cheat with low false positives', desc:'Realtime checks en heuristieken voor speed/flight/abuse detection.'},
    {id:'p6', title:'BuildGuard', tags:['Protection','Java','WorldGuard'], short:'Advanced build protection tools', desc:'Region-based protections met role-permissions en logging.'},
    {id:'p7', title:'AutoAnnouncer', tags:['Utility','Java'], short:'Custom scheduled announcements', desc:'Gebruiksgemak voor server announcements met placeholders en formatting.'},
    {id:'p8', title:'ShopBridge', tags:['Economy','Java','Shop'], short:'Integrates with multiple economy plugins', desc:'Brug tussen shop-plugins en custom item catalogs.'},
    {id:'p9', title:'QuestChain', tags:['Gameplay','Java'], short:'Configurable quest system', desc:'Design meerdere chained quests met rewards en conditions.'},
    {id:'p10', title:'WarpManager', tags:['Utility','Java'], short:'Fast warp management with cooldowns', desc:'Gebruiksvriendelijke warp-systemen met permission levels en async loading.'}
  ];

  // If on projects page, render cards
  const grid = document.getElementById('projects-grid');
  if(grid){
    projects.forEach(p=>{
      const div = document.createElement('article');
      div.className = 'card reveal';
      div.innerHTML = `
        <div class="title">${p.title}</div>
        <div class="meta">${p.tags.join(' • ')}</div>
        <div style="margin-bottom:8px">${p.short}</div>
        <div><a class="btn" href="javascript:void(0)" data-id="${p.id}">Bekijk details</a></div>
      `;
      grid.appendChild(div);
    });

    // add click handler to show modal-like details
    document.addEventListener('click', (e)=>{
      const a = e.target.closest('a[data-id]');
      if(!a) return;
      const id = a.dataset.id;
      const p = projects.find(x=>x.id===id);
      if(!p) return;
      showProjectDetail(p);
    });
  }

  // contact form demo (no backend) - show success message
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (ev)=>{
      ev.preventDefault();
      const status = document.getElementById('formStatus');
      status.textContent = 'Dankje! Je bericht is lokaal verwerkt (dit demo-bestand stuurt geen echte e-mail).';
      contactForm.reset();
    });
  }

  // simple project details overlay
  function showProjectDetail(p){
    let overlay = document.getElementById('pk-overlay');
    if(!overlay){
      overlay = document.createElement('div');
      overlay.id = 'pk-overlay';
      overlay.style.position='fixed';
      overlay.style.inset=0;
      overlay.style.display='grid';
      overlay.style.placeItems='center';
      overlay.style.background='linear-gradient(180deg, rgba(2,6,23,0.6), rgba(2,6,23,0.85))';
      overlay.style.zIndex=120;
      overlay.innerHTML = `
        <div style="max-width:900px;background:rgba(255,255,255,0.03);padding:20px;border-radius:12px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <div style="font-weight:800;font-size:20px" id="pk-title"></div>
            <button id="pk-close" class="btn">Close</button>
          </div>
          <div id="pk-body" style="color:rgba(234,240,255,0.85)"></div>
        </div>
      `;
      document.body.appendChild(overlay);
      document.getElementById('pk-close').addEventListener('click', ()=> overlay.remove());
    }
    document.getElementById('pk-title').textContent = p.title;
    document.getElementById('pk-body').innerHTML = `
      <div style="margin-bottom:8px;color:rgba(234,240,255,0.8)"><strong>Tags:</strong> ${p.tags.join(', ')}</div>
      <div style="margin-bottom:10px">${p.desc}</div>
      <div style="font-size:13px;color:rgba(234,240,255,0.7)">Technologieën: Java • Spigot/Paper • Maven • MySQL</div>
      <div style="margin-top:12px"><a class="btn btn-primary" href="mailto:thijskurk@example.com?subject=Interesse%20in%20${encodeURIComponent(p.title)}">Neem contact op</a></div>
    `;
  }

  // small animated moving background words
  const bgWords = document.querySelectorAll('.bg-words span');
  let t = 0;
  if(bgWords.length){
    setInterval(()=>{
      t+=1;
      bgWords.forEach((el,i)=>{
        const s = Math.sin((t+i*0.6)/6);
        el.style.transform = `translateX(${s*24}px) skewX(${ -8 + s*6 }deg) scale(${1 + Math.abs(s)*0.06})`;
      });
    },80);
  }

});
