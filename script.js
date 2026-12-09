// ===== PRODUCTS: edit names, prices, colours here =====
// [id, name, category, original price, % off, colours, bestSeller, newArrival, rating, review count, "W x H x D inches", strap]
const P = [
 ["ariana","Ariana Hobo Bag","Hobo",3990,50,[["Black","#161616"],["Maroon","#6b1020"],["Tan","#b5733a"]],1,1,4.8,231,"10 x 5 x 3",24],
 ["zoya","Zoya Shoulder Bag","Shoulder",4500,50,[["Black","#161616"],["Cream","#e9dcc3"]],1,0,4.7,184,"11 x 6 x 3",22],
 ["noor","Noor Tote Bag","Tote",5200,56,[["Brown","#7a4a2a"],["Black","#161616"],["Beige","#cdb48f"]],1,0,4.9,312,"14 x 11 x 5",20],
 ["mehr","Mehr Crossbody Bag","Crossbody",3200,50,[["Maroon","#6b1020"],["Black","#161616"]],1,0,4.6,97,"9 x 6 x 3",48],
 ["sana","Sana Mini Hobo","Hobo",2800,40,[["Tan","#b5733a"],["Olive","#5b6140"],["Black","#161616"]],0,1,4.5,41,"9 x 5 x 2",22],
 ["hira","Hira Chain Bag","Shoulder",4100,60,[["Black","#161616"],["Pink","#d98ca3"]],0,1,4.7,58,"10 x 6 x 3",26],
 ["alina","Alina Hand Bag","Hand Bag",3600,50,[["Cream","#e9dcc3"],["Maroon","#6b1020"]],0,1,4.4,29,"12 x 8 x 4",10],
 ["dua","Dua Sling Bag","Crossbody",2990,70,[["Black","#161616"],["Brown","#7a4a2a"],["Pink","#d98ca3"]],0,1,4.6,73,"8 x 5 x 2",40],
 ["daisy","Daisy Granny Square Tote","Crochet",3200,15,[["Cream","#e9dcc3"],["Brown","#7a4a2a"]],1,1,4.9,36,"12 x 11 x 4",18],
 ["sage","Sage Floral Crochet Bag","Crochet",2850,10,[["Sage","#78836b"],["Cream","#e9dcc3"]],0,1,4.8,24,"10 x 8 x 3",20]
].map(a => ({id:a[0],name:a[1],cat:a[2],was:a[3],off:a[4],cols:a[5],best:a[6],nw:a[7],rate:a[8],n:a[9],dim:a[10].split(" x "),strap:a[11]}));
const CATS = ["Tote","Shoulder","Crossbody","Hobo","Hand Bag","Crochet"];
const PHOTO = {ariana:"rose-hobo",zoya:"black-quilted",noor:"ivory-tote",mehr:"tan-crossbody",sana:"rose-hobo",hira:"black-quilted",alina:"ivory-tote",dua:"tan-crossbody",daisy:"crochet-cream",sage:"crochet-sage"};
const POL = {
 "Terms of Service":"This is a demo store created for a university assignment. Prices and products are for demonstration only.",
 "Refund Policy":"7-day return or exchange on unused items in original packaging (demo policy).",
 "Privacy Policy":"We do not store real customer data. Anything typed at checkout stays in your browser only.",
 "Contact":"Email: support@classycarry.com (demo address)."
};

// ===== helpers =====
const $ = s => document.querySelector(s), Rs = n => "Rs. " + n.toLocaleString("en-US");
const find = id => P.find(p => p.id === id), price = p => Math.round(p.was * (100 - p.off) / 100);
const bag = c => `<svg viewBox="0 0 200 200"><path d="M62 85C62 15 138 15 138 85" fill="none" stroke="${c}" stroke-width="8"/><path d="M22 92C22 82 178 82 178 92C178 155 140 178 100 178C60 178 22 155 22 92Z" fill="${c}"/><rect x="91" y="98" width="18" height="24" rx="4" fill="#d4af37"/></svg>`;
// if a real photo is missing in /images, a drawn bag is shown instead
window.fb = (e, c) => e.outerHTML = `<div class="ph">${bag(c)}</div>`;
const img = (p, i) => `<img src="images/${PHOTO[p.id] || "ivory-tote"}.jpg" alt="${p.name} ${p.cols[i][0]}" onerror="fb(this,'${p.cols[i][1]}')">`;
const stars = p => `<span class="st">${"★".repeat(Math.round(p.rate))}${"☆".repeat(5 - Math.round(p.rate))} <small>(${p.n})</small></span>`;
const sel = {};
let cart = []; try { cart = JSON.parse(localStorage.getItem("cc") || "[]"); } catch (e) {}
let step = 1;

