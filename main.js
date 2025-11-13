console.log("\n\n\n*=* wassup babygurl! *=*\n\n\n");


async function main(){

  let startButton = document.querySelector("#start-button");

  startButton.addEventListener('click', async() => {
    document.querySelector("#page1").style.display = 'none';
    document.querySelector("#page2").classList.remove('hidden');
    document.querySelector("#page2").classList.add('flex');

    // funny walk animation
    setTimeout(() => {
        let me_fr = document.querySelector("#me_fr");
        me_fr.classList.remove('hidden');
        me_fr.classList.add("funny-walk");
        
    }, 2000); // 3000 ms = 3 seconds


    // after I walk in to place.
    var me_fr = document.querySelector("#me_fr");
    var smoke_screen = document.querySelector("#smoke_screen");
    var knee = document.querySelector("#knee");
    me_fr.addEventListener('animationend', (ev) => {
      
      if(ev.animationName == "wobbleWalk"){

        setTimeout(() => {
          me_fr.classList.add('hidden');
          knee.classList.remove('hidden');
          smoke_screen.classList.add("smoke-screen");
        }, 2000);
      
      }
      
    });

    // after smoke screen ends
     smoke_screen.addEventListener('animationend', (ev) => {

      if(ev.animationName == "smokeScreen"){
        knee.classList.add("sudden-erection");
      }
      
     });

     // after I erect lol
     knee.addEventListener('animationend', (ev) => {

      if(ev.animationName == "popBounce"){
        document.querySelector("#ask").classList.add("fade-in");
      }
      
     });



     // yes button
     var yesButton = document.querySelector("#yes");
     yesButton.addEventListener('click', () => {
      document.querySelector("#fireworks").classList.remove("hidden");
      document.querySelector("#letmeknow").classList.remove("hidden");

      knee.classList.add("twerk");
      
      yesButton.classList.add("hidden");
     });
      
  
    
    try {
      const music = new Audio('media/bf.mp3');
      music.loop = true; // play continuously
      
      await music.play();

      console.log('MUSIC\'S ON!');
    } catch (err) {
      console.error('MUSIC RAN OUT LOL', err);
    }
    
  });

}


document.addEventListener("DOMContentLoaded", async() => {
    await main();
});
