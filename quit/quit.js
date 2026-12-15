(function(){
  function wa(){var q=new URLSearchParams(location.search);var src=(q.get("src")||"").replace(/[^A-Za-z0-9_-]/g,"").slice(0,20);var t="הפסקת עישון";if(src){t+=" "+src;}var u="https://wa.me/972554606831?text="+encodeURIComponent(t);var l=document.querySelectorAll('a[href^="https://wa.me/"]');for(var i=0;i<l.length;i++){l[i].href=u;}}
  wa();
  document.getElementById("copyBtn").addEventListener("click",function(){
    var msg=document.getElementById("copied");
    try{ navigator.clipboard.writeText("0502221023").then(function(){msg.textContent="המספר 0502221023 הועתק";},function(){msg.textContent="סמנו והעתיקו ידנית: 0502221023";}); }
    catch(e){ msg.textContent="סמנו והעתיקו ידנית: 0502221023"; }
  });
})();
