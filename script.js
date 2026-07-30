function updateClock(){
  var el = document.getElementById('clock');
  if(!el) return;
  var now = new Date();
  var h = String(now.getHours()).padStart(2,'0');
  var m = String(now.getMinutes()).padStart(2,'0');
  var s = String(now.getSeconds()).padStart(2,'0');
  el.textContent = h+':'+m+':'+s+'  GMT';
}
setInterval(updateClock, 1000);
updateClock();

// simple reveal-on-scroll
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion && 'IntersectionObserver' in window){
  var els = document.querySelectorAll('.svc-card, .ticket, .contact-panel');
  els.forEach(function(el){
    el.style.opacity = 0;
    el.style.transform = 'translateY(12px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
  });
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, {threshold:0.1});
  els.forEach(function(el){ obs.observe(el); });
}