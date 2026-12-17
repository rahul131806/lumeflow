let games=[],current=null;
fetch('games.json').then(r=>r.json()).then(d=>{games=d;renderGames();renderFeatured();});
function card(g){return `<article class="card" onclick="showDetails(${g.id})"><div class="cover">${g.title}</div><div class="card-body"><h3>${g.title}</h3><div class="genre">${g.genre}</div><div class="link">View game details →</div></div></article>`}
function renderGames(){let q=(document.getElementById('search').value||'').toLowerCase();document.getElementById('games').innerHTML=games.filter(g=>g.title.toLowerCase().includes(q)||g.genre.toLowerCase().includes(q)).map(card).join('');}
function renderFeatured(){document.getElementById('featured').innerHTML=games.slice(0,6).map(card).join('');}
function switchPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active');window.scrollTo(0,0)}
function showHome(){switchPage('home')}
function showDetails(id){current=games.find(g=>g.id===id);document.getElementById('detailTitle').textContent=current.title;document.getElementById('detailGenre').textContent=current.genre;document.getElementById('detailCover').textContent=current.title;switchPage('details')}
function goVerify(){switchPage('verification')}
function openOgads(){sessionStorage.setItem('gameset_return','1');document.getElementById('returnArea').style.display='block';window.open('https://apptrck.org/cl/i/4owq51','_blank');}
function checkStatus(){document.getElementById('statusText').textContent='Offer completion has not been verified by a server callback. Configure OGAds postback/API first; no download is unlocked by a simple return click.'}
