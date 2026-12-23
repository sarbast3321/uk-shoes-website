/* ============================================================
   UK SHOES — main application
   ============================================================ */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s??"").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const State = {
  db: DB.init(),
  cart: JSON.parse(localStorage.getItem("ukshoes_cart") || "[]"),
  route: { name:"home", params:{} },
  favs: JSON.parse(localStorage.getItem("ukshoes_favs") || "[]"),
  pd: { size:null, color:0, qty:1, img:0 }
};

function saveCart(){ localStorage.setItem("ukshoes_cart", JSON.stringify(State.cart)); updateCartUI() }
function saveFavs(){ localStorage.setItem("ukshoes_favs", JSON.stringify(State.favs)) }

function toast(msg){
  const root = $("#toastRoot");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<span class="tick">✓</span> ${esc(msg)}`;
  root.appendChild(el);
  setTimeout(()=>{ el.classList.add("out"); setTimeout(()=>el.remove(),400) }, 2600);
}
const stars = r => `<span class="star">★</span> ${r} <span style="color:var(--dim)">(${Math.floor(r*20)})</span>`;

/* ---------- product card ---------- */
function productCard(p, i=0){
  const sale = p.oldPrice && p.oldPrice > p.price;
  const fav = State.favs.includes(p.id);
  return `
  <article class="product-card reveal d${Math.min(i%4,4)}" data-product="${p.id}" style="--vt:card-${p.id}">
    <div class="card-media">
      ${p.badge ? `<span class="card-badge ${p.badge==='Sale'?'sale':''}">${esc(p.badge)}</span>` : ''}
      <button class="card-fav" data-fav="${p.id}" aria-label="Save">${fav
        ? '<svg viewBox="0 0 24 24" style="fill:currentColor"><path d="M12 21s-7-4.5-9.3-8.4C.5 9.3 2 5.5 5.5 5c2-.3 3.6.7 4.5 2 .9-1.3 2.5-2.3 4.5-2 3.5.5 5 4.3 2.8 7.6C19 16.5 12 21 12 21z"/></svg>'
        : '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.3-8.4C.5 9.3 2 5.5 5.5 5c2-.3 3.6.7 4.5 2 .9-1.3 2.5-2.3 4.5-2 3.5.5 5 4.3 2.8 7.6C19 16.5 12 21 12 21z"/></svg>'}</button>
      <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('img-fail')">
    </div>
    <div class="card-info">
      <div class="card-cat">${esc(p.brand)} · ${esc(p.category)}</div>
      <h3 class="card-name">${esc(p.name)}</h3>
      <div class="rating">${stars(p.rating)}</div>
      <div class="card-bottom">
        <div class="price">${money(p.price)}${sale?`<del>${money(p.oldPrice)}</del>`:''}</div>
        <button class="card-add" data-add="${p.id}" aria-label="Add to bag"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
      </div>
    </div>
  </article>`;
}

/* ---------- views ---------- */
const Views = {};

Views.home = () => {
  const S = State.db.store;
  const H = State.db.home || DEFAULT_HOME;
  const featured = State.db.products.filter(p=>p.featured).slice(0, H.featured.count || 4);
  const heroProduct = State.db.products.find(p=>p.id==="p1") || State.db.products[0];
  const heroImg = H.hero.image || (heroProduct ? heroProduct.image : "");
  const storyImg = H.story.image || "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1000&q=82";
  const profileImg = H.story.profileImage || "assets/profile.jpg";
  const marqueeItems = (H.marquee.items||[]).map(t=>`<span>${esc(t)}</span>`).join('');
  const catItems = (H.categories && H.categories.items && H.categories.items.length ? H.categories.items : (DEFAULT_HOME.categories.items || []));
  const lb = H.lookbook || DEFAULT_HOME.lookbook || {cards:[]};
  const lbCards = (lb.cards && lb.cards.length ? lb.cards : ((DEFAULT_HOME.lookbook && DEFAULT_HOME.lookbook.cards) || []));
  return `
  <section class="hero">
    <div class="hero-grid-lines" aria-hidden="true"></div>
    <div class="hero-spotlight" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="eyebrow">${esc(H.hero.eyebrow)}</div>
        <h1 class="hero-title h-display">
          <span class="line"><span class="fill-text">${esc(H.hero.line1)}</span></span>
          <span class="line"><span class="outline">${esc(H.hero.line2)}</span></span>
          <span class="line"><span class="stroke-acid">${esc(H.hero.line3)}</span></span>
        </h1>
        <p class="lead hero-desc">${esc(H.hero.desc)}</p>
        <div class="hero-actions">
          <a href="#/shop" data-link class="btn btn-primary btn-shine">${esc(H.hero.btn1)} <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
          <a href="#/about" data-link class="btn btn-ghost">${esc(H.hero.btn2)}</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><b>${esc(H.hero.stat1Value)}</b><span>${esc(H.hero.stat1Label)}</span></div>
          <div class="stat"><b>${esc(H.hero.stat2Value)}</b><span>${esc(H.hero.stat2Label)}</span></div>
          <div class="stat"><b>${esc(H.hero.stat3Value)}</b><span>${esc(H.hero.stat3Label)}</span></div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-stage">
          <div class="hero-glow"></div>
          <div class="hero-ring"></div>
          <div class="hero-ring inner"></div>
          <a href="#/product/p1" data-link class="hero-shoe-link"><img class="hero-shoe" src="${esc(heroImg)}" alt="Featured shoe" onerror="this.style.opacity=0"></a>
          <div class="hero-badge top"><b>${esc(H.hero.badge1Title)}</b> ${esc(H.hero.badge1Text)}</div>
          <div class="hero-badge bottom"><b>${esc(H.hero.badge2Title)}</b> ${esc(H.hero.badge2Text)}</div>
          <div class="hero-float-note"><span class="dot-live"></span> ${esc(H.hero.floatNote || 'Premium comfort. Street presence.')}</div>
          <div class="hero-index">01 <span>/</span> 04</div>
        </div>
      </div>
    </div>
    <div class="scroll-hint"><i></i> ${esc(H.hero.scroll)}</div>
  </section>

  <div class="marquee"><div class="marquee-track">
    ${marqueeItems}${marqueeItems}${marqueeItems}
  </div></div>

  <section style="padding-top:40px">
    <div class="container">
      <div class="sec-head reveal"><div><div class="eyebrow">${esc(H.categories.eyebrow)}</div><h2 class="h-sec">${esc(H.categories.title)} <span class="acid">${esc(H.categories.accent)}</span></h2></div></div>
      <div class="prod-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">
        ${catItems.map((c,i)=>`
          <a href="#/shop?cat=${encodeURIComponent(c.name||'All')}" data-link class="cat-card reveal d${i%4}" style="display:block;cursor:pointer">
            <div class="value-ico">${c.image ? `<img src="${esc(c.image)}" alt="${esc(c.name||'')}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">` : esc(c.icon || '◈')}</div>
            <h3>${esc(c.name || '')}</h3>
            <p style="display:flex;justify-content:space-between;align-items:center">${esc(H.categories.exploreLabel || 'Explore')} <span style="color:var(--acid);font-size:1.2rem">↗</span></p>
          </a>`).join('')}
      </div>
    </div>
  </section>

  <section id="featured" style="padding-top:30px">
    <div class="container">
      <div class="sec-head reveal">
        <div><div class="eyebrow">${esc((H.featured&&H.featured.eyebrow) || 'The Edit')}</div><h2 class="h-sec">${esc((H.featured&&H.featured.title) || 'Featured')} <span class="acid">${esc((H.featured&&H.featured.accent) || 'drops')}</span></h2><p class="lead">${esc((H.featured&&H.featured.lead) || '')}</p></div>
        <a href="#/shop" data-link class="text-link">${esc((H.featured&&H.featured.link) || 'View all')} <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>
      <div class="prod-grid">${featured.map(productCard).join('')}</div>
    </div>
  </section>

  <section id="story-preview" style="padding-top:40px">
    <div class="container story-grid">
      <div class="story-img reveal">
        <img src="${esc(storyImg)}" alt="Story image" onerror="this.style.display='none'">
        <div class="story-float"><img src="${esc(profileImg)}" alt="" onerror="this.style.display='none'"><div><b>${esc(H.story.handle)}</b><span>${esc(H.story.handleSub)}</span></div><span style="margin-left:auto;color:var(--acid);font-size:1.4rem">↗</span></div>
      </div>
      <div class="reveal d2">
        <div class="eyebrow">${esc(H.story.eyebrow)}</div>
        <h2 class="h-sec">${esc(H.story.title)} <span class="acid">${esc(H.story.accent)}</span></h2>
        <p class="lead" style="margin:22px 0">${esc(H.story.lead)}</p>
        <p class="muted" style="line-height:1.75;font-size:.92rem;margin-bottom:30px">${esc(H.story.body)}</p>
        <a href="#/about" data-link class="btn btn-ghost">${esc(H.story.btn)} <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      </div>
    </div>
  </section>

  <section class="lookbook">
    <div class="container">
      <div class="sec-head reveal">
        <div><div class="eyebrow">${esc(lb.eyebrow || 'The Vibe')}</div><h2 class="h-sec">${esc(lb.title || 'More than')} <span class="acid">${esc(lb.accent || 'shoes.')}</span></h2><p class="lead">${esc(lb.lead || '')}</p></div>
      </div>
      <div class="lookbook-grid">
        ${lbCards.map((card,i)=>`
        <figure class="look-card ${i===0?'tall':''} reveal ${i===1?'d2':i===2?'d3':''}">
          <img src="${esc(card.image||'')}" alt="${esc(card.title||'Lookbook image')}" onerror="this.style.display='none'">
          <figcaption><span>${esc(card.num || String(i+1).padStart(2,'0'))}</span><b>${esc(card.title||'')}</b></figcaption>
        </figure>`).join('')}
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container reveal">
      <div class="eyebrow" style="color:#000">${esc(H.cta.eyebrow)}</div>
      <h2 class="h-sec" style="font-size:clamp(2.4rem,6vw,5rem);margin-bottom:18px">${esc(H.cta.title)}</h2>
      <p style="font-size:1.05rem;max-width:520px;margin:0 auto 30px;color:#222">${esc(H.cta.desc)}</p>
      <a href="#/shop" data-link class="btn" style="background:#000;color:#fff">${esc(H.cta.btn)} <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
    </div>
  </section>
  `;
};
Views.shop = (params={}) => {
  const cat = params.cat || "All";
  const filtered = cat==="All" ? State.db.products : State.db.products.filter(p=>p.category===cat);
  return `
  <section class="shop-hero">
    <div class="container">
      <div class="eyebrow">The Collection</div>
      <h1 class="h-sec" style="font-size:clamp(3rem,9vw,7rem)">Find your <span class="acid">pair.</span></h1>
      <p class="lead" style="margin-top:16px">Every style, every story. Browse the full UK SHOES lineup.</p>
      <div class="filter-bar" style="margin-top:40px">
        ${CATEGORIES.map(c=>`<button class="chip ${c===cat?'active':''}" data-cat="${c}">${c}</button>`).join('')}
        <select class="sort-select" id="sortSelect">
          <option value="featured">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="new">Newest</option>
        </select>
      </div>
      <div id="shopGrid" class="prod-grid">${filtered.map(productCard).join('') || emptyShop()}</div>
      <p class="muted" id="shopCount" style="margin-top:30px;font-size:.8rem">Showing ${filtered.length} of ${State.db.products.length} styles</p>
    </div>
  </section>
  `;
};
function emptyShop(){ return '<div class="empty" style="grid-column:1/-1"><div class="em-ico">⌕</div><h3>No pairs found</h3><p>Try another category or search.</p></div>' }

Views.about = () => `
  <section>
    <div class="container">
      <div class="eyebrow">Our Story</div>
      <h1 class="h-display" style="font-size:clamp(3rem,9vw,7rem);margin-bottom:50px">BUILT ON <span class="outline">STEPS.</span></h1>
      <img class="about-logo" src="assets/logo.jpg" alt="UK SHOES logo">
      <div class="story-grid">
        <div class="story-img reveal"><img src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=82" alt="UK Shoes crew"><div class="story-float"><img src="assets/profile.jpg" alt=""><div><b>UK SHOES</b><span>Kani Mohammadke, Duhok</span></div></div></div>
        <div class="reveal d2">
          <h2 class="h-sub" style="margin-bottom:20px">Rooted in Duhok. <span class="acid">Made for everyone.</span></h2>
          <p class="lead" style="margin-bottom:18px">What started as a small corner shop with a handful of carefully chosen pairs has grown into a community of 10,000+ sneaker lovers.</p>
          <p class="muted" style="line-height:1.8;font-size:.93rem">We believe great style shouldn't be complicated. That's why we keep it simple: honest prices, genuine products, and advice from people who actually wear the shoes. Walk in as a customer, leave as part of the crew.</p>
        </div>
      </div>
      <div class="values-grid">
        ${[['✦','Curated Selection','Every pair is hand-picked for quality, style and staying power.'],['⚡','Fair Prices','Great kicks should not cost a fortune. We keep it honest.'],['🤝','Real People','Advice from locals who know the game — no hard sell.'],['🌍','Always Fresh','New drops weekly. The good stuff never stays long.']].map((v,i)=>`
          <div class="value-card reveal d${i%4}"><div class="value-ico">${v[0]}</div><h3>${v[1]}</h3><p>${v[2]}</p></div>`).join('')}
      </div>
      <div class="timeline">
        ${[['2018','The first shelf','A small shop opens in Kani Mohammadke with 20 pairs.'],['2020','Finding our stride','The community grows online as @uk.shoess hits 5K.'],['2023','The big move','Expanded collection — sneakers, boots, formal and more.'],['2026','10K strong','Celebrating 10,000 followers and 146 posts of pure heat.']].map(t=>`
          <div class="tl-row reveal"><div class="tl-year">${t[0]}</div><div><h3>${t[1]}</h3><p>${t[2]}</p></div><div class="tl-dot"></div></div>`).join('')}
      </div>
    </div>
  </section>
`;

Views.contact = () => {
  const s = State.db.store;
  return `
  <section>
    <div class="container">
      <div class="eyebrow">Get in touch</div>
      <h1 class="h-sec" style="font-size:clamp(3rem,8vw,6rem)">Come say <span class="acid">hi.</span></h1>
      <p class="lead" style="margin-top:16px">Questions about a pair? Want to check stock? We're right here in Duhok.</p>
      <div class="contact-grid" style="margin-top:50px">
        <div>
          ${[
            ['pin','Find us',s.location],
            ['phone','Call us',s.phone],
            ['clock','Hours',s.hours],
            ['mail','Email',s.email],
            ['at','Instagram','@uk.shoess · 10K followers']
          ].map(([ic,t,v],i)=>`
            <div class="info-card reveal d${i%4}">
              <div class="info-ico"><svg viewBox="0 0 24 24">${{
                pin:'<path d="M12 21s-7-6-7-11a7 7 0 1114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
                phone:'<path d="M5 3h4l2 5-2.5 1.5a12 12 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>',
                clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
                mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
                at:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 006 0v-1a10 10 0 10-4 8"/>'
              }[ic]}</svg></div>
              <div><h4>${t}</h4>${ic==='phone'?`<a href="tel:${s.phone.replace(/\s/g,'')}">${esc(v)}</a>`:ic==='at'?`<a href="${s.instagram}" target="_blank" rel="noopener">${esc(v)}</a>`:`<p>${esc(v)}</p>`}</div>
            </div>`).join('')}
          <div class="map-wrap reveal">
            <iframe title="UK Shoes location" src="https://www.google.com/maps?q=${s.lat},${s.lng}&z=14&output=embed" loading="lazy"></iframe>
            <div class="map-label">📍 Kani Mohammadke, Duhok</div>
          </div>
        </div>
        <form class="form-card reveal d2" id="contactForm">
          <h3 style="font-size:1.5rem;margin-bottom:6px">Send a message</h3>
          <p class="muted" style="font-size:.85rem;margin-bottom:26px">We usually reply within a few hours.</p>
          <div class="form-grid">
            <div class="field"><label>Your name</label><input name="name" placeholder="Ahmed" required></div>
            <div class="field"><label>Phone / Email</label><input name="contact" placeholder="07.. or email" required></div>
            <div class="field full"><label>Subject</label><input name="subject" placeholder="Question about a pair"></div>
            <div class="field full"><label>Message</label><textarea name="message" placeholder="Tell us what you need..." required></textarea></div>
          </div>
          <button class="btn btn-primary btn-block" type="submit">Send message <svg viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg></button>
        </form>
      </div>
    </div>
  </section>
  `;
};

Views.product = (params={}) => {
  const p = State.db.products.find(x=>x.id===params.id);
  if(!p) return '<section><div class="container empty"><div class="em-ico">?</div><h3>Product not found</h3><a href="#/shop" data-link class="text-link">Back to shop</a></div></section>';
  State.pd = { size:p.sizes[0], color:0, qty:1, img:0 };
  const sale = p.oldPrice && p.oldPrice>p.price;
  const related = State.db.products.filter(x=>x.id!==p.id && (x.category===p.category || x.brand===p.brand)).slice(0,4);
  return `
  <section>
    <div class="container">
      <a href="#/shop" data-link class="back-link"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 18l-6-6 6-6"/></svg> Back to collection</a>
      <div class="pd-grid">
        <div>
          <div class="pd-media reveal"><img id="pdMainImg" src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.style.opacity=0"></div>
          <div class="pd-thumbs reveal d2">${(p.images||[p.image]).map((im,i)=>`<div class="pd-thumb ${i===0?'active':''}" data-thumb="${i}"><img src="${esc(im)}" alt="view ${i+1}" onerror="this.style.opacity=0"></div>`).join('')}</div>
        </div>
        <div class="pd-info reveal d2">
          <div class="eyebrow">${esc(p.brand)} · ${esc(p.category)}</div>
          <h1 class="pd-title">${esc(p.name)}</h1>
          <div class="rating" style="margin-bottom:8px">${stars(p.rating)}</div>
          <div class="pd-price">${money(p.price)} ${sale?`<del>${money(p.oldPrice)}</del>`:''}</div>
          <p class="pd-desc">${esc(p.description)}</p>

          <div class="opt-label">Select size</div>
          <div class="sizes" id="sizeRow">${p.sizes.map((s,i)=>`<button class="size-btn ${i===0?'active':''}" data-size="${s}">${esc(s)}</button>`).join('')}</div>

          <div class="opt-label">Color</div>
          <div class="colors" id="colorRow">${p.colors.map((c,i)=>`<button class="color ${i===0?'active':''}" data-color="${i}" aria-label="${c.name}"><span style="background:${c.hex};${c.hex==='#f5f5f5'?'border:1px solid #ccc':''}"></span></button>`).join('')}</div>

          <div class="pd-buy">
            <div class="qty"><button data-qty="-1">−</button><span id="pdQty">1</span><button data-qty="1">+</button></div>
            <button class="btn btn-primary btn-shine" id="pdAdd" style="flex:1">Add to bag <svg viewBox="0 0 24 24"><path d="M6 8V6a6 6 0 1112 0v2"/><path d="M3 8h18l-1 13H4L3 8z"/></svg></button>
          </div>

          <div class="pd-features">
            <div><svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg> Authentic quality</div>
            <div><svg viewBox="0 0 24 24"><path d="M3 7h11v8H3zM14 10h4l3 3v2h-7v-5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg> Local delivery</div>
            <div><svg viewBox="0 0 24 24"><path d="M4 7h11v9H4z"/><path d="M15 10h3l2 2v4h-5z"/></svg> Easy exchange</div>
          </div>
        </div>
      </div>

      ${related.length ? `
      <div class="pd-related">
        <div class="sec-head reveal">
          <div><div class="eyebrow">You may also like</div><h2 class="h-sec">More <span class="acid">heat.</span></h2></div>
          <a href="#/shop" data-link class="text-link">View all <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
        </div>
        <div class="prod-grid">${related.map(productCard).join('')}</div>
      </div>` : ''}
    </div>
  </section>`;
};

Views.admin = () => (window.Admin ? Admin.render() : '<section><div class="container">Loading admin...</div></section>');

/* ---------- routing with morph transition ---------- */
function parseHash(){
  const raw = (location.hash || "").replace(/^#\/?/,"") || "home";
  const [path, qs] = raw.split("?");
  const seg = path.split("/");
  let params = {};
  try {
    const sp = new URLSearchParams(qs||"");
    if (sp && typeof sp.forEach === "function") sp.forEach((v,k)=>{ params[k]=v; });
  } catch(e) { params = {}; }
  if(seg[1]) params.id = seg[1];
  return { name: seg[0] || "home", params };
}

function render(){
  const app = $("#app");
  if(!app) return;
  let name = 'home', params = {};
  try { State.route = parseHash(); ({ name, params } = State.route); }
  catch(e){ console.error('[UK SHOES] route parse failed', e); State.route = {name:'home', params:{}}; name='home'; params={}; }
  State._showcaseUpdate = null;
  let html;
  switch(name){
    case "shop": html = Views.shop(params); break;
    case "about": html = Views.about(); break;
    case "contact": html = Views.contact(); break;
    case "product": html = Views.product(params); break;
    case "admin": html = Views.admin(); break;
    default: html = Views.home();
  }
  const mutate = () => {
    app.innerHTML = `<div class="view view-${name}">${html}</div>`;
    window.scrollTo({top:0,behavior:"instant"});
    syncNav(); postRender();
  };
  const canMorph = document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let morphed = false;
  if(canMorph){ try { document.startViewTransition(mutate); morphed = true } catch(e) { morphed = false } }
  if(!morphed){
    app.classList.add("swap-out");
    setTimeout(()=>{ mutate(); app.classList.remove("swap-out"); app.classList.add("swap-in"); setTimeout(()=>app.classList.remove("swap-in"),400) },180);
  }
}

function syncNav(){
  const n = State.route.name;
  $$("[data-nav]").forEach(a=>a.classList.toggle("active", a.dataset.nav===n));
}

function postRender(){
  observeReveals();
  if(State.route.name==="home") setupShowcase();
  if(State.route.name==="shop") setupShop();
  if(State.route.name==="product") setupProduct();
  if(State.route.name==="contact") setupContact();
  if(State.route.name==="admin" && window.Admin) Admin.mount();
}

function setupShowcase(){
  const section = document.getElementById('showcase');
  if(!section) return;
  const shoe = section.querySelector('.showcase-shoe');
  const points = Array.from(section.querySelectorAll('.showcase-point'));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const apply = () => {
    const r = section.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const total = Math.max(r.height - vh, 1);
    const progressed = Math.min(Math.max((-r.top) / total, 0), 1);
    if(shoe && !calm){
      const y = (progressed - 0.5) * -38;
      const ry = (progressed - 0.5) * 18;
      const rx = (0.5 - Math.abs(progressed - 0.5)) * 8;
      const s = 1 + (1 - Math.abs(progressed - 0.5) * 2) * 0.04;
      shoe.style.setProperty('--shoe-y', y.toFixed(1) + 'px');
      shoe.style.setProperty('--shoe-ry', ry.toFixed(1) + 'deg');
      shoe.style.setProperty('--shoe-rx', rx.toFixed(1) + 'deg');
      shoe.style.setProperty('--shoe-s', s.toFixed(3));
    }
    if(points.length){
      const active = Math.min(points.length - 1, Math.floor(progressed * points.length + 0.15));
      points.forEach((p, i) => p.classList.toggle('active', i <= active && progressed > 0.02));
    }
  };
  apply();
  // store updater so the global scroll handler can call it
  State._showcaseUpdate = apply;
}

function observeReveals(){
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target) } }),{threshold:.1,rootMargin:"0px 0px -40px 0px"});
  $$(".reveal:not(.in)").forEach(el=>io.observe(el));
}

/* ---------- shop interactions ---------- */
function setupShop(){
  const grid = $("#shopGrid");
  $$("[data-cat]").forEach(chip=>chip.onclick=()=>{
    $$("[data-cat]").forEach(c=>c.classList.remove("active"));
    chip.classList.add("active");
    const c = chip.dataset.cat;
    const list = c==="All" ? State.db.products : State.db.products.filter(p=>p.category===c);
    grid.style.opacity = '0';
    grid.style.transform = 'translateY(10px)';
    requestAnimationFrame(()=>{
      grid.innerHTML = list.map(productCard).join('') || emptyShop();
      grid.style.transition = 'opacity .35s var(--ease), transform .35s var(--ease)';
      grid.style.opacity = '1';
      grid.style.transform = 'translateY(0)';
      $("#shopCount").textContent = `Showing ${list.length} of ${State.db.products.length} styles`;
      observeReveals();
    });
    history.replaceState(null,'', c==='All' ? '#/shop' : `#/shop?cat=${encodeURIComponent(c)}`);
    return;
  });
  const sort = $("#sortSelect");
  if(sort) sort.onchange = () => {
    const c = $(".chip.active")?.dataset.cat || "All";
    let list = c==="All" ? [...State.db.products] : State.db.products.filter(p=>p.category===c);
    const v = sort.value;
    if(v==="price-asc") list.sort((a,b)=>a.price-b.price);
    if(v==="price-desc") list.sort((a,b)=>b.price-a.price);
    if(v==="rating") list.sort((a,b)=>b.rating-a.rating);
    if(v==="new") list.sort((a,b)=>b.id.localeCompare(a.id));
    grid.style.opacity = '0';
    grid.style.transform = 'translateY(10px)';
    requestAnimationFrame(()=>{
      grid.innerHTML = list.map(productCard).join('');
      grid.style.transition = 'opacity .35s var(--ease), transform .35s var(--ease)';
      grid.style.opacity = '1';
      grid.style.transform = 'translateY(0)';
      observeReveals();
    });
  };
}

