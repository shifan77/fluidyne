/* FLUIDYNE website behaviour: navigation, product catalogue, product detail view, enquiry form */
(function(){
var DATA=window.FLUIDYNE_DATA;
var P=DATA.products,CATS=DATA.cats,pl=document.getElementById("plist"),fl=document.getElementById("filters"),pc=document.getElementById("pc"),cur="";
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function card(p){var t=p.tags.map(function(x){return"<span>"+esc(x)+"</span>"}).join("");
return'<article class="card pcard"><a class="pimg" href="#product/'+p.slug+'" tabindex="-1" aria-hidden="true"><img'+(p.cover?' class="cv"':'')+' src="'+p.img+'" alt="" loading="lazy"></a><div class="pbody"><div class="pmeta">'+esc(p.sub||p.cat)+'</div><h3>'+esc(p.name)+'</h3>'+(p.model||p.mfr?'<div class="pmeta" style="color:#c4d1e3">'+esc([p.model&&"Model "+p.model,p.mfr].filter(Boolean).join(" | "))+'</div>':'')+'<p>'+esc(p.desc)+'</p>'+(t?'<div class="tags">'+t+'</div>':'')+'<div class="row"><a class="btn sm" href="#product/'+p.slug+'">View Details</a><a class="btn sm line" href="#contact" data-q="'+p.slug+'">Request Quotation</a></div></div></article>'}
function render(f){var o="";CATS.forEach(function(c){if(f&&f!==c)return;var it=P.filter(function(p){return p.cat===c});o+='<h3 class="cat">'+esc(c)+'<small>'+it.length+' PRODUCT'+(it.length>1?'S':'')+'</small></h3><div class="grid g3">'+it.map(card).join("")+'</div>'});pl.innerHTML=o}
function chip(t,v){var b=document.createElement("button");b.className="chip";b.textContent=t;b.setAttribute("aria-pressed",v===""?"true":"false");b.onclick=function(){[].forEach.call(fl.children,function(x){x.setAttribute("aria-pressed","false")});b.setAttribute("aria-pressed","true");render(v)};fl.appendChild(b)}
chip("All","");CATS.forEach(function(c){chip(c,c);var o=document.createElement("option");o.textContent=c;pc.appendChild(o)});
["Actuators (on request)","Expansion Joints (on request)","Other"].forEach(function(c){var o=document.createElement("option");o.textContent=c;pc.appendChild(o)});
render("");
var PDFURL="catalogue/FLUIDYNE_Company_Profile.pdf",baseTitle=document.title;
document.addEventListener("click",function(e){var a=e.target.closest("[data-q],[data-qc]");if(!a)return;
if(a.hasAttribute("data-qc")){pc.value=a.getAttribute("data-qc");document.getElementById("sb").value="Quotation request: "+pc.value.replace(" (on request)","");return}
var p=P.filter(function(x){return x.slug===a.getAttribute("data-q")})[0];if(!p)return;pc.value=p.cat;
document.getElementById("sb").value="Quotation request: "+p.name+(p.model?" ("+p.model+")":"");
document.getElementById("ms").value="I would like a quotation for: "+p.name+(p.model?", model "+p.model:"")+(p.mfr?" ("+p.mfr+")":"")+".\nSize / pressure rating / quantity: "});
function secs(show){[].forEach.call(document.querySelectorAll("main > section"),function(s){var d=s.id==="detail";s.classList.toggle("hide",show?!d:d)})}
function detail(p){var rel=P.filter(function(x){return x.cat===p.cat&&x.slug!==p.slug}).slice(0,3);
var rows=[["Category",p.cat]];if(p.sub)rows.push(["Type",p.sub]);if(p.model)rows.push(["Model",p.model]);if(p.mfr)rows.push(["Manufacturer",p.mfr]);p.tags.forEach(function(t,i){rows.push([i?"":"Key details",t])});
document.getElementById("dbody").innerHTML='<a class="back" href="#products">&larr; Back to Products</a><div class="pd"><div class="pdimg"><img'+(p.cover?' class="cv"':'')+' src="'+p.img+'" alt="'+esc(p.name)+'"></div><div><div class="eyebrow">'+esc(p.sub||p.cat)+'</div><h2>'+esc(p.name)+'</h2><p class="lead">'+esc(p.desc)+'</p><table class="dl2">'+rows.map(function(r){return"<tr><td>"+esc(r[0])+"</td><td>"+esc(r[1])+"</td></tr>"}).join("")+'</table>'+(p.about?'<h3 style="margin:22px 0 6px;font-size:16px">About this product type</h3><p class="lead" style="margin:0">'+esc(p.about)+'</p>':'')+'<div class="row" style="margin-top:24px"><a class="btn" href="#contact" data-q="'+p.slug+'">Request Quotation</a><a class="btn ghost" href="'+PDFURL+'" target="_blank" rel="noopener">View Catalogue (PDF)</a></div><p class="note">Supplied by FLUIDYNE'+(p.mfr?"; manufacturer: "+esc(p.mfr):"")+'. Technical data should be confirmed with FLUIDYNE before ordering, and availability of sizes, ratings and materials is subject to confirmation.</p></div></div>'+(rel.length?'<h3 class="cat">Related products</h3><div class="grid g3">'+rel.map(card).join("")+'</div>':'');
document.title=p.name+(p.model?" "+p.model:"")+" | FLUIDYNE";}
function route(){var h=decodeURIComponent(location.hash||"");
if(h.indexOf("#product/")===0){var p=P.filter(function(x){return"#product/"+x.slug===h})[0];if(p){detail(p);secs(true);window.scrollTo(0,0);return}}
var was=document.getElementById("detail").classList.contains("hide");secs(false);document.title=baseTitle;
if(!was||h.length>1){var t=document.getElementById(h.slice(1));setTimeout(function(){if(t)t.scrollIntoView();else if(!was)window.scrollTo(0,0)},30)}}
window.addEventListener("hashchange",route);route();
var m=document.getElementById("menu"),L=document.getElementById("links");
m.onclick=function(){var o=L.classList.toggle("open");m.setAttribute("aria-expanded",o)};
L.onclick=function(e){if(e.target.tagName==="A")L.classList.remove("open")};
document.getElementById("cf").onsubmit=function(e){e.preventDefault();
var v=function(i){return document.getElementById(i).value.trim()},bad=false;
[["n","Please enter your name."],["em","Please enter a valid email."],["sb","Please enter a subject."],["ms","Please enter a message."]].forEach(function(r){
var el=document.querySelector('[data-e="'+r[0]+'"]'),x=v(r[0]),inv=!x||(r[0]==="em"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x));el.textContent=inv?r[1]:"";if(inv)bad=true});
if(bad)return;
var body="Name: "+v("n")+"\nCompany: "+v("co")+"\nEmail: "+v("em")+"\nPhone: "+v("ph")+"\nCategory: "+pc.value+"\n\n"+v("ms");
location.href="mailto:sales@fluidyne.co?subject="+encodeURIComponent(v("sb"))+"&body="+encodeURIComponent(body);
document.getElementById("ok").style.display="block"};
})();
