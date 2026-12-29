"use strict";
const categories = [
 { id:"fixadores", name:"Parafusos e fixadores", icon:"bolt" },
 { id:"hidraulica", name:"Hidráulica", icon:"pipe" },
 { id:"eletrica", name:"Elétrica", icon:"socket" },
 { id:"pintura", name:"Pintura", icon:"paint" },
 { id:"ferramentas", name:"Ferramentas", icon:"wrench" },
 { id:"obra", name:"Obra e jardim", icon:"shovel" },
 { id:"utilidades", name:"Acessórios e utilidades", icon:"wheel" }
];
const records = [
 ["fixadores","Parafuso sextavado","Fixação mecânica em metal; consulte a rosca e o comprimento.","bolt"],
 ["fixadores","Parafuso para madeira","Fixação em madeira; escolha medida e cabeça.","screw"],
 ["fixadores","Parafuso autoperfurante","Fixação em metal; consulte o material.","screw"],
 ["fixadores","Porca sextavada","Para conjunto de fixação; confirme diâmetro e rosca.","nut"],
 ["fixadores","Arruela lisa","Distribuição de carga em fixações.","washer"],
 ["fixadores","Bucha de nylon","Para fixações em alvenaria; confirme tamanho.","plug"],
 ["hidraulica","Joelho PVC","Conexão hidráulica para mudança de direção.","pipe"],
 ["hidraulica","Luva PVC","União de tubos; consulte o diâmetro.","coupling"],
 ["hidraulica","Redução PVC","Conexão entre medidas diferentes.","coupling"],
 ["hidraulica","Sifão flexível","Para instalação de pias e lavatórios.","siphon"],
 ["hidraulica","Ralo e grelha","Acabamento e escoamento; consulte medidas.","drain"],
 ["hidraulica","Engate flexível","Para ligação hidráulica; confirme a medida.","hose"],
 ["eletrica","Tomada de parede","Consulte modelo, corrente e padrão necessário.","socket"],
 ["eletrica","Interruptor","Controle de iluminação; escolha configuração.","switch"],
 ["eletrica","Placa e suporte","Acabamento de instalação elétrica.","socket"],
 ["eletrica","Caixa de embutir","Caixa para instalação; confirme formato.","box"],
 ["eletrica","Fita isolante","Para isolamento elétrico; consulte especificação.","tape"],
 ["pintura","Tinta spray","Consulte cor, acabamento e aplicação.","spray"],
 ["pintura","Brocha","Para pintura e aplicação de revestimentos.","paint"],
 ["pintura","Pincel","Para pintura e acabamento; escolha largura.","brush"],
 ["pintura","Rolo de pintura","Consulte modelo para a superfície desejada.","roller"],
 ["pintura","Fita de mascaramento","Proteção e acabamento durante a pintura.","tape"],
 ["ferramentas","Chave combinada","Para aperto e desaperto; consulte medidas.","wrench"],
 ["ferramentas","Arco de serra","Para corte; confirme lâmina e aplicação.","saw"],
 ["ferramentas","Nível de bolha","Auxilia no alinhamento durante trabalhos.","level"],
 ["ferramentas","Alicate","Para manutenção geral; escolha o tipo.","pliers"],
 ["ferramentas","Trena","Para medição; consulte o comprimento.","tapeMeasure"],
 ["ferramentas","Disco abrasivo","Para corte ou desbaste conforme o modelo; confirme aplicação e medida.","disc"],
 ["obra","Carrinho de mão","Transporte de materiais; confirme modelo.","wheelbarrow"],
 ["obra","Pá","Movimentação de materiais; consulte formato.","shovel"],
 ["obra","Rastelo","Ferramenta de limpeza e jardinagem.","rake"],
 ["obra","Vassoura","Para limpeza de pátio e ambientes.","broom"],
 ["obra","Cavadeira","Para trabalhos de solo; consulte modelo.","shovel"],
 ["obra","Peneira","Para separação de materiais; consulte malha.","drain"],
 ["obra","Lona plástica preta","Para cobrir e proteger materiais; consulte espessura e dimensões.","tarp"],
 ["utilidades","Pneu para carrinho de mão","Reposição; confirme aro e medida.","wheel"],
 ["utilidades","Câmara de ar","Para carrinho de mão; confira medida.","washer"],
 ["utilidades","Produto de limpeza automotiva","Consulte a finalidade e o volume.","bottle"],
 ["utilidades","Pulverizador","Aplicação de produtos de limpeza; consulte modelo.","spray"],
 ["utilidades","Fita veda rosca","Vedação de conexões roscadas.","tape"]
];
const products=records.map((r,i)=>({id:"demo-"+(i+1),category:r[0],name:r[1],desc:r[2],icon:r[3]}));
const $=id=>document.getElementById(id);
const normalize=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const categoryName=id=>categories.find(c=>c.id===id)?.name??"Personalizado";
const shape={
 tarp:'<path d="M13 19h42q14 0 14 13v43H13z" fill="#38495a"/><ellipse cx="34" cy="19" rx="21" ry="9" fill="#65717e"/><ellipse cx="34" cy="19" rx="11" ry="4" fill="#283949"/><path d="M18 36h47M18 44h47M18 52h47" stroke="#728297" opacity=".5"/>',
 disc:'<circle cx="40" cy="42" r="32" fill="#4a5361"/><circle cx="40" cy="42" r="21" fill="#d9ae3e"/><circle cx="40" cy="42" r="8" fill="#eef2f6"/><path d="M19 23l7 7M61 23l-7 7M19 61l7-7M61 61l-7-7" stroke="#adb4ba"/>',
 bolt:'<path d="M18 16h41l10 14-10 14H18L8 30z" fill="#a9b7c6"/><path d="M27 44h23v40H27z" fill="#bac8d6"/><path d="M26 54h25M26 62h25M26 70h25M26 78h25"/>',
 screw:'<path d="M24 12h28l6 14-12 9v42l-8 10-8-10V35l-12-9z" fill="#b9c7d6"/><path d="M25 24h26M28 48l18-6M28 59l18-6M28 70l18-6"/>',
 nut:'<path d="M40 7l30 17v34L40 75 10 58V24z" fill="#b6c6d6"/><circle cx="40" cy="41" r="17" fill="#edf2f6"/><path d="M17 27l23-14 22 14" opacity=".5"/>',
 washer:'<circle cx="40" cy="41" r="31" fill="#bac7d3"/><circle cx="40" cy="41" r="16" fill="#f4f7fa"/><path d="M15 42c0-17 10-25 25-25" opacity=".4"/>',
 plug:'<path d="M28 8h24l5 15-6 51-11 10-11-10-6-51z" fill="#e2d8bb"/><path d="M34 19v49M46 19v49M24 29h32M26 42h28"/>',
 pipe:'<path d="M10 63V34Q10 15 30 15h37v26H41q-3 0-3 4v18z" fill="#e8e5d9"/><path d="M8 57h32v15H8zM60 12h14v32H60z" fill="#f4f1e9"/>',
 coupling:'<path d="M14 16h52v49H14z" rx="7" fill="#e5e4dc"/><ellipse cx="40" cy="16" rx="26" ry="7" fill="#f8f5ea"/><ellipse cx="40" cy="16" rx="17" ry="4" fill="#9ca5ad"/><path d="M14 27h52M14 55h52"/>',
 siphon:'<path d="M17 11v39c0 16 9 26 24 26h3c15 0 23-10 23-24v-9" fill="none" stroke="#aab8c5" stroke-width="15"/><path d="M17 11v39c0 16 9 26 24 26h3c15 0 23-10 23-24v-9" fill="none" stroke="#e9e7d8" stroke-width="9"/><path d="M10 13h14M60 45h14"/>',
 drain:'<rect x="9" y="10" width="62" height="62" rx="8" fill="#b0bdc7"/><circle cx="40" cy="41" r="23" fill="#edf2f5"/><path d="M40 18v46M17 41h46M24 25l32 32M56 25L24 57" stroke-width="3"/>',
 hose:'<path d="M10 15v34q0 23 23 23h15q21 0 21-22V29" fill="none" stroke="#b0bdc7" stroke-width="13"/><path d="M10 15v34q0 23 23 23h15q21 0 21-22V29" fill="none" stroke="#ebf0f4" stroke-width="5" stroke-dasharray="2 3"/><path d="M3 9h14v11H3zM62 22h14v12H62z" fill="#9eaabd"/>',
 socket:'<rect x="13" y="7" width="54" height="70" rx="8" fill="#eef1f2"/><rect x="22" y="18" width="36" height="47" rx="4" fill="#d7dfe4"/><circle cx="32" cy="34" r="3" fill="#3b4e62"/><circle cx="48" cy="34" r="3" fill="#3b4e62"/><circle cx="40" cy="44" r="3" fill="#3b4e62"/>',
 switch:'<rect x="13" y="7" width="54" height="70" rx="6" fill="#edf1f4"/><rect x="23" y="18" width="34" height="47" rx="4" fill="#d6dde2"/><path d="M23 42h34M26 21h28" stroke="#a4b2c0"/>',
 box:'<rect x="11" y="14" width="58" height="53" rx="4" fill="#e8b93c"/><rect x="22" y="24" width="36" height="33" rx="4" fill="#f0d47d"/><circle cx="17" cy="20" r="2"/><circle cx="63" cy="61" r="2"/>',
 tape:'<circle cx="40" cy="40" r="29" fill="#304661"/><circle cx="40" cy="40" r="16" fill="#ecf2f6"/><path d="M62 58l13 7v7L55 63" fill="#304661"/>',
 spray:'<rect x="24" y="15" width="32" height="61" rx="7" fill="#92b3d4"/><rect x="27" y="4" width="26" height="13" rx="3" fill="#243d58"/><path d="M24 36h32v20H24z" fill="#f4c74e"/><path d="M31 44h18M31 49h18"/>',
 paint:'<path d="M14 15h52v24H14z" fill="#e9c665"/><path d="M14 39h52v12H14z" fill="#a8b7c8"/><path d="M35 51h10v29H35z" fill="#b8844f"/><path d="M19 19v16M27 19v16M35 19v16M43 19v16M51 19v16M59 19v16"/>',
 brush:'<path d="M26 11h28v29H26z" fill="#e3c66b"/><path d="M25 35h30v12H25z" fill="#9aabba"/><path d="M35 47h10v29q-5 9-10 0z" fill="#c38c54"/><path d="M31 13v18M40 13v18M49 13v18"/>',
 roller:'<rect x="10" y="10" width="49" height="24" rx="6" fill="#e7d9af"/><path d="M59 22h10v23H40v18" fill="none" stroke="#9aadbf" stroke-width="5"/><rect x="34" y="57" width="12" height="22" rx="5" fill="#d49b35"/>',
 wrench:'<path d="M20 8l-9 15 6 15 16 3 15 38 12-5-15-38 10-13-6-15-9 13-10 2-7-9z" fill="#b3c3d1"/>',
 saw:'<path d="M8 17h57v8H8zM67 17l8 45-9 8-6-11 5-32" fill="#e9b94c"/><path d="M8 58h52M10 58l3 6 4-6 4 6 4-6 4 6 4-6 4 6 4-6 4 6 4-6 4 6 4-6" fill="none"/>',
 level:'<rect x="7" y="23" width="66" height="32" rx="4" fill="#e9ba35"/><rect x="26" y="30" width="28" height="17" rx="5" fill="#b4d4aa"/><circle cx="40" cy="38.5" r="4" fill="#edf5ce"/><path d="M35 31v15M45 31v15" opacity=".5"/>',
 pliers:'<path d="M25 8l4 21 9 9L24 74l-8-3 11-36-8-13zM55 8l-4 21-9 9 14 36 8-3-11-36 8-13z" fill="#acbecd"/><circle cx="40" cy="38" r="5" fill="#d4e0ea"/><path d="M25 50L16 72M55 50l9 22" stroke="#dfab27" stroke-width="7"/>',
 tapeMeasure:'<rect x="12" y="15" width="50" height="53" rx="14" fill="#e9b93c"/><circle cx="36" cy="40" r="15" fill="#243c58"/><path d="M62 50h15v8H62" fill="#f1d277"/><path d="M65 51v4M70 51v4M75 51v4"/>',
 wheelbarrow:'<path d="M6 20h59L55 49H22z" fill="#b9c9d3"/><path d="M22 49l31 17 8-15M55 49l18-31h6" fill="none" stroke-width="4"/><circle cx="24" cy="64" r="12" fill="#34475d"/><circle cx="24" cy="64" r="5" fill="#a5b4bf"/>',
 shovel:'<path d="M36 8h8v46h-8z" fill="#c18d57"/><path d="M27 5h26v12H27z" rx="5" fill="#304d66"/><path d="M23 49h34v14q0 15-17 18-17-3-17-18z" fill="#adbccc"/><path d="M40 52v20"/>',
 rake:'<path d="M36 8h8v48h-8z" fill="#b2814d"/><path d="M12 52h56v8H12z" fill="#d9a635"/><path d="M15 60v15M23 60v15M31 60v15M40 60v15M49 60v15M57 60v15M65 60v15"/>',
 broom:'<path d="M36 7h8v46h-8z" fill="#b88551"/><path d="M24 50h32l8 25H16z" fill="#deb84e"/><path d="M25 53l-4 18M32 53l-2 18M40 53v18M48 53l2 18M55 53l4 18"/>',
 wheel:'<circle cx="40" cy="42" r="31" fill="#3a4b5f"/><circle cx="40" cy="42" r="18" fill="#a9bac7"/><circle cx="40" cy="42" r="7" fill="#e9eef3"/><path d="M16 23l6 6M64 23l-6 6M16 61l6-6M64 61l-6-6" stroke="#8c9aa9"/>',
 bottle:'<path d="M31 4h18v15l13 10v43q0 7-7 7H25q-7 0-7-7V29l13-10z" fill="#adc3d8"/><path d="M27 5h26v13H27z" fill="#344d69"/><path d="M20 40h40v23H20z" fill="#f0c74b"/><path d="M30 48h20M30 54h15"/>'
};
function icon(kind){return '<svg viewBox="0 0 80 88" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#38526b" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">'+(shape[kind]||shape.bolt)+'</svg>'}
function visual(p){return '<div class="product-visual">'+icon(p.icon)+'<small>Ilustração</small></div>'}
const isCatalog=location.pathname.replace(/\/$/,"")==="/catalogo";
const params=new URLSearchParams(location.search);
const categoryParam=params.get("categoria");
let category=isCatalog&&categories.some(c=>c.id===categoryParam)?categoryParam:"all", query="", sort="default", cart=[], notes="";
const featuredNames=["Parafuso sextavado","Joelho PVC","Tomada de parede","Tinta spray","Chave combinada","Carrinho de mão"];
if(isCatalog){document.title="Catálogo | FR Parafusos";$("homeHero").hidden=true;$("categorias").hidden=true;$("homeHow").hidden=true;$("contato").hidden=true;$("catalogControls").hidden=false;$("catalogFilters").hidden=false;$("catalogCta").hidden=true;$("catalogKicker").textContent="CATÁLOGO COMPLETO";$("catalogTitle").textContent="Encontre o que precisa";$("catalogIntro").textContent="Pesquise por nome ou categoria e monte sua lista de orçamento.";document.querySelector('nav a[href="/catalogo"]').setAttribute("aria-current","page");}
try{const raw=JSON.parse(localStorage.getItem("fr-demo-cart-v1")||"{}");if(Array.isArray(raw.items)) cart=raw.items.filter(x=>x&&typeof x.name==="string"&&typeof x.id==="string"&&Number.isFinite(+x.quantity)).slice(0,100).map(x=>({...x,quantity:Math.min(9999,Math.max(1,Math.round(+x.quantity))),measure:String(x.measure||"").slice(0,120)}));notes=typeof raw.notes==="string"?raw.notes.slice(0,500):"";}catch{}
const save=()=>{try{localStorage.setItem("fr-demo-cart-v1",JSON.stringify({items:cart,notes}))}catch{}};
const catCards=$("categoryCards");catCards.innerHTML=categories.map(c=>'<button class="category-card" data-cat="'+c.id+'"><span class="cat-icon">'+icon(c.icon)+'</span><span>'+esc(c.name)+'</span><span>'+products.filter(p=>p.category===c.id).length+' exemplos</span></button>').join("");
$("categorySelect").innerHTML='<option value="all">Todas</option>'+categories.map(c=>'<option value="'+c.id+'">'+esc(c.name)+'</option>').join("");
 $("categorySelect").value=category;
