(function(){
  // Progress bar
  var prog=document.querySelector('.prog');
  addEventListener('scroll',function(){
    var h=document.documentElement;
    prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
  },{passive:true});

  // Form handling
  document.querySelectorAll('form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=f.querySelector('.ok');
      if(ok) ok.style.display='block';
    });
  });
})();