/* ---------- product interactions ---------- */
function setupProduct(){
  const p = State.db.products.find(x=>x.id===State.route.params.id);
  if(!p) return;
  $$("[data-size]").forEach(b=>b.onclick=()=>{ $$("[data-size]").forEach(x=>x.classList.remove("active")); b.classList.add("active"); State.pd.size=b.dataset.size });
  $$("[data-color]").forEach(b=>b.onclick=()=>{ $$("[data-color]").forEach(x=>x.classList.remove("active")); b.classList.add("active"); State.pd.color=+b.dataset.color });
  $$("[data-thumb]").forEach(b=>b.onclick=()=>{ $$("[data-thumb]").forEach(x=>x.classList.remove("active")); b.classList.add("active"); $("#pdMainImg").src=(p.images||[p.image])[+b.dataset.thumb] });
  $$("[data-qty]").forEach(b=>b.onclick=()=>{ State.pd.qty=Math.max(1,Math.min(10,State.pd.qty+ +b.dataset.qty)); $("#pdQty").textContent=State.pd.qty });
  $("#pdAdd").onclick = ()=>{ addToCart(p.id, State.pd.qty, State.pd.size, p.colors[State.pd.color]); openCart() };
}

/* ---------- contact form ---------- */
function setupContact(){
  const f = $("#contactForm");
  if(!f) return;
  f.onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    State.db.orders.push({ id:"MSG-"+Date.now().toString().slice(-6), type:"message", ...d, date:new Date().toISOString(), status:"new" });
    DB.save(State.db);
    f.reset(); toast("Message sent. We’ll be in touch soon.");
  };
}