function renderProducts(){let filtered=(isCatalog?products:featuredNames.map(name=>products.find(p=>p.name===name)).filter(Boolean)).filter(p=>(category==="all"||p.category===category)&&normalize(p.name+" "+p.desc+" "+categoryName(p.category)).includes(normalize(query).trim()));if(sort==="az")filtered.sort((a,b)=>a.name.localeCompare(b.name,"pt-BR"));$("count").textContent=filtered.length+" "+(filtered.length===1?"item encontrado":"itens encontrados")+" · catálogo ilustrativo";$("productGrid").innerHTML=filtered.map(p=>'<article class="product-card">'+visual(p)+'<div class="product-info"><span class="product-category">'+esc(categoryName(p.category))+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><div class="product-actions"><b>Consulte o preço</b><button class="details-btn" data-details="'+p.id+'" aria-label="Detalhes de '+esc(p.name)+'">Detalhes</button></div><button class="add-btn" data-add="'+p.id+'" aria-label="Adicionar '+esc(p.name)+' ao orçamento">+ Adicionar à lista</button></div></article>').join("");$("emptyState").hidden=filtered.length>0;document.querySelectorAll(".category-card").forEach(b=>b.classList.toggle("active",b.dataset.cat===category))}
function setCategory(c){category=c;$("categorySelect").value=c;renderProducts()}
catCards.addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;location.href="/catalogo?categoria="+encodeURIComponent(b.dataset.cat)});
$("search").addEventListener("input",e=>{query=e.target.value;renderProducts()});$("categorySelect").addEventListener("change",e=>setCategory(e.target.value));$("sort").addEventListener("change",e=>{sort=e.target.value;renderProducts()});$("clearFilters").addEventListener("click",()=>{query="";sort="default";$("search").value="";$("sort").value="default";setCategory("all")});
let toastTimer;function toast(s){$("toast").textContent=s;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),2300)}
function add(p){const found=cart.find(x=>x.id===p.id&&!x.measure.trim());if(found)found.quantity=Math.min(9999,found.quantity+1);else cart.push({id:p.id,name:p.name,quantity:1,measure:""});save();renderCart();toast(p.name+" adicionado à lista.")}
function showDetail(p){$("detailContent").innerHTML=visual(p)+'<span class="product-category">'+esc(categoryName(p.category))+'</span><h2>'+esc(p.name)+'</h2><p>'+esc(p.desc)+'</p><p><strong>Consulte preço, marca, disponibilidade e medidas diretamente com a loja.</strong></p><button class="button yellow" data-detail-add="'+p.id+'">Adicionar à lista</button>';$("detail").showModal()}
$("productGrid").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const p=products.find(p=>p.id===(b.dataset.add||b.dataset.details));if(!p)return;if(b.dataset.add)add(p);else showDetail(p)});
$("detailContent").addEventListener("click",e=>{const b=e.target.closest("[data-detail-add]");if(b){const p=products.find(x=>x.id===b.dataset.detailAdd);if(p){add(p);$("detail").close()}}});
$("closeDetail").addEventListener("click",()=>$("detail").close());
function openCart(){renderCart();if(!$("cart").open)$("cart").showModal()}
["heroOrder","cartOpen","emptyOrder"].forEach(id=>$(id).addEventListener("click",openCart));$("cartClose").addEventListener("click",()=>$("cart").close());
for(const id of ["cart","detail"])$(id).addEventListener("click",e=>{if(e.target===$(id))$(id).close()});
function message(){return "Olá, FR Parafusos! Gostaria de consultar disponibilidade e orçamento dos itens abaixo:\n\n"+cart.map((x,i)=>(i+1)+". "+x.name+" — quantidade: "+x.quantity+(x.measure?" — medida/especificação: "+x.measure:"")).join("\n")+(notes.trim()?"\n\nObservações: "+notes.trim():"")+"\n\nObrigado!"}
function updateFooter(){const units=cart.reduce((sum,x)=>sum+x.quantity,0);$("cartCount").textContent=units;$("cartTotal").textContent=cart.length+" "+(cart.length===1?"tipo de item":"tipos de itens")+" · "+units+" unidade"+(units===1?"":"s");$("copyOrder").disabled=cart.length===0;const wa=$("whatsappOrder");wa.classList.toggle("disabled",!cart.length);wa.setAttribute("aria-disabled",String(!cart.length));if(cart.length){wa.href="https://wa.me/5567998146621?text="+encodeURIComponent(message());wa.tabIndex=0}else{wa.removeAttribute("href");wa.tabIndex=-1}}
function renderCart(){$("cartItems").innerHTML=cart.length?cart.map((x,i)=>'<article class="cart-item"><div class="cart-item-top"><strong>'+esc(x.name)+'</strong><button class="remove" data-remove="'+i+'" aria-label="Remover '+esc(x.name)+'">Remover</button></div><div class="cart-item-controls"><label>Quantidade<input type="number" min="1" max="9999" step="1" value="'+x.quantity+'" data-qty="'+i+'"></label><label>Medida / detalhe<input type="text" maxlength="120" placeholder="Ex.: M8 ou 25 mm" value="'+esc(x.measure)+'" data-measure="'+i+'"></label></div><button class="text-button" data-duplicate="'+i+'">+ Outra medida</button></article>').join(""):'<div class="empty-cart">Sua lista está vazia. Adicione produtos no catálogo ou descreva abaixo.</div>';$("notes").value=notes;updateFooter()}
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");const d=e.target.closest("[data-duplicate]");if(b){cart.splice(+b.dataset.remove,1);save();renderCart()}else if(d&&cart[+d.dataset.duplicate]){const row=cart[+d.dataset.duplicate];cart.splice(+d.dataset.duplicate+1,0,{...row,quantity:1,measure:""});save();renderCart()}});
$("cartItems").addEventListener("input",e=>{const t=e.target;if(t.dataset.measure!==undefined&&cart[+t.dataset.measure]){cart[+t.dataset.measure].measure=t.value;save();updateFooter()}else if(t.dataset.qty!==undefined&&cart[+t.dataset.qty]){const n=+t.value;if(Number.isInteger(n)&&n>=1&&n<=9999){cart[+t.dataset.qty].quantity=n;save();updateFooter()}}});
$("cartItems").addEventListener("change",e=>{const t=e.target;if(t.dataset.qty!==undefined&&cart[+t.dataset.qty])t.value=cart[+t.dataset.qty].quantity});
$("customForm").addEventListener("submit",e=>{e.preventDefault();const name=$("customName").value.trim();if(!name)return;const found=cart.find(x=>x.id.startsWith("custom-")&&normalize(name)===normalize(x.name));if(found)found.quantity=Math.min(9999,found.quantity+1);else cart.push({id:"custom-"+Date.now()+"-"+Math.random().toString(36).slice(2),name,quantity:1,measure:""});$("customName").value="";save();renderCart();toast("Item personalizado adicionado")});
$("notes").addEventListener("input",e=>{notes=e.target.value;save();updateFooter()});
$("copyOrder").addEventListener("click",async()=>{if(!cart.length)return;try{await navigator.clipboard.writeText(message());toast("Lista copiada!")}catch{const area=document.createElement("textarea");area.value=message();$("cart").append(area);area.select();try{if(document.execCommand("copy"))toast("Lista copiada!");else toast("Selecione e copie a lista manualmente.")}catch{toast("Não foi possível copiar.")}area.remove()}});
renderProducts();renderCart();
