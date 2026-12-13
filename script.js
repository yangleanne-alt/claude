(function(){
  var d=new Date(), pad=function(n){return String(n).padStart(2,'0')};
  var fmt=function(x){return x.getFullYear()+'-'+pad(x.getMonth()+1)+'-'+pad(x.getDate())};
  var inEl=document.getElementById('in'), outEl=document.getElementById('out');
  inEl.min=fmt(d);
  inEl.addEventListener('change',function(){
    var n=new Date(inEl.value); n.setDate(n.getDate()+1); outEl.min=fmt(n);
    if(outEl.value && outEl.value<=inEl.value) outEl.value='';
  });
  document.getElementById('f').addEventListener('submit',function(e){
    e.preventDefault();
    var a=new Date(inEl.value), b=new Date(outEl.value), r=document.getElementById('result');
    var sel=document.getElementById('room'), nights=Math.round((b-a)/864e5);
    r.classList.add('show');
    if(!(nights>0)){ r.textContent='退房日期要晚於入住日期，請再選一次。'; return; }
    var total=nights*Number(sel.value);
    r.textContent='已收到你的預訂：'+sel.options[sel.selectedIndex].text+'，共 '+nights+' 晚，預估 NT$ '+total.toLocaleString('zh-TW')+'。我們確認後會與您聯絡，期待見到你。';
  });
  var house=document.getElementById('house');
  function toggle(){
    document.querySelectorAll('#wins .win').forEach(function(w){ w.classList.remove('glow'); w.style.opacity=''; w.classList.toggle('off'); });
    house.classList.toggle('pet-active');
  }
  house.addEventListener('click',toggle);
  house.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();} });
})();