/* ---------- cart ---------- */
function addToCart(id, qty=1, size=null, color=null){
  const p = State.db.products.find(x=>x.id===id); if(!p) return;
  const key = id+"|"+(size||"")+"|"+(color||"");
  const found = State.cart.find(c=>c.key===key);
  if(found) found.qty += qty; else State.cart.push({ key, id, qty, size, color, price:p.price });
  saveCart(); toast(`${p.name} added to bag`);
}
function updateCartUI(){
  const count = State.cart.reduce((n,c)=>n+c.qty,0);
  $("#cartCount").textContent = count;
  $("#cartCount2").textContent = "("+count+")";
  const items = $("#cartItems"), foot = $("#cartFoot");
  if(!State.cart.length){
    items.innerHTML = '<div class="cart-empty"><div class="em-ico">🛍️</div><h3>Your bag is empty</h3><p>Find something you love.</p><a href="#/shop" data-link class="btn btn-ghost" style="margin-top:18px" id="emptyShopBtn">Browse shoes</a></div>';
    foot.innerHTML = '';
    const b = $("#emptyShopBtn"); if(b) b.onclick = closeCart;
    return;
  }
  items.innerHTML = State.cart.map(c=>{
    const p = State.db.products.find(x=>x.id===c.id) || {name:"Item",image:""};
    return `<div class="c-item">
      <img src="${esc(p.image)}" alt="" onerror="this.style.opacity=0">
      <div class="c-item-main"><h4>${esc(p.name)}</h4><p>${c.size?'Size '+esc(c.size):''}${c.color?' · '+esc(c.color):''}</p>
        <div class="c-item-bottom"><div class="c-qty"><button data-cq="-1" data-key="${c.key}">−</button><span>${c.qty}</span><button data-cq="1" data-key="${c.key}">+</button></div><div class="c-price">${money(c.price*c.qty)}</div></div>
        <button class="c-remove" data-cremove="${c.key}">Remove</button>
      </div></div>`;
  }).join('');
  const total = State.cart.reduce((n,c)=>n+c.price*c.qty,0);
  foot.innerHTML = `<div class="cart-total"><span>Subtotal</span><span>${money(total)}</span></div>
    <p class="cart-note">Shipping calculated at checkout · Cash on delivery available</p>
    <div class="cart-actions"><button class="btn btn-primary btn-block btn-shine" id="checkoutBtn">Checkout <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>`;
  $$("[data-cq]").forEach(b=>b.onclick=()=>{
    const c = State.cart.find(x=>x.key===b.dataset.key); if(!c) return;
    c.qty += +b.dataset.cq; if(c.qty<=0) State.cart = State.cart.filter(x=>x.key!==c.key);
    saveCart();
  });
  $$("[data-cremove]").forEach(b=>b.onclick=()=>{ State.cart = State.cart.filter(x=>x.key!==b.dataset.cremove); saveCart(); toast("Removed from bag") });
  $("#checkoutBtn").onclick = checkout;
}
function checkout(){
  if(!State.cart.length) return;
  modal("Checkout", "", `
    <p class="muted" style="font-size:.9rem;line-height:1.6;margin-bottom:20px">Order request will be saved in your admin panel. We'll confirm availability and delivery details with you shortly.</p>
    <div class="field"><label>Your name</label><input id="coName" placeholder="Full name"></div>
    <div class="field"><label>Phone number</label><input id="coPhone" placeholder="07xx xxx xxx"></div>
    <div class="field"><label>Delivery address</label><input id="coAddr" placeholder="Street, area, city"></div>
    <div style="padding:16px;background:var(--bg2);border-radius:12px;margin-top:8px;display:flex;justify-content:space-between;font-family:'Syne';font-weight:700">
      <span>Total</span><span class="acid">${money(State.cart.reduce((n,c)=>n+c.price*c.qty,0))}</span>
    </div>`, [
    { label:"Place order", cls:"btn-primary", action:()=>{
        const name=$("#coName").value.trim(), phone=$("#coPhone").value.trim(), addr=$("#coAddr").value.trim();
        if(!name||!phone||!addr){ toast("Please fill all fields"); return false }
        State.db.orders.push({ id:"ORD-"+Date.now().toString().slice(-6), type:"order", name, phone, addr,
          total:State.cart.reduce((n,c)=>n+c.price*c.qty,0), items:State.cart.map(c=>({name:(State.db.products.find(p=>p.id===c.id)||{}).name,qty:c.qty,size:c.size})), date:new Date().toISOString(), status:"new" });
        State.cart=[]; saveCart(); DB.save(State.db); closeModal(); closeCart(); toast("Order placed! Check admin → Orders");
      }}
  ]);
}
function openCart(){ $("#cartDrawer").classList.add("show"); $("#cartBackdrop").classList.add("show"); document.body.classList.add("locked") }
function closeCart(){ $("#cartDrawer").classList.remove("show"); $("#cartBackdrop").classList.remove("show"); document.body.classList.remove("locked") }

