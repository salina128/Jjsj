// LANDING PAGE: chocolate hearts
function createChocolateHeart(){
  const el = document.createElement("div");
  el.textContent = "🍫";
  el.style.position = "absolute";
  el.style.left = Math.random()*100 + "vw";
  el.style.top = "-20px";
  el.style.fontSize = (Math.random()*24+14) + "px";
  el.style.opacity = 0.8;
  const container = document.querySelector(".chocolate-hearts");
  if(container){
    container.appendChild(el);
    setTimeout(()=> el.remove(), 5000);
  }
}
setInterval(createChocolateHeart, 300);

// WISHES PAGE: animate blocks on load
const wishBlocks = document.querySelectorAll(".wish-box");
wishBlocks.forEach((block, i)=>{
  block.style.animationDelay = (i*0.5) + "s";
  block.style.opacity = 1;
  block.style.transform = "translateY(0)";
});

// FINAL GIFT: chocolate flow + letter-by-letter wishes
const openBtn = document.getElementById("openGift");
if(openBtn){
  const loveText = document.getElementById("loveText");
  const song = document.getElementById("song");
  const giftGif = document.querySelector(".gift-gif");
  const messages = [
    "Salina, I love you so much 😘💖",
    "You are my sweetest chocolate 🍫",
    "I want to marry you ❤️",
    "Happy Chocolate Day Babe! 💝"
  ];

  openBtn.addEventListener("click", () => {
    giftGif.style.display = "block";
    song.play();
    let idx = 0;

    function showNextMessage(){
      if(idx<messages.length){
        let text = "";
        let i=0;
        const interval = setInterval(()=>{
          if(i<messages[idx].length){
            text += messages[idx][i];
            loveText.textContent = text;
            i++;
          } else {
            clearInterval(interval);
            idx++;
            setTimeout(showNextMessage, 500); // wait before next message
          }
        }, 100);
      }
    }
    showNextMessage();
  });

  // Chocolate + hearts flow
  function floatingItem(icon){
    const el = document.createElement("div");
    el.textContent = icon;
    el.style.position="absolute";
    el.style.left = Math.random()*100 + "vw";
    el.style.top = "-20px";
    el.style.fontSize = (Math.random()*30+20)+"px";
    el.style.opacity=0.8;
    document.querySelector(".section3").appendChild(el);
    let top = -20;
    const fall = setInterval(()=>{
      if(top<window.innerHeight+20){
        top+=3;
        el.style.top = top+"px";
      } else {
        clearInterval(fall);
        el.remove();
      }
    },20);
  }

  setInterval(()=>floatingItem("🍫"),400);
  setInterval(()=>floatingItem("❤️"),700);
  setInterval(()=>floatingItem("💖"),900);
}