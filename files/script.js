var M=[
{id:"sand",t:"السندوتشات",e:"🥪",nt:"بلدي / فينو",its:[
["كبدة إسكندراني",[["بلدي",25],["فينو",25]]],["كبدة مشوي",[["بلدي",25],["فينو",25]]],
["سدق إسكندراني",[["بلدي",25],["فينو",25]]],["سدق مشوي",[["بلدي",28],["فينو",28]]],
["كلاوي",[["بلدي",30],["فينو",30]]],
["سدق مكسيكانو","فينو",30,"بخلطة الفلاح الخاصة + فلفل ألوان + جبنة موتزاريلا"],
["جبنة تركي","فينو",30,"شرائح الجبنة الرومي المقلية بخلطة الفلاح + فلفل ألوان + كاتشب + مايونيز"]]},
{id:"rad",t:"كبدة ردة",e:"🔥",nt:"يقدم معهم: عيش + مخلل + طحينة + فلفل + ليمون",its:[
["سندوتش كبدة ردة",[["",30]]],["ربع كبدة ردة",[["",110]]],["نص كبدة ردة",[["",220]]],["كيلو كبدة ردة",[["",440]]]]},
{id:"tal",t:"الطلبات",e:"🍽️",nt:"إسكندراني أو مشوي • مع عيش + مخلل + طحينة + فلفل + ليمون",its:[
["طلب كبدة",[["صغير",70],["وسط",90],["كبير",115]]],["طلب سدق",[["صغير",75],["وسط",95],["كبير",120]]],
["طلب كلاوي",[["صغير",75],["وسط",95],["كبير",120]]],["طلب مشكل",[["صغير",75],["وسط",95],["كبير",120]]]]},
{id:"rice",t:"رز الفلاح",e:"🍚",nt:"",its:[
["رز سادة",[["",35]]],["رز كبدة إسكندراني",[["",65]]],["رز كبدة مشوي",[["",70]]],
["رز سدق إسكندراني",[["",70]]],["رز سدق مشوي",[["",75]]],["رز مشكل",[["",75]]]]},
{id:"mac",t:"المكرونات",e:"🍝",nt:"",its:[
["مكرونة سادة",[["",30]]],["مكرونة كبدة",[["",55]]],["مكرونة سدق",[["",60]]],["مكرونة كلاوي",[["",60]]],["مكرونة مشكل",[["",60]]]]},
{id:"ext",t:"الإضافات",e:"➕",nt:"",its:[
["علبة طحينة",[["",10]]],["طحينة شيطة",[["",12]]],["بطاطس بوم فريت",[["",25]]],["عيش",[["",5]]],["صلصة",[["",5]]],
["طماطم سبايسي",[["",12]]],["سلطة خضراء",[["",12]]],["علبة مخلل (ك)",[["",7]]],["فلفل وليمون",[["",7]]]]}
];
var cart={},$=function(i){return document.getElementById(i)};
function toast(m){var t=$("ts");t.textContent=m;t.className="toast s";setTimeout(function(){t.className="toast"},1200)}
function build(){
  var tb="",ct="";
  M.forEach(function(c){
    tb+='<button class="tab" data-t="'+c.id+'">'+c.e+' '+c.t+'</button>';
    ct+='<div class="cat" id="c-'+c.id+'"><h3>'+c.e+' '+c.t+'</h3>'+(c.nt?'<div class="note">'+c.nt+'</div>':'')+'<div class="grid">';
    c.its.forEach(function(it){
      var o=it[1],d="";
      if(typeof o==="string"){d=it[3];o=[[o,it[2]]]}
      ct+='<div class="item"><h4>'+it[0]+'</h4>'+(d?'<small>'+d+'</small>':'')+'<div class="opts">';
      o.forEach(function(x){ct+='<div class="opt">'+(x[0]?'<span>'+x[0]+'</span>':'')+'<b>'+x[1]+' ج</b><button class="add" data-n="'+it[0]+'" data-l="'+x[0]+'" data-p="'+x[1]+'" aria-label="إضافة">+</button></div>'});
      ct+='</div></div>';
    });
    ct+='</div></div>';
  });
  $("tabs").innerHTML=tb;$("cats").innerHTML=ct;
}
function render(){
  var h="",n=0,s=0;
  Object.keys(cart).forEach(function(k){var i=cart[k];n+=i.q;s+=i.q*i.p;
    h+='<div class="row"><div><b>'+i.n+'</b> <small>'+i.l+'</small><br><small>'+i.p+' ج</small></div><div class="qty"><button data-k="'+k+'" data-d="1">+</button><b>'+i.q+'</b><button data-k="'+k+'" data-d="-1">−</button></div></div>'});
  $("ci").innerHTML=h||'<p class="sub" style="margin-top:14px">السلة فاضية.. ضيف أصنافك من المنيو 😋</p>';
  $("cn").textContent=n;$("tt").textContent=s+" ج";return s;
}
document.addEventListener("click",function(e){
  var t=e.target;
  if(t.classList.contains("add")){var k=t.dataset.n+"|"+t.dataset.l;
    cart[k]=cart[k]||{n:t.dataset.n,l:t.dataset.l,p:+t.dataset.p,q:0};cart[k].q++;render();toast("تمت الإضافة ✓")}
  if(t.dataset.d){var c=cart[t.dataset.k];c.q+=+t.dataset.d;if(c.q<=0)delete cart[t.dataset.k];render()}
  if(t.classList.contains("tab")){document.querySelectorAll(".tab").forEach(function(b){b.classList.remove("on")});t.classList.add("on");$("c-"+t.dataset.t).scrollIntoView({behavior:"smooth",block:"start"})}
  if(t===$("dr"))$("dr").classList.remove("open");
});
$("cb").onclick=function(){$("dr").classList.add("open")};
$("cx").onclick=function(){$("dr").classList.remove("open")};
$("send").onclick=function(){
  var s=render();if(!s){toast("السلة فاضية");return}
  if(!$("nm").value||!$("ph").value||!$("ad").value){toast("كمّل الاسم والموبايل والعنوان");return}
  var m="طلب جديد من موقع جوهرة الفلاح 💎\n\n";
  Object.keys(cart).forEach(function(k){var i=cart[k];m+="• "+i.n+(i.l?" ("+i.l+")":"")+" × "+i.q+" = "+i.q*i.p+" ج\n"});
  m+="\nالإجمالي: "+s+" ج (غير شامل التوصيل)\nالاسم: "+$("nm").value+"\nالموبايل: "+$("ph").value+"\nالعنوان: "+$("ad").value+"\nالدفع: "+$("py").value+(($("no").value)?"\nملاحظات: "+$("no").value:"");
  window.open("https://wa.me/201070119000?text="+encodeURIComponent(m),"_blank");
};
build();render();