/* ---------- modal ---------- */
function modal(title, sub, bodyHtml, actions=[]){
  const root = $("#modalRoot");
  root.innerHTML = `<div class="modal-overlay"></div>
    <div class="modal-panel">
      <button class="modal-close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <h2>${esc(title)}</h2>${sub?`<p class="m-sub">${esc(sub)}</p>`:''}
      <div class="modal-body">${bodyHtml}</div>
      <div class="modal-actions">${actions.map((a,i)=>`<button class="btn ${a.cls||'btn-ghost'}" data-ma="${i}">${esc(a.label)}</button>`).join('')}</div>
    </div>`;
  requestAnimationFrame(()=>root.classList.add("open"));
  $(".modal-overlay",root).onclick = closeModal;
  $(".modal-close",root).onclick = closeModal;
  $$("[data-ma]",root).forEach(b=>b.onclick=()=>{ const a=actions[+b.dataset.ma]; if(a.action && a.action()===false) return; if(!a.keepOpen) closeModal() });
}
function closeModal(){ const r=$("#modalRoot"); r.classList.remove("open"); setTimeout(()=>r.innerHTML="",400) }

/* ---------- search ---------- */
function setupSearch(){
  const ov=$("#searchOverlay"), input=$("#globalSearch"), res=$("#searchResults");
  const open=()=>{ ov.classList.add("show"); document.body.classList.add("locked"); setTimeout(()=>input.focus(),60); input.value=""; res.innerHTML=searchHtml("") };
  const close=()=>{ ov.classList.remove("show"); document.body.classList.remove("locked") };
  $("#searchToggle").onclick=open; $("#searchClose").onclick=close;
  ov.onclick=e=>{ if(e.target===ov) close() };
  document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ close(); closeModal(); closeCart() } });
  input.oninput=()=>res.innerHTML=searchHtml(input.value.trim());
  function searchHtml(q){
    const list=State.db.products.filter(p=>!q||[p.name,p.brand,p.category].join(" ").toLowerCase().includes(q.toLowerCase())).slice(0,6);
    return list.length ? list.map(p=>`<a href="#/product/${p.id}" data-link class="search-item" onclick="document.getElementById('searchOverlay').classList.remove('show');document.body.classList.remove('locked')"><img src="${esc(p.image)}" alt=""><div><b>${esc(p.name)}</b><span>${esc(p.brand)} · ${money(p.price)}</span></div><span>↗</span></a>`).join('')
      : '<div style="text-align:center;padding:30px;color:var(--muted)">No matches found</div>';
  }
}

