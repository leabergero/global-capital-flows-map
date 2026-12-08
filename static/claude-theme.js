/* Theme Claude on/off (ver claude-theme.css). Va sync en el <head>: pone
   data-piel antes de pintar y antes de que el script de la página lea los
   colores (objeto C). Cambiar de piel recarga, porque el SVG ya se pintó
   con los colores anteriores. */
(function(){
  var p='claude';
  try{p=localStorage.getItem('flg_piel')||'claude'}catch(e){}
  if(p==='claude')document.documentElement.dataset.piel='claude';
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('pielBtn'); if(!b)return;
    b.setAttribute('aria-pressed',p==='claude');
    b.title=p==='claude'?'Theme Claude: prendido':'Theme Claude: apagado (original)';
    b.onclick=function(){
      try{localStorage.setItem('flg_piel',p==='claude'?'original':'claude')}catch(e){}
      location.reload();
    };
  });
})();