// ===== product cards =====
function card(p) {
  const i = sel[p.id] || 0;
  return `<div class="card" id="c-${p.id}">
   <div class="im" onclick="detail('${p.id}')">${img(p, i)}<span class="off">-${p.off}% OFF</span>${p.nw ? '<span class="tag">NEW</span>' : ""}</div>
   <div class="info"><div class="sw">${p.cols.map((c, k) => `<i style="background:${c[1]}" title="${c[0]}" class="${k === i ? "on" : ""}" onclick="pick('${p.id}',${k})"></i>`).join("")}</div>
   <h3 onclick="detail('${p.id}')">${p.name}</h3>${stars(p)}
   <div class="pr"><b>${Rs(price(p))}</b><s>${Rs(p.was)}</s></div>
   <button class="add" onclick="add('${p.id}')">Add to Cart</button></div></div>`;
}
function pick(id, k) { sel[id] = k; const p = find(id); $("#c-" + id).outerHTML = card(p); }
function grid(el, list) { $(el).innerHTML = list.length ? list.map(card).join("") : "<p>No bags found.</p>"; }
function showAll(cat, text) {
  grid("#gAll", P.filter(p => (!cat || p.cat === cat) && (!text || (p.name + " " + p.cat).toLowerCase().includes(text))));
  $("#filt").textContent = cat ? cat + " bags" : text ? 'Results for "' + text + '"' : "All bags";
}
function filterCat(c) { closeSide(); showAll(c); $("#all").scrollIntoView(); }
function setup() {
  grid("#gBest", P.filter(p => p.best)); grid("#gNew", P.filter(p => p.nw)); showAll();
  $("#catRow").innerHTML = CATS.map((c, i) => { const p = P.find(x => x.cat === c) || P[0];
    return `<div class="cat" onclick="filterCat('${c}')"><div class="ph">${img(p,0)}</div><b>${c === "Crochet" ? "Crochet Bags" : c + " Bags"}</b></div>`; }).join("");
  $("#sideCats").innerHTML = `<a href="#" onclick="filterCat();return false">All Bags</a>` + CATS.map(c => `<a href="#" onclick="filterCat('${c}');return false">${c} Bags</a>`).join("");
}

// ===== product detail popup =====
let dq = 1;
function detail(id) {
  const p = find(id), i = sel[id] || 0;
  modal(`<div class="im">${img(p, i)}<span class="off">-${p.off}% OFF</span></div>
   <div><h2 style="text-align:left">${p.name}</h2>${stars(p)}
   <p class="pr" style="margin:8px 0"><b>${Rs(price(p))}</b><s>${Rs(p.was)}</s></p>
   <p><b>Colour:</b> ${p.cols.map(c => c[0]).join(", ")}</p><p><b>Size:</b> Medium</p>
   <div class="sw" style="margin:8px 0">${p.cols.map((c, k) => `<i style="background:${c[1]}" class="${k === i ? "on" : ""}" onclick="sel['${id}']=${k};detail('${id}');pick('${id}',${k})"></i>`).join("")}</div>
   <button class="add" style="width:100%" onclick="add('${id}');closeM()">Add to Cart</button></div>
   <div class="full-w"><p><b>Material:</b> ${p.cat === "Crochet" ? "Soft cotton yarn, hand-crocheted finish" : "High-quality synthetic leather"}</p><p><b>Design:</b> ${p.cat === "Crochet" ? "Handmade-inspired texture with a charming finish" : "Modern, sleek look"}</p>
   <p><b>Features:</b></p><ul><li>Single Zipper Compartment: keep your essentials secure and organized.</li>
   <li>Adjustable Shoulder Strap: easily customize the strap length (${p.strap} inches).</li><li>${p.cat === "Crochet" ? "Lightweight, textured design for everyday styling." : "Dual Zip Runners for extra convenience."}</li></ul>
   <p><b>Dimensions:</b></p><ul><li>Width: ${p.dim[0]} inches</li><li>Height: ${p.dim[1]} inches</li><li>Depth: ${p.dim[2]} inches</li></ul>
   <p style="margin-top:8px">Perfect for on-the-go women who need a practical yet stylish accessory, whether running errands or heading out for a casual day.</p></div>
   <div class="full-w"><h3>Customer Reviews</h3><div class="rev">No reviews yet. This is a demo store, so the reviews section is kept empty.</div></div>`);
}
function modal(h) { $("#mod").innerHTML = `<div class="box"><button class="x" onclick="closeM()">×</button>${h}</div>`; $("#mod").classList.add("on"); }
function closeM() { $("#mod").classList.remove("on"); }
$("#mod").onclick = e => { if (e.target.id === "mod") closeM(); };

