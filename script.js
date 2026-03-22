function blowCandle() { 
  const candleImage = document.getElementById('candleImage');
  const scaryImage  = document.getElementById('scaryImage');
  const scarySound  = document.getElementById('scarySound');
document.body.classList.add("flash");
setTimeout(() => {
  document.body.classList.remove("flash");
}, 100);
 
  candleImage.src = 'hq720.jpg';

  scarySound.volume = 1.0; 
  scarySound.currentTime = 0;

  scarySound.play().catch(() => {
    console.log("Autoplay blocked");
  });


  scaryImage.style.display = 'block';
  scaryImage.classList.add('showScary');


  if (document.fullscreenEnabled) {
    document.documentElement.requestFullscreen().catch(() => {});
  }
}