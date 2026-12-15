/* Contador de Divende: visitas y errores, sin cookies ni datos personales.
   Uso: <script defer src="https://ticksy.divende.com/s.js" data-sitio="slug"></script> */
(function(){
  try{
    var me=document.currentScript||document.querySelector('script[data-sitio]');
    var sitio=me&&me.getAttribute('data-sitio');if(!sitio)return;
    if(navigator.doNotTrack==='1'||/^(localhost|127\.|192\.168\.)/.test(location.hostname))return;
    var U='https://chxjofburbhutchqegsv.supabase.co/rest/v1/rpc/api_track',K='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNoeGpvZmJ1cmJodXRjaHFlZ3N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxODg4MzMsImV4cCI6MjA5MDc2NDgzM30.rZBzs3huCnTDD9ZkAWb3QFunmJImPlBlMXGjoAO8ayc';
    var w=Math.min(screen.width||0,screen.height||0),ua=navigator.userAgent||'';
    var disp=/iPad|Tablet/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'tablet':(/Mobi|Android|iPhone/i.test(ua)||w&&w<600?'telefono':'computadora');
    function send(b){try{fetch(U,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:K,Authorization:'Bearer '+K},body:JSON.stringify(b)}).catch(function(){});}catch(e){}}
    var ultimo='';
    function visita(){var p=location.pathname+(location.hash&&location.hash.length<40?location.hash.replace(/[?].*/,''):'');if(p===ultimo)return;ultimo=p;
      send({p_sitio:sitio,p_tipo:'visita',p_path:p,p_ref:document.referrer&&document.referrer.indexOf(location.host)<0?document.referrer:null,p_disp:disp});}
    visita();
    var nE=0;function error(m){if(++nE>5||!m)return;send({p_sitio:sitio,p_tipo:'error',p_path:location.pathname,p_msg:String(m).slice(0,300)});}
    window.addEventListener('error',function(e){error(e.message||(e.target&&e.target.src?'No cargó '+e.target.src:''));},true);
    window.addEventListener('unhandledrejection',function(e){var r=e.reason;error(r&&(r.message||String(r)));});
  }catch(e){}
})();