/* ---------- global click delegation ---------- */
document.addEventListener("click", e=>{
  const fav = e.target.closest("[data-fav]");
  if(fav){ e.preventDefault(); e.stopPropagation(); const id=fav.dataset.fav; State.favs=State.favs.includes(id)?State.favs.filter(x=>x!==id):[...State.favs,id]; saveFavs(); toast(State.favs.includes(id)?"Saved to wishlist":"Removed from wishlist"); render(); return }
  const add = e.target.closest("[data-add]");
  if(add){ e.preventDefault(); e.stopPropagation(); addToCart(add.dataset.add); return }
  const card = e.target.closest("[data-product]");
  if(card && !e.target.closest("button")){ location.hash = "#/product/"+card.dataset.product; return }
  const link = e.target.closest("a[data-link]");
  if(link){
    const href = link.getAttribute("href");
    if(href && href.startsWith("#/")){
      e.preventDefault();
      if(href===location.hash){ render(); window.scrollTo({top:0,behavior:"smooth"}) }
      else location.hash = href;
    }
  }
});

/* ---------- editable site text ---------- */
function applySiteText(){
  const H = State.db.home || DEFAULT_HOME;
  const h = H.header || {};
  const set = (sel,val) => { const el=$(sel); if(el && val!==undefined && val!==null) el.textContent=val };
  const marks = $$(".brand-mark");
  marks.forEach(mark => {
    const img = mark.querySelector("img");
    if(img){
      if(h.logoImage) img.src = h.logoImage;
      if(h.brandFirst) img.alt = (h.brandFirst||"") + " " + (h.brandSecond||"");
    } else if(h.brandFirst) {
      mark.textContent = h.brandFirst;
    }
  });
  const bt = $(".brand-text"); if(bt && h.brandSecond) bt.innerHTML = esc(h.brandSecond) + '<span class="dot">.</span>';
  const pre = $(".pre-logo"); if(pre && h.brandFirst && h.brandSecond) pre.innerHTML = esc(h.brandFirst) + '<span>.</span>' + esc(h.brandSecond);
  const footerBrand = $(".footer-brand h3"); if(footerBrand && h.brandSecond) footerBrand.innerHTML = esc(h.brandSecond) + '<span class="dot">.</span>';
  set('[data-nav="home"]', h.navHome); set('[data-nav="shop"]', h.navShop);
  set('[data-nav="about"]', h.navAbout); set('[data-nav="contact"]', h.navContact);
  set('[data-nav="admin"]', h.navAdmin);
  const ph = $("#globalSearch"); if(ph && h.searchPlaceholder) ph.placeholder = h.searchPlaceholder;
  const headings = $$(".footer-col h4");
  if(headings[0]) headings[0].textContent = H.footer.explore;
  if(headings[1]) headings[1].textContent = H.footer.categories;
  if(headings[2]) headings[2].textContent = H.footer.visit;
  set(".footer-brand p", H.footer.tagline);
  const note = $(".footer-bottom span:last-child"); if(note) note.textContent = H.footer.note;
}
window.applySiteText = applySiteText;

