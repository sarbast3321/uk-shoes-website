/* ============================================================
   UK SHOES — Admin panel (persisted in localStorage)
   Demo login: admin / ukshoes2026
   ============================================================ */
const Admin = (() => {
  const ICONS = {
    home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
    layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>',
    box:'<path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10"/>',
    cart:'<path d="M3 4h2l2.4 11.2a2 2 0 002 1.6h7.7a2 2 0 002-1.6L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 00.3 1.8l.1.1-2.8 2.8-.1-.1a1.6 1.6 0 00-1.8-.3 1.6 1.6 0 00-1 1.5V21h-4v-.2a1.6 1.6 0 00-1-1.5 1.6 1.6 0 00-1.8.3l-.1.1L4.2 17l.1-.1a1.6 1.6 0 00.3-1.8 1.6 1.6 0 00-1.5-1H3v-4h.2a1.6 1.6 0 001.5-1 1.6 1.6 0 00-.3-1.8L4.2 7 7 4.2l.1.1a1.6 1.6 0 001.8.3A1.6 1.6 0 0010 3.2V3h4v.2a1.6 1.6 0 001 1.5 1.6 1.6 0 001.8-.3l.1-.1L19.8 7l-.1.1a1.6 1.6 0 00-.3 1.8 1.6 1.6 0 001.5 1h.2v4h-.2a1.6 1.6 0 00-1.5 1z"/>',
    logout:'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
    trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6"/>',
    eye:'<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/>'
  };
  const svg = k => `<svg viewBox="0 0 24 24">${ICONS[k]||''}</svg>`;
  let tab = "overview";

  const logged = () => sessionStorage.getItem("uk_admin")==="1";
  const sync = () => { State.db = DB.read() || DB.init() };

  function render(){
    if(!logged()) return loginView();
    return dashboard();
  }

  function loginView(){
    return `<section class="login-screen"><div class="container"><div class="login-card">
      <div class="brand-mark"><img src="assets/logo.jpg" alt="UK SHOES"></div>
      <h1>Admin access</h1>
      <p>Sign in to manage the UK SHOES store.</p>
      <form id="adminLogin">
        <div class="field"><label>Username</label><input id="adUser" value="admin" autocomplete="username"></div>
        <div class="field"><label>Password</label><input id="adPass" type="password" value="ukshoes2026" autocomplete="current-password"></div>
        <button class="btn btn-primary btn-block" type="submit">Sign in <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </form>
      <div class="login-hint">Demo credentials are pre-filled. Change them in <b>js/admin.js</b> for production.</div>
    </div></div></section>`;
  }

  function dashboard(){
    const orders = State.db.orders||[];
    const prod = State.db.products;
    const stockVal = prod.reduce((n,p)=>n+p.price*p.stock,0);
    const low = prod.filter(p=>p.stock<12);
    return `<div class="admin-wrap"><div class="admin-dash">
      <aside class="admin-side">
        <div class="admin-profile"><div class="admin-avatar">A</div><div><b>Admin</b><span>UK SHOES HQ</span></div></div>
        <div class="admin-nav">
          ${[['homepage','layout','Home Page'],['overview','home','Overview'],['products','box','Products'],['orders','cart','Orders'],['messages','mail','Messages'],['settings','settings','Settings']]
            .map(([t,ic,label])=>`<button data-tab="${t}" class="${tab===t?'active':''}">${svg(ic)} ${label}</button>`).join('')}
          <button class="logout" id="adminLogout">${svg('logout')} Log out</button>
        </div>
      </aside>
      <div class="admin-main" id="adminMain">${panel()}</div>
    </div></div>`;
  }

  function panel(){
    switch(tab){
      case "homepage": return homeEditorPanel();
      case "products": return productsPanel();
      case "orders": return ordersPanel();
      case "messages": return messagesPanel();
      case "settings": return settingsPanel();
      default: return overviewPanel();
    }
  }

  function kpi(label,val,sub){ return `<div class="kpi"><span>${label}</span><b>${val}</b><small>${sub}</small></div>` }
  function head(title,sub,action=''){ return `<div class="admin-top"><div><h2>${title}</h2><p>${sub}</p></div>${action}</div>` }

  function overviewPanel(){
    const orders = State.db.orders||[], prod=State.db.products;
    const stockVal = prod.reduce((n,p)=>n+p.price*p.stock,0);
    const recent = orders.slice(-5).reverse();
    return head("Overview","Welcome back. Here's what's happening today.") + `
      <div class="kpi-grid">
        ${kpi("Products",prod.length,`${prod.filter(p=>p.featured).length} featured`)}
        ${kpi("Total orders",orders.filter(o=>o.type==='order').length,`${orders.filter(o=>o.status==='new').length} new`)}
        ${kpi("Store value",money(stockVal),"At current prices")}
        ${kpi("Low stock",prod.filter(p=>p.stock<12).length,"Needs attention")}
      </div>
      <div class="panel">
        <div class="panel-head"><h3>Recent activity</h3><button class="btn btn-ghost btn-sm" data-goto="orders">View all</button></div>
        <div class="tbl-wrap"><table><thead><tr><th>ID</th><th>Type</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>
        ${recent.length ? recent.map(o=>`<tr>
          <td><b>${esc(o.id)}</b></td><td><span class="pill info">${o.type==='order'?'Order':'Message'}</span></td>
          <td>${esc(o.name||o.contact||'—')}</td><td>${o.total?money(o.total):'—'}</td>
          <td><span class="pill ${o.status==='new'?'ok':'warn'}">${esc(o.status)}</span></td>
          <td>${new Date(o.date).toLocaleDateString()}</td></tr>`).join('') : '<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--muted)">No activity yet. Orders and messages will appear here.</td></tr>'}
        </tbody></table></div>
      </div>`;
  }

  function productsPanel(){
    const p = State.db.products;
    return head("Products",`Manage your catalog · ${p.length} items`,
      `<button class="btn btn-primary btn-sm" id="addProduct">${svg('plus')} Add product</button>`) + `
      <div class="panel">
        <div class="panel-head"><h3>All products</h3><input id="prodSearch" placeholder="Search products..." style="background:var(--bg2);border:1px solid var(--line);border-radius:10px;padding:10px 14px;font-size:.82rem;outline:none;width:220px"></div>
        <div class="tbl-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Featured</th><th>Actions</th></tr></thead>
        <tbody id="prodRows">${productRows(p)}</tbody></table></div>
      </div>`;
  }
  function productRows(list){
    if(!list.length) return '<tr><td colspan="6" class="admin-empty">No products found</td></tr>';
    return list.map(p=>`<tr>
      <td><div style="display:flex;align-items:center;gap:12px"><img class="tbl-img" src="${esc(p.image)}" alt="" onerror="this.style.opacity=0"><div><b style="display:block;max-width:160px;overflow:hidden;text-overflow:ellipsis">${esc(p.name)}</b><span style="font-size:.7rem;color:var(--muted)">${esc(p.brand)}</span></div></div></td>
      <td>${esc(p.category)}</td><td>${money(p.price)}</td>
      <td><span class="pill ${p.stock<12?'warn':'ok'}">${p.stock}</span></td>
      <td>${p.featured?'<span class="pill ok">Yes</span>':'<span class="pill" style="background:var(--surface2);color:var(--muted)">No</span>'}</td>
      <td><button class="act-btn" data-edit="${p.id}" title="Edit">${svg('edit')}</button><button class="act-btn del" data-del="${p.id}" title="Delete">${svg('trash')}</button></td>
    </tr>`).join('');
  }

  function ordersPanel(){
    const orders=(State.db.orders||[]).filter(o=>o.type==='order').reverse();
    return head("Orders","Customer orders placed through the site") + `
      <div class="panel"><div class="panel-head"><h3>All orders</h3><span class="muted" style="font-size:.8rem">${orders.length} total</span></div>
      <div class="tbl-wrap"><table><thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th></th></tr></thead><tbody>
      ${orders.length?orders.map(o=>`<tr>
        <td><b>${esc(o.id)}</b></td><td>${esc(o.name)}<br><span style="font-size:.7rem;color:var(--muted)">${esc(o.phone)}</span></td>
        <td style="max-width:220px;white-space:normal;font-size:.75rem">${(o.items||[]).map(i=>esc(i.name)+' ×'+i.qty).join(', ')||'—'}</td>
        <td>${money(o.total)}</td>
        <td><span class="pill ${o.status==='new'?'ok':o.status==='done'?'info':'warn'}" style="text-transform:capitalize">${esc(o.status)}</span></td>
        <td>${new Date(o.date).toLocaleDateString()}</td>
        <td><button class="act-btn" data-status="${o.id}" title="Advance status">${svg('eye')}</button><button class="act-btn del" data-delorder="${o.id}" title="Delete">${svg('trash')}</button></td>
      </tr>`).join(''):'<tr><td colspan="7" class="admin-empty">No orders yet</td></tr>'}
      </tbody></table></div></div>`;
  }

  function messagesPanel(){
    const msgs=(State.db.orders||[]).filter(o=>o.type==='message').reverse();
    return head("Messages","Contact form submissions") + `
      <div class="panel"><div class="panel-head"><h3>Inbox</h3><span class="muted" style="font-size:.8rem">${msgs.length} messages</span></div>
      ${msgs.length?msgs.map(m=>`<div style="padding:20px 24px;border-bottom:1px solid var(--line2)">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div><b>${esc(m.name)}</b> <span class="pill info">${esc(m.id)}</span></div>
          <div style="display:flex;align-items:center;gap:10px"><span style="font-size:.75rem;color:var(--muted)">${new Date(m.date).toLocaleString()}</span><button class="act-btn del" data-delmsg="${m.id}">${svg('trash')}</button></div>
        </div>
        <p style="font-size:.78rem;color:var(--acid);margin-top:8px">${esc(m.contact)} ${m.subject?'· '+esc(m.subject):''}</p>
        <p style="font-size:.88rem;color:var(--muted);margin-top:8px;line-height:1.6">${esc(m.message)}</p>
      </div>`).join(''):'<div class="admin-empty">No messages yet</div>'}
      </div>`;
  }

  function settingsPanel(){
    const s=State.db.store, st=State.db.settings||{};
    return head("Settings","Store details and preferences") + `
      <div class="panel" style="padding:26px">
        <h3 style="margin-bottom:18px">Store information</h3>
        <form id="settingsForm" class="settings-grid">
          <div class="field"><label>Store name</label><input name="name" value="${esc(s.name)}"></div>
          <div class="field"><label>Tagline</label><input name="tagline" value="${esc(s.tagline)}"></div>
          <div class="field full"><label>Location</label><input name="location" value="${esc(s.location)}"></div>
          <div class="field"><label>Phone</label><input name="phone" value="${esc(s.phone)}"></div>
          <div class="field"><label>Email</label><input name="email" value="${esc(s.email)}"></div>
          <div class="field"><label>Instagram URL</label><input name="instagram" value="${esc(s.instagram)}"></div>
          <div class="field"><label>Opening hours</label><input name="hours" value="${esc(s.hours)}"></div>
          <div class="field"><label>Latitude</label><input name="lat" type="number" step="any" value="${s.lat}"></div>
          <div class="field"><label>Longitude</label><input name="lng" type="number" step="any" value="${s.lng}"></div>
          <div class="field full"><button class="btn btn-primary" type="submit">Save changes</button></div>
        </form>
        <h3 style="margin:30px 0 10px">Preferences</h3>
        <div class="toggle-row"><div><b style="font-size:.9rem">Maintenance mode</b><p class="muted" style="font-size:.75rem">Temporarily hide the storefront</p></div><div class="switch ${st.maintenance?'on':''}" data-toggle="maintenance"></div></div>
        <div class="toggle-row"><div><b style="font-size:.9rem">Show featured products</b><p class="muted" style="font-size:.75rem">Display featured section on home</p></div><div class="switch ${st.showFeatured!==false?'on':''}" data-toggle="showFeatured"></div></div>
      </div>`;
  }

  /* ---------- product editor ---------- */
  /* ---------- image upload helpers ---------- */
function compressFile(file, max=1100, quality=.72){
  return new Promise((resolve,reject)=>{
    const fr = new FileReader();
    fr.onerror = () => reject(new Error("Could not read that file"));
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        const scale = Math.min(1, max / Math.max(w,h));
        w = Math.round(w*scale); h = Math.round(h*scale);
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        c.getContext("2d").drawImage(img,0,0,w,h);
        resolve(c.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => reject(new Error("Unsupported image format"));
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
function showMainPreview(src){
  const im = $("#fPreview"), empty = $("#fUploadEmpty");
  if(!im) return;
  if(src){ im.src = src; im.style.display = "block"; if(empty) empty.style.display = "none" }
  else { im.removeAttribute("src"); im.style.display = "none"; if(empty) empty.style.display = "block" }
}
function renderExtraPreviews(){
  const box = $("#fMorePreview"); if(!box) return;
  let list = []; try { list = JSON.parse($("#fImagesData").value || "[]") } catch(e) {}
  box.innerHTML = list.map((src,i)=>`<div class="thumb-item"><img src="${esc(src)}" alt=""><button type="button" data-rmextra="${i}" title="Remove">×</button></div>`).join('');
  $$("[data-rmextra]").forEach(btn => btn.onclick = () => {
    let arr = []; try { arr = JSON.parse($("#fImagesData").value || "[]") } catch(e) {}
    arr.splice(+btn.dataset.rmextra,1);
    $("#fImagesData").value = JSON.stringify(arr);
    renderExtraPreviews();
  });
}
function bindUploads(){
  const file = $("#fFile");
  if(file) file.onchange = async () => {
    const f = file.files[0]; if(!f) return;
    if(!f.type.startsWith("image/")){ toast("Please choose an image file"); return }
    try { const data = await compressFile(f); $("#fImageData").value = data; showMainPreview(data); toast("Photo added — it will be saved with the product") }
    catch(e){ toast(e.message) }
  };
  const clear = $("#fClear");
  if(clear) clear.onclick = () => { $("#fImageData").value = ""; $("#fImage").value = ""; showMainPreview("") };
  const more = $("#fMore");
  if(more) more.onchange = async () => {
    const files = [...more.files].filter(f => f.type.startsWith("image/"));
    if(!files.length) return;
    try {
      const data = await Promise.all(files.map(f => compressFile(f, 900, .68)));
      let arr = []; try { arr = JSON.parse($("#fImagesData").value || "[]") } catch(e) {}
      $("#fImagesData").value = JSON.stringify(arr.concat(data));
      renderExtraPreviews(); toast(data.length + " photo(s) added");
    } catch(e){ toast(e.message) }
    more.value = "";
  };
  renderExtraPreviews();
}

function productForm(p){
  p = p || { id:"", name:"", brand:"", category:"Sneakers", price:"", oldPrice:"", rating:4.5, badge:"", colors:["#ffd23f"], sizes:["39","40","41","42","43"], stock:10, featured:false, image:"", images:[], description:"" };
  const mainIsData = (p.image||"").startsWith("data:");
  const extras = (p.images||[]).slice(1);
  const extraData = extras.filter(s => String(s).startsWith("data:"));
  const extraUrls = extras.filter(s => !String(s).startsWith("data:"));
  const preview = mainIsData ? p.image : (p.image || "");
  return `
      <div class="form-two">
        <div class="field"><label>Product name *</label><input id="fName" value="${esc(p.name)}"></div>
        <div class="field"><label>Brand</label><input id="fBrand" value="${esc(p.brand)}"></div>
        <div class="field"><label>Category</label><select id="fCat">${CATEGORIES.filter(c=>c!=='All').map(c=>`<option ${c===p.category?'selected':''}>${c}</option>`).join('')}</select></div>
        <div class="field"><label>Badge</label><input id="fBadge" value="${esc(p.badge)}" placeholder="New / Sale / Bestseller"></div>
        <div class="field"><label>Price (IQD) *</label><input id="fPrice" type="number" value="${p.price}"></div>
        <div class="field"><label>Old price (optional)</label><input id="fOld" type="number" value="${p.oldPrice||''}"></div>
        <div class="field"><label>Stock</label><input id="fStock" type="number" value="${p.stock}"></div>
        <div class="field"><label>Rating</label><input id="fRating" type="number" step="0.1" min="0" max="5" value="${p.rating}"></div>
        <div class="field full"><label>Sizes (comma separated)</label><input id="fSizes" value="${esc((p.sizes||[]).join(','))}" placeholder="39,40,41,42"></div>
        <div class="field full"><label>Colours (hex, comma separated)</label><input id="fColors" value="${esc((p.colors||[]).join(','))}" placeholder="#ffd23f,#111"></div>
        <div class="field full"><label>Main photo — choose from your device</label>
          <div class="upload-box">
            <img id="fPreview" class="upload-preview" src="${preview?esc(preview):''}" alt="Preview" ${preview?'':'style="display:none"'}>
            <div class="upload-empty" id="fUploadEmpty" ${preview?'style="display:none"':''}>📷 Choose a photo from your computer or phone</div>
            <div class="upload-actions">
              <label class="btn btn-ghost btn-sm upload-label">Choose photo<input type="file" id="fFile" accept="image/*" hidden></label>
              <button type="button" class="btn btn-ghost btn-sm" id="fClear">Remove</button>
            </div>
          </div>
          <input type="hidden" id="fImageData" value="${mainIsData?esc(p.image):''}">
          <input id="fImage" style="margin-top:8px" value="${mainIsData?'':esc(p.image)}" placeholder="Or paste an image URL (optional)">
        </div>
        <div class="field full"><label>Extra photos (optional)</label>
          <label class="btn btn-ghost btn-sm upload-label">Add photos<input type="file" id="fMore" accept="image/*" multiple hidden></label>
          <div class="thumb-strip" id="fMorePreview"></div>
          <input type="hidden" id="fImagesData" value="${esc(JSON.stringify(extraData))}">
          <input id="fImages" style="margin-top:8px" value="${esc(extraUrls.join(','))}" placeholder="Or paste extra image URLs (comma separated)">
        </div>
        <div class="field full"><label>Description</label><textarea id="fDesc">${esc(p.description)}</textarea></div>
        <div class="field full" style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" id="fFeatured" ${p.featured?'checked':''} style="width:auto"><label for="fFeatured" style="text-transform:none;letter-spacing:0">Feature on home page</label></div>
      </div>`;
  }

  /* ---------- home page editor ---------- */
function getPath(obj, path){ return path.split(".").reduce((o,k)=> (o&&o[k]!==undefined?o[k]:undefined), obj) }
function setPath(obj, path, val){
  const keys = path.split("."); let o = obj;
  while(keys.length>1){ const k=keys.shift(); if(!o[k]||typeof o[k]!=="object") o[k]={}; o=o[k] }
  o[keys[0]] = val;
}
function hField(label, path, value, type="text"){
  if(type==="textarea") return `<div class="field full"><label>${esc(label)}</label><textarea data-path="${path}" rows="3">${esc(value||"")}</textarea></div>`;
  return `<div class="field"><label>${esc(label)}</label><input data-path="${path}" value="${esc(value||"")}"></div>`;
}
function hImage(label, path, value, hint){
  return `<div class="field full"><label>${esc(label)}</label>
    <div class="home-img-row" data-imgwrap="${path}">
      <img class="home-img-preview" data-imgpreview="${path}" src="${value && String(value).startsWith("data:")||value?esc(value):''}" alt="" ${value?'':'style="display:none"'}>
      <div class="home-img-info"><span class="muted" style="font-size:.75rem">${esc(hint||"Upload from your device")}</span>
        <div class="upload-actions" style="margin-top:8px;justify-content:flex-start">
          <label class="btn btn-ghost btn-sm upload-label">Choose photo<input type="file" accept="image/*" data-imgfile="${path}" hidden></label>
          <button type="button" class="btn btn-ghost btn-sm" data-imgclear="${path}">Remove</button>
        </div>
      </div>
      <input type="hidden" data-imgpath="${path}" value="${String(value||"").startsWith("data:")?esc(value):''}">
      <input data-path="${path}" value="${String(value||"").startsWith("data:")?'':esc(value||"")}" placeholder="Or paste an image URL">
    </div>
  </div>`;
}
function homeEditorPanel(){
  const H = State.db.home || DEFAULT_HOME;
  const D = DEFAULT_HOME;
  const page = (location.pathname.split("/").pop() || "index.html");
  const src = (page.endsWith(".html") ? page : "index.html") + "#/home";
  const group = (title, body, sub) => '<div class="editor-group"><div class="editor-group-head"><h3>'+esc(title)+'</h3>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div><div class="editor-group-body">'+body+'</div></div>';
  const two = inner => '<div class="form-two">' + inner + '</div>';
  const p = [];
  const catItems = (H.categories && H.categories.items && H.categories.items.length) ? H.categories.items : (D.categories.items||[]);
  const lb = H.lookbook || D.lookbook || {};
  const lbCards = (lb.cards && lb.cards.length) ? lb.cards : (D.lookbook.cards||[]);

  p.push(head("Home Page", "Every text and picture on your home screen — editable live.",
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" id="homeReset">Reset to default</button><button class="btn btn-primary btn-sm" id="homeSave">Save changes</button></div>'));
  p.push('<div class="editor-layout"><div class="editor-form">');

  p.push(group("Header & Navigation",
    hImage("Logo image","header.logoImage",H.header.logoImage || "assets/logo.jpg","Upload your logo image (shown in header)")+
    two(
    hField("Logo first part","header.brandFirst",H.header.brandFirst)+
    hField("Logo second part","header.brandSecond",H.header.brandSecond)+
    hField("Home link","header.navHome",H.header.navHome)+
    hField("Shop link","header.navShop",H.header.navShop)+
    hField("About link","header.navAbout",H.header.navAbout)+
    hField("Contact link","header.navContact",H.header.navContact)+
    hField("Admin link","header.navAdmin",H.header.navAdmin)+
    hField("Search placeholder","header.searchPlaceholder",H.header.searchPlaceholder)
  )));

  p.push(group("Hero Section",
    two(
      hField("Small label","hero.eyebrow",H.hero.eyebrow)+
      hField("Title line 1","hero.line1",H.hero.line1)+
      hField("Title line 2 (outline)","hero.line2",H.hero.line2)+
      hField("Title line 3 (acid)","hero.line3",H.hero.line3)
    )+
    hField("Description","hero.desc",H.hero.desc,"textarea")+
    two(
      hField("First button","hero.btn1",H.hero.btn1)+
      hField("Second button","hero.btn2",H.hero.btn2)+
      hField("Stat 1 value","hero.stat1Value",H.hero.stat1Value)+
      hField("Stat 1 label","hero.stat1Label",H.hero.stat1Label)+
      hField("Stat 2 value","hero.stat2Value",H.hero.stat2Value)+
      hField("Stat 2 label","hero.stat2Label",H.hero.stat2Label)+
      hField("Stat 3 value","hero.stat3Value",H.hero.stat3Value)+
      hField("Stat 3 label","hero.stat3Label",H.hero.stat3Label)+
      hField("Top badge title","hero.badge1Title",H.hero.badge1Title)+
      hField("Top badge text","hero.badge1Text",H.hero.badge1Text)+
      hField("Bottom badge title","hero.badge2Title",H.hero.badge2Title)+
      hField("Bottom badge text","hero.badge2Text",H.hero.badge2Text)+
      hField("Floating note","hero.floatNote",H.hero.floatNote || (D.hero.floatNote||""))+
      hField("Scroll hint","hero.scroll",H.hero.scroll)
    )+
    hImage("Hero shoe photo","hero.image",H.hero.image,"Upload a photo of your main shoe")
  ));

  p.push(group("Moving Text Bar",
    '<div class="field full"><label>Words (one per line)</label><textarea data-array="marquee.items" rows="4">'+esc((H.marquee.items||[]).join("\n"))+'</textarea></div>'));

  p.push(group("Featured Products Section",
    two(
      hField("Small label","featured.eyebrow",(H.featured&&H.featured.eyebrow)||"")+
      hField("Heading","featured.title",(H.featured&&H.featured.title)||"")+
      hField("Highlighted word","featured.accent",(H.featured&&H.featured.accent)||"")+
      hField("Link label","featured.link",(H.featured&&H.featured.link)||"")+
      hField("Number of products","featured.count",(H.featured&&H.featured.count)||4)
    )+hField("Description","featured.lead",(H.featured&&H.featured.lead)||"","textarea")
  ));

  p.push(group("Category Section",
    two(
      hField("Small label","categories.eyebrow",H.categories.eyebrow)+
      hField("Heading","categories.title",H.categories.title)+
      hField("Highlighted word","categories.accent",H.categories.accent)+
      hField("Explore label","categories.exploreLabel",H.categories.exploreLabel || "Explore")
    )+
    '<div style="margin-top:14px;display:flex;flex-direction:column;gap:14px">'+
      catItems.map((c,i)=>`
        <div style="padding:14px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.02)">
          <div style="font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;font-weight:700">Category ${i+1}</div>
          <div class="form-two">
            ${hField("Name","categories.items."+i+".name", c.name || "")}
            ${hField("Icon (emoji)","categories.items."+i+".icon", c.icon || "")}
          </div>
          ${hImage("Category image (optional)","categories.items."+i+".image", c.image || "", "Upload an image or leave empty to use icon")}
        </div>`).join('')+
    '</div>'
  ));

  p.push(group("Story Section",
    two(
      hField("Small label","story.eyebrow",H.story.eyebrow)+
      hField("Heading","story.title",H.story.title)+
      hField("Highlighted word","story.accent",H.story.accent)+
      hField("Button label","story.btn",H.story.btn)+
      hField("Instagram handle","story.handle",H.story.handle)+
      hField("Handle caption","story.handleSub",H.story.handleSub)
    )+
    hField("Main paragraph","story.lead",H.story.lead,"textarea")+
    hField("Second paragraph","story.body",H.story.body,"textarea")+
    hImage("Story photo","story.image",H.story.image,"Upload a photo for the story section")+
    hImage("Small profile photo","story.profileImage",H.story.profileImage || "assets/profile.jpg","Small avatar shown on the story image")
  ));

  p.push(group("Lookbook / Vibe Section",
    two(
      hField("Small label","lookbook.eyebrow",lb.eyebrow || (D.lookbook.eyebrow||""))+
      hField("Heading","lookbook.title",lb.title || (D.lookbook.title||""))+
      hField("Highlighted word","lookbook.accent",lb.accent || (D.lookbook.accent||""))+
      hField("Description","lookbook.lead",lb.lead || (D.lookbook.lead||""))
    )+
    '<div style="margin-top:14px;display:flex;flex-direction:column;gap:14px">'+
      lbCards.map((card,i)=>`
        <div style="padding:14px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.02)">
          <div style="font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;font-weight:700">Lookbook card ${i+1}</div>
          <div class="form-two">
            ${hField("Number label","lookbook.cards."+i+".num", card.num || String(i+1).padStart(2,'0'))}
            ${hField("Title","lookbook.cards."+i+".title", card.title || "")}
          </div>
          ${hImage("Card image","lookbook.cards."+i+".image", card.image || "", "Upload a photo for this lookbook card")}
        </div>`).join('')+
    '</div>'
  ));

  p.push(group("Final Banner",
    two(
      hField("Small label","cta.eyebrow",H.cta.eyebrow)+
      hField("Button label","cta.btn",H.cta.btn)
    )+
    hField("Heading","cta.title",H.cta.title,"textarea")+
    hField("Description","cta.desc",H.cta.desc,"textarea")));

  p.push(group("Footer",
    two(
      hField("Explore heading","footer.explore",H.footer.explore)+
      hField("Categories heading","footer.categories",H.footer.categories)+
      hField("Visit heading","footer.visit",H.footer.visit)+
      hField("Bottom note","footer.note",H.footer.note)
    )+hField("Brand description","footer.tagline",H.footer.tagline,"textarea")));

  p.push('<div style="display:flex;gap:8px;flex-wrap:wrap;padding:18px 0 6px"><button class="btn btn-ghost" id="homeReset2">Reset to default</button><button class="btn btn-primary" id="homeSave2">Save changes</button></div>');
  p.push('</div><div class="editor-preview">');
  p.push('<div class="preview-bar"><span class="live-dot"></span> Live home screen <div style="margin-left:auto;display:flex;gap:8px"><button class="act-btn" id="previewReload" title="Refresh preview">'+svg("home")+'</button><a class="act-btn" href="'+esc(src)+'" target="_blank" rel="noopener" title="Open in new tab">'+svg("eye")+'</a></div></div>');
  p.push('<iframe id="homePreview" src="'+esc(src)+'" title="Home page preview"></iframe>');
  p.push('<p class="muted" style="font-size:.72rem;margin-top:10px">Save to update the preview and the real website.</p>');
  p.push('</div></div>');
  return p.join('');
}

function bindHomeEditor(){
  const frame = $("#homePreview");
  const reload = () => { if(frame) frame.src = frame.src };
  const deepMerge = (base, extra) => {
    if(Array.isArray(base)) return Array.isArray(extra) ? extra : base;
    if(base && typeof base === 'object'){
      const out = {...base};
      if(extra && typeof extra === 'object'){
        for(const k of Object.keys(extra)){
          const bv = base[k];
          const ev = extra[k];
          out[k] = (bv && typeof bv === 'object') ? deepMerge(bv, ev) : ev;
        }
      }
      return out;
    }
    return extra === undefined ? base : extra;
  };

  const save = () => {
    const home = deepMerge(JSON.parse(JSON.stringify(DEFAULT_HOME)), JSON.parse(JSON.stringify(State.db.home || {})));
    // ensure editable arrays exist
    if(!home.categories || !Array.isArray(home.categories.items)) home.categories = {...(home.categories||{}), items: JSON.parse(JSON.stringify(DEFAULT_HOME.categories.items))};
    if(!home.lookbook || !Array.isArray(home.lookbook.cards)) home.lookbook = {...(home.lookbook||{}), cards: JSON.parse(JSON.stringify(DEFAULT_HOME.lookbook.cards))};

    $$("[data-path]").forEach(el => setPath(home, el.dataset.path, el.value));
    $$("[data-array]").forEach(el => setPath(home, el.dataset.array, el.value.split("\n").map(s=>s.trim()).filter(Boolean)));
    $$("[data-imgpath]").forEach(el => { if(el.value) setPath(home, el.dataset.imgpath, el.value) });
    if(home.featured) home.featured.count = Math.max(1, Math.min(12, +home.featured.count || 4));
    State.db.home = home;
    try { DB.save(State.db) } catch(e){ toast("Storage full — use smaller photos"); return }
    State.db = DB.get();
    if(window.applySiteText) window.applySiteText();
    toast("Home page saved");
    reload();
  };
  const reset = () => {
    State.db.home = JSON.parse(JSON.stringify(DEFAULT_HOME));
    DB.save(State.db); State.db = DB.get();
    if(window.applySiteText) window.applySiteText();
    refresh(); toast("Home page reset");
  };
  ["#homeSave","#homeSave2"].forEach(s=>{ const el=$(s); if(el) el.onclick=save });
  ["#homeReset","#homeReset2"].forEach(s=>{ const el=$(s); if(el) el.onclick=reset });
  const rl=$("#previewReload"); if(rl) rl.onclick=reload;
  $$("[data-imgfile]").forEach(inp => inp.onchange = async () => {
    const f = inp.files[0]; if(!f) return;
    if(!f.type.startsWith("image/")){ toast("Please choose an image"); return }
    try {
      const data = await compressFile(f, 1100, .72);
      const path = inp.dataset.imgfile;
      const hidden = $(`[data-imgpath="${path}"]`);
      const preview = $(`[data-imgpreview="${path}"]`);
      if(hidden) hidden.value = data;
      if(preview){ preview.src = data; preview.style.display="block" }
      const urlInput = $(`[data-path="${path}"]`); if(urlInput) urlInput.value = "";
      toast("Photo added");
    } catch(e){ toast(e.message) }
  });
  $$("[data-imgclear]").forEach(btn => btn.onclick = () => {
    const path = btn.dataset.imgclear;
    const hidden = $(`[data-imgpath="${path}"]`); if(hidden) hidden.value="";
    const urlInput = $(`[data-path="${path}"]`); if(urlInput) urlInput.value="";
    const preview = $(`[data-imgpreview="${path}"]`); if(preview){ preview.removeAttribute("src"); preview.style.display="none" }
  });
}
  /* ---------- mount events ---------- */
  function mount(){
    if(!logged()){ document.addEventListener("DOMContentLoaded",()=>{}); bind(()=>{
      const f=$("#adminLogin"); if(f) f.onsubmit=e=>{
        e.preventDefault();
        if($("#adUser").value.trim()==="admin" && $("#adPass").value==="ukshoes2026"){
          sessionStorage.setItem("uk_admin","1"); renderRoute(); toast("Welcome back, admin");
        } else toast("Incorrect credentials");
      };
    }); return }

    bind(()=>{
      $$("[data-tab]").forEach(b=>b.onclick=()=>{ tab=b.dataset.tab; refresh() });
      if(tab==="homepage") bindHomeEditor();
      const lo=$("#adminLogout"); if(lo) lo.onclick=()=>{ sessionStorage.removeItem("uk_admin"); renderRoute(); toast("Signed out") };
      $$("[data-goto]").forEach(b=>b.onclick=()=>{ tab=b.dataset.goto; refresh() });

      if(tab==="products"){
        const add=$("#addProduct"); if(add) add.onclick=()=>productModal(null);
        const search=$("#prodSearch"); if(search) search.oninput=()=>{ $("#prodRows").innerHTML=productRows(State.db.products.filter(p=>[p.name,p.brand,p.category].join(' ').toLowerCase().includes(search.value.toLowerCase()))) };
        $$("[data-edit]").forEach(b=>b.onclick=()=>productModal(State.db.products.find(p=>p.id===b.dataset.edit)));
        $$("[data-del]").forEach(b=>b.onclick=()=>modal("Delete product","This can't be undone.",`<p class="muted">Remove <b>${esc((State.db.products.find(p=>p.id===b.dataset.del)||{}).name)}</b> from the catalog?</p>`,[
          {label:"Cancel"},{label:"Delete",cls:"btn-primary",action:()=>{ State.db.products=State.db.products.filter(p=>p.id!==b.dataset.del); DB.save(State.db); State.db=DB.get(); refresh(); toast("Product deleted") }}]));
      }
      if(tab==="orders"){
        $$("[data-status]").forEach(b=>b.onclick=()=>{
          const o=State.db.orders.find(x=>x.id===b.dataset.status);
          const flow={new:"processing",processing:"shipped",shipped:"done",done:"new"};
          o.status=flow[o.status]||"new"; DB.save(State.db); State.db=DB.get(); refresh(); toast("Status updated");
        });
        $$("[data-delorder]").forEach(b=>b.onclick=()=>modal("Delete order","",`<p class="muted">Remove order <b>${esc(b.dataset.delorder)}</b>?</p>`,[
          {label:"Cancel"},{label:"Delete",cls:"btn-primary",action:()=>{ State.db.orders=State.db.orders.filter(o=>o.id!==b.dataset.delorder); DB.save(State.db); State.db=DB.get(); refresh() }}]));
      }
      if(tab==="messages"){
        $$("[data-delmsg]").forEach(b=>b.onclick=()=>{ State.db.orders=State.db.orders.filter(o=>o.id!==b.dataset.delmsg); DB.save(State.db); State.db=DB.get(); refresh(); toast("Message deleted") });
      }
      if(tab==="settings"){
        const f=$("#settingsForm"); if(f) f.onsubmit=e=>{
          e.preventDefault(); const d=Object.fromEntries(new FormData(f));
          d.lat=+d.lat; d.lng=+d.lng; State.db.store={...State.db.store,...d}; DB.save(State.db); State.db=DB.get(); toast("Settings saved"); refresh();
        };
        $$("[data-toggle]").forEach(t=>t.onclick=()=>{
          const k=t.dataset.toggle; State.db.settings=State.db.settings||{}; State.db.settings[k]=!State.db.settings[k];
          DB.save(State.db); State.db=DB.get(); t.classList.toggle("on",!!State.db.settings[k]); toast("Preference updated");
        });
      }
    });
  }

  function bind(fn){ if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",fn,{once:true}); else fn() }

  function productModal(p){
    const editing = !!p;
    modal(editing?"Edit product":"Add product", editing?"Update the details below.":"Fill in the details to add a new pair.", productForm(p), [
      {label:"Cancel"},
      {label:editing?"Save changes":"Add product",cls:"btn-primary",keepOpen:true,action:()=>{
        const name=$("#fName").value.trim(), price=+$("#fPrice").value;
        if(!name||!price){ toast("Name and price are required"); return false }
        let extraData = []; try { extraData = JSON.parse($("#fImagesData").value||"[]") } catch(e) {}
        const dataUrl = $("#fImageData").value;
        const imgUrl = $("#fImage").value.trim();
        const main = dataUrl || imgUrl || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900";
        const urlExtras = $("#fImages").value.split(",").map(s=>s.trim()).filter(Boolean);
        const before = JSON.stringify(State.db.products);
        const obj = {
          id: editing?p.id:"p"+Date.now().toString().slice(-6),
          name, brand:$("#fBrand").value.trim(), category:$("#fCat").value,
          price, oldPrice:+$("#fOld").value||0, rating:+$("#fRating").value||4.5,
          badge:$("#fBadge").value.trim(), stock:+$("#fStock").value||0,
          featured:$("#fFeatured").checked,
          sizes:$("#fSizes").value.split(",").map(s=>s.trim()).filter(Boolean),
          colors:$("#fColors").value.split(",").map(s=>s.trim()).filter(Boolean),
          image: main,
          images:[ main, ...extraData, ...urlExtras ],
          description:$("#fDesc").value.trim()
        };
        if(editing) State.db.products=State.db.products.map(x=>x.id===p.id?obj:x);
        else State.db.products.unshift(obj);
        try { DB.save(State.db) }
        catch(err){
          State.db.products = JSON.parse(before);
          toast("Storage is full — use smaller or fewer photos");
          return false;
        }
        State.db=DB.get(); closeModal(); refresh(); toast(editing?"Product updated":"Product added");
      }}
    ]);
    bindUploads();
  }

  function refresh(){ const m=$("#adminMain"); if(m){ m.innerHTML=panel(); bindAdmin() } }
  function bindAdmin(){ mount() }
  function renderRoute(){ const a=$("#app"); if(a) a.innerHTML=`<div class="view view-admin">${render()}</div>`; window.scrollTo({top:0,behavior:"instant"}); syncNav(); mount() }

  return { render, mount, refresh };
})();
window.Admin = Admin;
