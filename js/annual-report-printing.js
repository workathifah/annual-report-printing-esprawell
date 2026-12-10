(function(){var d=document,a=d.getElementById("agm");if(!a)return;
function f(x){return x.toLocaleDateString("en-MY",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}
function add(x,n){var y=new Date(x.getTime());y.setDate(y.getDate()+n);return y}
a.addEventListener("change",function(){if(!a.value)return;var g=new Date(a.value+"T00:00:00");
d.getElementById("pl-rec").textContent=f(add(g,-14));d.getElementById("pl-lat").textContent=f(add(g,-8));d.getElementById("pl-agm").textContent=f(g);
var n=d.getElementById("pl-note"),t=new Date();t.setHours(0,0,0,0);
n.textContent=add(g,-8)<t?"That is tight. WhatsApp us now and ask about express options (same-day production when you order before 12pm).":"Allow extra time for artwork changes before you send final files.";
d.getElementById("plout").classList.add("on")})})();