/* ---------- 2026 motion layer ---------- */
function setupMotion(){
  const fine = matchMedia("(pointer:fine)").matches;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dot=$("#cursorDot"), ring=$("#cursorRing"), label=$("#cursorLabel"), wipe=$("#pageWipe");

  // magnetic buttons & links (throttled via rAF)
  let magRAF = null, lastMagEvent = null;
  const runMagnetic = () => {
    magRAF = null;
    const e = lastMagEvent; if(!e || calm) return;
    const mx = e.clientX, my = e.clientY;
    // only check magnetic elements near cursor
    $$("[data-magnetic]").forEach(el=>{
      const r=el.getBoundingClientRect();
      const dx=mx-(r.left+r.width/2), dy=my-(r.top+r.height/2);
      const near = Math.abs(dx) < r.width/2+60 && Math.abs(dy) < r.height/2+60;
      if(near){ el.style.setProperty("--tx",(dx*.18).toFixed(1)+"px"); el.style.setProperty("--ty",(dy*.24).toFixed(1)+"px"); }
      else if(el.style.getPropertyValue("--tx") !== "0px"){ el.style.setProperty("--tx","0px"); el.style.setProperty("--ty","0px"); }
    });
    // 3D tilt only on the hovered product card (not all cards)
    const hovered = e.target.closest(".product-card");
    if(State._tiltCard && State._tiltCard !== hovered){
      State._tiltCard.style.removeProperty("--ry"); State._tiltCard.style.removeProperty("--rx");
      State._tiltCard.style.removeProperty("--gx"); State._tiltCard.style.removeProperty("--gy");
    }
    if(hovered){
      const r=hovered.getBoundingClientRect();
      const px=(mx-r.left)/r.width, py=(my-r.top)/r.height;
      hovered.style.setProperty("--ry",((px-.5)*8).toFixed(1)+"deg");
      hovered.style.setProperty("--rx",((.5-py)*8).toFixed(1)+"deg");
      hovered.style.setProperty("--gx",(px*100).toFixed(0)+"%");
      hovered.style.setProperty("--gy",(py*100).toFixed(0)+"%");
      State._tiltCard = hovered;
    } else { State._tiltCard = null; }
  };
  document.addEventListener("mousemove",e=>{
    lastMagEvent = e;
    if(!magRAF) magRAF = requestAnimationFrame(runMagnetic);
  },{passive:true});
  document.addEventListener("mouseleave",()=>{
    if(dot) dot.style.opacity=0; if(ring) ring.style.opacity=0;
    if(State._tiltCard){ State._tiltCard.style.removeProperty("--ry"); State._tiltCard.style.removeProperty("--rx"); State._tiltCard = null; }
  });

  if(fine && dot && ring && !calm){
    let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my, visible=false;
    document.addEventListener("mousemove",e=>{
      mx=e.clientX; my=e.clientY;
      dot.style.transform=`translate3d(${mx}px,${my}px,0)`;
      if(!visible){ visible=true; dot.style.opacity=1; ring.style.opacity=1; }
      const t=e.target.closest("a,button,[data-cursor],.product-card");
      ring.classList.toggle("active",!!t);
      ring.classList.toggle("card",!!t && t.classList.contains("product-card"));
      if(label) label.textContent = t?.dataset.cursor || "";
    },{passive:true});
    const loop=()=>{ rx+=(mx-rx)*.18; ry+=(my-ry)*.18;
      ring.style.transform=`translate3d(${rx}px,${ry}px,0)`; requestAnimationFrame(loop) };
    requestAnimationFrame(loop);
    document.addEventListener("mousedown",()=>ring.classList.add("down"));
    document.addEventListener("mouseup",()=>ring.classList.remove("down"));
  }

  // navigation wipe (kept, but lighter)
  window.addEventListener("hashchange",()=>{
    if(!wipe||calm) return;
    wipe.classList.remove("go"); void wipe.offsetWidth; wipe.classList.add("go");
  });
}
window.setupMotion = setupMotion;