// ===== cart + checkout =====
function add(id) {
  const c = sel[id] || 0, it = cart.find(x => x.id === id && x.c === c);
  it ? it.q++ : cart.push({id, c, q: 1});
  step = 1; openCart();
}
function qty(k, d) { cart[k].q += d; if (cart[k].q < 1) cart.splice(k, 1); drawCart(); }
function openCart() { drawCart(); $("#cartD").classList.add("on"); $("#ov").classList.add("on"); }
function closeAll() { $("#cartD").classList.remove("on"); closeSide(); }
function closeSide() { $("#side").classList.remove("on"); $("#ov").classList.remove("on"); }
function drawCart() {
  const q = cart.reduce((a, i) => a + i.q, 0), sub = cart.reduce((a, i) => a + price(find(i.id)) * i.q, 0);
  const bulk = q >= 10 ? Math.round(sub * .15) : 0, ship = !cart.length || sub - bulk >= 10000 ? 0 : 250, tot = sub - bulk + ship;
  $("#cnt").textContent = q; localStorage.setItem("cc", JSON.stringify(cart));
  const S = n => `<span class="${step === n ? "a" : ""}">${n}. ${["Cart", "Details", "Done"][n - 1]}</span>`;
  let h = `<button class="x" onclick="closeAll()">×</button><h3>Your Cart</h3><div class="steps">${S(1)}${S(2)}${S(3)}</div>`;
  if (step === 3) { $("#cartD").innerHTML = h + `<p style="line-height:1.7">✅ <b>Order placed (demo)!</b><br>Order #CC${Date.now().toString().slice(-6)}<br>Thank you for shopping with Classy Carry. No real payment was taken.</p><button class="btn full" onclick="closeAll()">CONTINUE SHOPPING</button>`; return; }
  h += cart.length ? cart.map((it, k) => { const p = find(it.id);
    return `<div class="ci">${img(p, it.c)}<div><b>${p.name}</b><br><small>${p.cols[it.c][0]} · ${Rs(price(p))}</small></div>
    <span class="q"><button onclick="qty(${k},-1)">−</button> ${it.q} <button onclick="qty(${k},1)">+</button></span></div>`; }).join("") : "<p>Your cart is empty.</p>";
  h += `<div class="tot"><p><span>Subtotal</span><span>${Rs(sub)}</span></p>${bulk ? `<p><span>Bulk discount (10+ bags, 15%)</span><span>-${Rs(bulk)}</span></p>` : ""}
   <p><span>Delivery</span><span>${ship ? Rs(ship) : "FREE"}</span></p><p class="g"><span>Total</span><span>${Rs(tot)}</span></p></div>`;
  if (step === 1) h += cart.length ? `<button class="btn full" onclick="step=2;drawCart()">PROCEED TO CHECKOUT</button>` : "";
  else h += `<form onsubmit="step=3;cart=[];drawCart();return false"><input required placeholder="Full name"><input required placeholder="Phone number"><input placeholder="Business name (optional, for B2B)">
   <textarea required placeholder="Delivery address"></textarea><select><option>Cash on Delivery</option><option>Card (demo, no real payment)</option></select>
   <button class="btn full">PLACE ORDER (DEMO)</button></form><p class="full" style="font-size:.75rem;color:#777">🔒 Demo checkout: do not enter real card or personal data.</p>`;
  $("#cartD").innerHTML = h;
}

// ===== page events =====
$("#cartBtn").onclick = () => { step = 1; openCart(); };
$("#menu").onclick = () => { $("#side").classList.add("on"); $("#ov").classList.add("on"); };
$("#ov").onclick = closeAll;
$("#side").onclick = e => { if (e.target.tagName === "A" && e.target.getAttribute("href") !== "#") closeSide(); };
$("#srch").onclick = () => { $("#sb").classList.toggle("on"); $("#q").focus(); };
$("#q").oninput = e => { showAll(null, e.target.value.trim().toLowerCase()); $("#all").scrollIntoView(); };
document.querySelectorAll("[data-pol]").forEach(a => a.onclick = e => { e.preventDefault(); const t = a.dataset.pol; modal(`<div class="full-w"><h3>${t}</h3><p style="margin-top:8px">${POL[t]}</p></div>`); });
setup(); drawCart();
