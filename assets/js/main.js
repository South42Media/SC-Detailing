(function(){
// Before/after slider
var ba=document.querySelector('.ba');
if(ba){var r=ba.querySelector('input');var set=function(){ba.style.setProperty('--p',r.value+'%')};r.addEventListener('input',set);set();
 // one-off nudge on load to show it's draggable
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var v=50,t=0;var s=setInterval(function(){t++;v=50+Math.sin(t/6)*14;r.value=v;set();if(t>38){clearInterval(s);r.value=50;set()}},30);r.addEventListener('pointerdown',function(){clearInterval(s)},{once:true})}}
// Enquiry form
var f=document.getElementById('enquiry');
if(f){
 var q=new URLSearchParams(location.search).get('service');
 if(q){var o=f.querySelector('input[name="service"][value="'+q+'"]');if(o)o.checked=true}
 var st=document.getElementById('status');
 f.addEventListener('submit',function(e){
  e.preventDefault();
  if(!f.reportValidity())return;
  var d=new FormData(f);
  var ep=f.getAttribute('data-endpoint');
  if(ep){
   fetch(ep,{method:'POST',body:d,headers:{Accept:'application/json'}}).then(function(res){
    if(!res.ok)throw 0;st.textContent='Thanks, enquiry sent. We will get back to you shortly.';st.className='status on';f.reset()
   }).catch(function(){st.textContent='That did not send. Please call 0475 511 333 instead.';st.className='status on'});
   return;
  }
  // No form backend connected: open a pre-filled text message instead
  var body='Hi SC Detailing, enquiry from the website.\nName: '+d.get('name')+'\nService: '+d.getAll('service').join(', ')+'\nVehicle: '+(d.get('vehicle')||'-')+'\nSuburb: '+(d.get('suburb')||'-')+'\nPreferred day: '+(d.get('when')||'-')+'\nNotes: '+(d.get('notes')||'-')+'\nMy number: '+d.get('phone');
  st.textContent='Opening a text message to 0475 511 333 with your details filled in. Press send in your messages app to finish.';st.className='status on';
  location.href='sms:0475511333?&body='+encodeURIComponent(body);
 });
}
})();