/* ---------- boot ---------- */
function boot(){
  const safe = (name, fn) => { try { fn(); } catch(e) { console.error('[UK SHOES]', name, e); } };
  safe('year', ()=>{ $("#year").textContent = new Date().getFullYear(); });
  safe('siteText', applySiteText);
  safe('cart', updateCartUI);
  safe('search', setupSearch);
  $("#cartToggle").onclick=openCart; $("#cartClose").onclick=closeCart; $("#cartBackdrop").onclick=closeCart;
  const header=$("#header");
  const progress=$("#scrollProgress");
  const calmMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let scrollRAF = null;
  const onScroll=()=>{
    if(scrollRAF) return;
    scrollRAF = requestAnimationFrame(()=>{
      scrollRAF = null;
      const y = window.scrollY;
      header.classList.toggle("scrolled", y>20);
      if(progress){
        const doc = document.documentElement;
        const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
        progress.style.transform = `scaleX(${Math.min(y / max, 1)})`;
      }
      if(State._showcaseUpdate && State.route && State.route.name === "home") State._showcaseUpdate();
      const hero=$(".hero");
      if(hero && !calmMotion){ hero.style.setProperty("--sy", Math.min(1,y/Math.max(1,innerHeight)).toFixed(3)); }
    });
  };
  window.addEventListener("scroll",onScroll,{passive:true}); onScroll();
  // scroll to top
  let topBtn = document.getElementById('toTop');
  if(!topBtn){ topBtn = document.createElement('button'); topBtn.id='toTop'; topBtn.className='to-top'; topBtn.setAttribute('aria-label','Back to top'); topBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'; document.body.appendChild(topBtn); }
  topBtn.onclick = () => window.scrollTo({top:0, behavior: calmMotion ? 'auto' : 'smooth'});
  const toggleTop = () => topBtn.classList.toggle('show', window.scrollY > 700);
  window.addEventListener('scroll', () => { requestAnimationFrame(toggleTop); }, {passive:true});
  toggleTop();
  safe('motion', setupMotion);
  // hero spotlight: throttled, only when hero exists
  let heroRAF=null, lastHeroEvt=null;
  document.addEventListener("mousemove",e=>{
    if(calmMotion) return;
    lastHeroEvt=e;
    if(heroRAF) return;
    heroRAF = requestAnimationFrame(()=>{
      heroRAF=null;
      const hero=$(".hero"); if(!hero || !lastHeroEvt) return;
      const r=hero.getBoundingClientRect();
      hero.style.setProperty("--mx",(lastHeroEvt.clientX-r.left).toFixed(0)+"px");
      hero.style.setProperty("--my",(lastHeroEvt.clientY-r.top).toFixed(0)+"px");
    });
  },{passive:true});
  const menu=$("#menuBtn"), nav=$("#nav");
  menu.onclick=()=>{ menu.classList.toggle("open"); nav.classList.toggle("open") };
  $$("[data-nav]").forEach(a=>a.addEventListener("click",()=>{ menu.classList.remove("open"); nav.classList.remove("open") }));
  window.addEventListener("hashchange",render);
  if(!location.hash){
    try { history.replaceState(null,"", location.pathname + location.search + "#/home") }
    catch(e) { location.hash = "#/home" }
  }
  safe('render', render);
  setTimeout(()=>{ try{ $("#preloader").classList.add("done"); }catch(e){} },650);
}
window.__ukShoesFailsafe = setTimeout(()=>{ try{ const p=document.getElementById('preloader'); if(p) p.classList.add('done'); }catch(e){} }, 2200);
try {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
} catch(e) {
  console.error('[UK SHOES] boot failed', e);
  try { const p=document.getElementById('preloader'); if(p) p.classList.add('done'); } catch(_) {}
}
