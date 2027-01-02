// 1.  set clickCount 0, 
// 2. set fatigueTimer
// 3. set reset fatigue timer function
// 4. create click-Rocky function
// 5. in click-rocky fucntion, reset fatigue timer,
//  increment clickcount, roll dice for random event: if math.random()<0.2,call ShowRockyDialouge function,
// >0,2 but < 0.5 call ShowRockyOnClickReaction
//  call function click restartclickintervaltime
// 6. if fatiguetimer exceeds 180 seconds, change current rocky image to sitting-rockygif
// 7. if fatiguetimer exceeds 600 seconds, disable clickrocky function, call rocky-sleep function
// 8. set  varible spamclicks to 0
// 9. check, whilst running clickintervaltime,
//  if detect click-rocky function called, increment spamclick by one.
//  else, call reset spamclicks function
// 10. check, if spamclick > 10, roll dice for Math.random() < 0.3, call rocky-angry function,
//  then call reset spamclicks function,
//  call reset fatigue timer
// 11. create showRockyDialougefunction, pick random dialouge from array of strings, 
// display string in rocky dialouge div, set timeout to clear div after 10 seconds
// 12. create show RockyOnclickReaction function, roll dice for random event: if Math.random() > 0.6 play random noise,
//   roll dice again for random event: randomise change rocky image to chosen emote
// 13. ** create rocky-angry function, set rocky image to
// 14. create rocky-sleep function, disbale rocky-click function, call showinbetweenanimation function, call showRockydialouge function,
//  but display the phrase he says to say he's tired,
//  set rocky image to src rocky-sleeping gif 
// 16. create setupRocky function, resetfatigue timer to 0, reset clickintervaltimer, set all varibles regarding rocky img to false
//  except for idle,
//  reset fatigue timer function (+ more stuff i cant rememebr rn)
// 17. create InitialWakeup function, set rocky image to wakeup and produce/excute series of image changes,
//  call func show rocky dialouge,changing rockytextbox div, change isinitialwake-uprun? to false
// 18. create showinbetweenanimation function, check for all values of rocky img being true,
//  once true determine which inbetween animation is nessecary and play it
// 19. set varibles for Currentrockyimg, true/false

 

let clickCount = 0;
let fatiguetimer
let rockycurrentstate = "sitidle";
let lastrockyclicktime = 0;
let spamclicks = 0;
let typewriterTimer = null
let isreactionrunning= false

const Welcicon = document.getElementById("welcomeIcon")
const FFicon = document.getElementById("FunfactIcon")
const Gramaicon = document.getElementById("gramaphoneIcon")
const Notesicon = document.getElementById("NotesIcon")
const Snakeicon = document.getElementById("SnakeIcon")
const Meicon = document.getElementById("MeIcon")
const Inmemeoryicon = document.getElementById("In_MemoryIcon")
const Shipicon = document.getElementById("Assess_ShipIcon")




const Rockyreactions = [
    {text:"♪ Amaze! Amaze! Amaze! ♪", sound:"OS_sounds/Rockyspeakquotes/rocky-amaze-amaze-amaze.mp3",gif:"Rockyimages/RockyIdleanimation.webp"},
    {text:"Hello Grace friend ♪", sound:"OS_sounds/Rockyspeakquotes/hello-grace-friend.mp3",gif:"Rockyimages/rockyhigraceanimation.apng"},
    {text:"Hi Grace!", sound:"OS_sounds/Rockyspeakquotes/hi-grace.mp3", gif:"Rockyimages/rockyhigraceanimation.apng"},
    {text:"Thumbs up baby!", sound:"OS_sounds/Rockyspeakquotes/rocky-thumbs-up-baby.mp3",gif:"Rockyimages/rockythumbsupanimation.apng"},
    {text:"♫♪♪...♪♫♫♪..♪♪ ", sound:"OS_sounds/Rockyspeakquotes/rocky-phm-song.mp3",gif:"Rockyimages/Rocky-thrill1animation.apng"},
    {text:"🎵🎶🎵~!", sound:"OS_sounds/Rockyspeakquotes/rocky-phm-singing.mp3",gif:"Rockyimages/rocky-headtiltanimation.apng"},
    {text:"Does Thinking Machine satisfy human friend curiousity, question?",sound:"OS_sounds/Rockyspeakquotes/rocky-phm-singing.mp3",gif:"Rockyimages/RockyIdleanimation.webp"},
    {text:"Is bored? Not to worry! Rocky here for all needs :)", sound:"OS_sounds/Rockyfoley/warble2.mp3", gif:"Rockyimages/rocky-headtiltanimation.apng"},
    {text:"*giggles cheerfully*",sound:"OS_sounds/Rockyfoley/quizitivewarble3.mp3", gif:"Rockyimages/RockyIdleanimation.webp"},
    {text:"what Grace doing? Let Rocky see?", sound:"OS_sounds/Rockyfoley/thrill3.mp3", gif:"Rockyimages/rocky-headtiltanimation.apng"},
    {text:"words of encouragement, words of great encouragement", sound: "OS_sounds/Rockyspeakquotes/rocky-words-of-encouragement.mp3" , gif:"Rockyimages/RockyIdleanimation.webp"},
    {text:"yes?",sound:"OS_sounds/Rockyspeakquotes/rocky-say-yes.mp3",gif:"Rockyimages/rocky-headtiltanimation.apng"},
    {text:"fist my bump", sound:"OS_sounds/Rockyspeakquotes/fist-my-bump-made-with-Voicemod.mp3", gif:"Rockyimages/rocky-fistmybumpanimation.apng"},
    {text:"yes, can hear. who are you talking to?", sound:"OS_sounds/Rockyspeakquotes/rocky-yes-can-hear.mp3", gif:"Rockyimages/RockyIdleanimation.webp"}

]


const Rockyimages = [
    'Rockyimages/RockyIdleanimation.webp',
    'Rockyimages/rockysleepinganim.webp',
    'Rockyimages/rockystrechanimation.apng',
    'Rockyimages/rockystrechfidget.apng',
    'Rockyimages/rockythumbsupanimation.apng',
    'Rockyimages/rockyfoottapanimation.apng',
    'Rockyimages/Rockyfallingasleepanim.apng',
    'Rockyimages/rockysurpriseangryanimation.apng',
    'Rockyimages/rockyangrystableanimationlooped.apng',
    'Rockyimages/rockycalminganimation.apng',
    'Rockyimages/Rocky-thrill1animation.apng',
    'Rockyimages/rocky-fistmybumpanimation.apng',
    'Rockyimages/rockyhigraceanimation.apng',
    'Rockyimages/rocky-headtiltanimation.apng',
    'Rockyimages/rocky-shiftweight1animation.apng',
    'Rockyimages/rocky-shiftweight2animation.apng',
]

const Rockyfoley = [
    "OS_sounds/Rockyfoley/cutechirp.mp3",
    "OS_sounds/Rockyfoley/deepchirp.mp3",
    "OS_sounds/Rockyfoley/gaspchirp.mp3",
    "OS_sounds/Rockyfoley/minecraft-fox-squeak-1.mp3",
    "OS_sounds/Rockyfoley/quizitive warble2.mp3",
    "OS_sounds/Rockyfoley/quizitivewarble.mp3",
    "OS_sounds/Rockyfoley/quizitivewarble3.mp3",
    "OS_sounds/Rockyfoley/quizitivewarble4.mp3",
    "OS_sounds/Rockyfoley/quizitivewarble5.mp3",
    "OS_sounds/Rockyfoley/thrill3.mp3",
    "OS_sounds/Rockyfoley/thumping.mp3",
    "OS_sounds/Rockyfoley/warble.mp3",
    "OS_sounds/Rockyfoley/warble4.mp3",
    "OS_sounds/Rockyfoley/warble5.mp3",
    "OS_sounds/Rockyfoley/warble6.mp3",
    "OS_sounds/Rockyfoley/sqek.mp3",
    

]

const Rockyfidgets = [
    { name:"streching", gif:"Rockyimages/rockystrechfidget.apng", duration:2500},
    { name:"foot-tap", gif:"Rockyimages/rockyfoottapanimation.apng", duration:2500},
    { name:"shiftweight1", gif:"Rockyimages/rocky-shiftweight1animation.apng", duration:2500},
    { name:"shiftweight2", gif:"Rockyimages/rocky-shiftweight2animation.apng", duration:2500},
    {name:"headtilt", gif:"Rockyimages/rocky-headtiltanimation.apng", duration: 2500 },
    {name:"idle", gif:"Rockyimages/RockyIdleanimation.webp", duration: 2500 },
]


setInterval(assessbackgroundfidget,15000)



function PlayRockyfoley(vol = 0.45){

    if (Rockyfoley.lenght == 0 ) return;
    const index = Math.floor(Math.random()* Rockyfoley.length);
    const chosen = Rockyfoley[index]
    const sound = new Audio(chosen)

    sound.volume = vol;
    sound.play();
}


 function assessbackgroundfidget(){

    if(rockycurrentstate !== "sitidle") return;
    

    let roll = Math.floor(Math.random() *100)

    if(roll < 35){
    const index = Math.floor(Math.random()* Rockyfidgets.length);
    const chosen = Rockyfidgets[index];
    rockycurrentstate = "fidgeting";

    PlayRockyfoley()
    setRockyimage(chosen.gif)
   }

   setTimeout(function (){
     if (rockycurrentstate == "fidgeting"){
        audio.pause();
        changerockystate("sitidle")
     }
   },2500);

 }

 Rockyimages.forEach(function(file) {
  const preload = new Image();
  preload.src = file;
});


function resetfatiguetimer(){
    clearTimeout(fatiguetimer);
    fatiguetimer = setTimeout(rockySleep,600000);
}


function rockysquish(){

    const tap = new Audio('OS_sounds/Rockyfoley/sqek.mp3');
    tap.volume = 0.6;
    tap.play()

   const rocky = document.getElementById("rocky-pet");

   rocky.classList.add("squish");

    setTimeout(function(){
        rocky.classList.remove('squish');
    }, 350);

}


function clickRocky(){
  if (rockycurrentstate === "greeting") return;
  if (rockycurrentstate === "angry") return;
  if (rockycurrentstate === "reacting") return;
  if (rockycurrentstate === "wakingup") return;
  if (rockycurrentstate === "fallingasleep") return;
  if (rockycurrentstate === "fidgeting"){
    changerockystate("sitidle")
    Audio.puase
  }

    if (rockycurrentstate === "sleeping"){
    triggerRockywakeup();
    return;
    } 

    

     checkspamclicks()

    

    resetfatiguetimer()
    clickCount++

    if (rockycurrentstate == "sitidle") {
        let roll = Math.random() 

        if (roll > 0.65){
            showRockyreactions();
            resetfatiguetimer();
        }
        else {
            rockysquish();
            resetfatiguetimer();
        }
    
     }
     
    
   
}

function checkspamclicks() {
       const now = Date.now();
     if (now-lastrockyclicktime < 800){
        spamclicks++
     }
     else { spamclicks = 0;
        }
         lastrockyclicktime = now;

    if (spamclicks >= 10){
        triggerrockyangry();
    }
}


function chooseHappyquotes(){

    
  const randomNumber = Math.floor(Math.random() * happyQuotes.length);
   showRockyDialouge(happyQuotes[randomNumber])


}

function showRockyDialouge(text){
    
    const box = document.getElementById("rocky-textbox");
    const textspot = document.getElementById("rocky-text")
    textspot.innerText = text;

  clearInterval(typewriterTimer)
  textspot.innerText = "";
  box.classList.remove("hidden");

  let i =0;
  typewriterTimer =setInterval(function(){
    textspot.textContent += text.charAt(i);
    i++;
    if (i >=text.length) clearInterval(typewriterTimer);
  },35)
  
}





function showRockyreactions(){
//  make it so that when the reaction is ongoing, no clicking will make the reaction restart
//  also get it to work after the greeting, dont just not work silly thing

    if (rockycurrentstate !== "sitidle") return;

  
    changerockystate('reacting');

  
    
    if (isreactionrunning) return;
    const index = Math.floor(Math.random()* Rockyreactions.length);
    const chosen = Rockyreactions[index]

    PlayRockysounds(chosen.sound)
    setRockyimage(chosen.gif)
    showRockyDialouge(chosen.text)

 
}



function triggerrockyangry(){
//  soon more stuff here, like the angry screeching and extra dialouge
if(rockycurrentstate !=="sitidle") return;

changerockystate('angry')
setRockyimage('Rockyimages/rockysurpriseangryanimation.apng')
showRockyDialouge(" WHY SO AGGRESSIVE QUESTION ?! ")
const seethinggrowl = new Audio('OS_sounds/Rockyfoley/angryWarble1.mp3')
seethinggrowl.volume = 0.6;
seethinggrowl.play()
const angerscreech= new Audio('OS_sounds/Rockyfoley/092-gastly.mp3');
angerscreech.volume = 0.2;
    

setTimeout(function(){
    setRockyimage('Rockyimages/rockyangrystableanimationlooped.apng')
    showRockyDialouge('Stop endless poking or will throw out of airlock!')
    angerscreech.play()

}, 4500)



setTimeout(function(){
    
    showRockyDialouge('why so clingy? human silly and stupid, statement.')
   angerscreech.play();

}, 8500)


setTimeout(function(){
   
    showRockyDialouge('>:(')
    seethinggrowl.play()

}, 10500)


setTimeout(function(){
    setRockyimage('Rockyimages/rockycalminganimation.apng')
    showRockyDialouge('..... just no more hard tap-taping on rocky, okay, question? Rocky sorry for anger, much remorse.')
    purr.play()

}, 14500)

setTimeout(function(){
 document.getElementById("rocky-textbox").classList.add("hidden");
           changerockystate('sitidle')
            resetfatiguetimer();
           

}, 19500)




}

function rockySleep(){
    
    if (rockycurrentstate !=="sitidle") return;

    rockycurrentstate = "fallingasleep";

    showRockyDialouge(" * yawn* ");
    const purr = new Audio('OS_sounds/Rockyfoley/rocky-purr.mp3');
    purr.volume = 0.6;
    purr.play();
    


    setTimeout( function(){
        document.getElementById("rocky-textbox").classList.add("hidden");
        changerockystate('fallingasleep');
    },3000);

    setTimeout(function(){
        changerockystate('sleeping');
    },5500)

    setTimeout(function(){
        changerockystate('wakingup');
    },360000)
 

}

function PlayRockysounds(file) {
    changerockystate('reacting')
    const audio = new Audio(file)
    audio.volume = 0.6
    audio.play();
    if(rockycurrentstate =='reacting'){
       timeouttime = 1200
    }
    else{
        timeouttime=500
    }
    audio.onended = function() {
        setTimeout(function(){
            
           document.getElementById("rocky-textbox").classList.add("hidden");
           changerockystate('sitidle')

        },timeouttime);
    }
}

function setRockyimage(filename){   
    const rocky = document.getElementById("rocky-pet")
    const nextImg = new Image();
    const newurlthingy = filename +"?v="+Date.now();
    nextImg.src = newurlthingy;
    nextImg.decode().then(function(){
        rocky.style.backgroundImage = "url('" + newurlthingy + "')";
    }).catch(function(){
        rocky.style.backgroundImage = "url('" + newurlthingy + "')";
    });

}


function changerockystate(newstate) {
    rockycurrentstate = newstate
    if (newstate == "sitidle"){
        setRockyimage("Rockyimages/RockyIdleanimation.webp")
    }
    else if (newstate == "angry"){
        setRockyimage("Rockyimages/rockysurpriseangryanimation.apng")

    }
    else if (newstate == "fallingasleep") {
    setRockyimage("Rockyimages/Rockyfallingasleepanim.apng"); 
    }
    else if (newstate == "sleeping"){
        setRockyimage("Rockyimages/rockysleepinganim.webp")
    }
    else if (newstate == "wakingup") {
    setRockyimage('Rockyimages/rockystrechanimation.apng');   
    }
    else if (newstate == "greeting") {
        setRockyimage('Rockyimages/RockyIdleanimation.webp'); 
    }
}

function  triggerRockywakeup(){
    changerockystate('wakingup')
    setRockyimage('Rockyimages/rockystrechanimation.apng')
    const wakeupsound = new Audio("OS_sounds/Rockyfoley/warble4.mp3")
    const notherwarble= new Audio("OS_sounds/Rockyfoley/warble3.mp3")
    notherwarble.volume = 0.5
    showRockyDialouge("*strecccch*~")
    wakeupsound.volume = 0.6;
    wakeupsound.play();

     setTimeout(function(){
        setRockyimage("Rockyimages/RockyIdleanimation.webp")
       showRockyDialouge(" Heelllo !~  Rocky wake now, need help, question?")
       notherwarble.play()

    }, 2500);

    setTimeout(function(){
        document.getElementById("rocky-textbox").classList.add("hidden");
        changerockystate('sitidle');
        resetfatiguetimer();

    }, 7500);

}

function startgreetingsequence(){
    changerockystate("greeting")

    FFicon.classList.remove('selected');
    Welcicon.classList.remove('selected');
    Meicon.classList.remove('selected');
    Snakeicon.classList.remove('selected');
    Notesicon.classList.remove('selected');
    Shipicon.classList.remove('selected');
    Gramaicon.classList.remove('selected');
    Inmemeoryicon.classList.remove('selected');

    showRockyDialouge("Hello human friend")
    setTimeout(function (){
        showRockyDialouge("This is Rocky's Thinking machine! Is thinking machine gifted to Rocky by Grace friend")
    }, 4000)

    setTimeout(function(){
            showRockyDialouge("Now Rocky show thinking machine to new human friend!")
        },8000)
    
    setTimeout(function(){
        showRockyDialouge("Is good, good. Rocky can assure, statement!")
    },12000)

    setTimeout(function(){
        showRockyDialouge("can play with Rocky and do many things on thinking machine")
    },16000)

    setTimeout(function(){
        showRockyDialouge("on left and bottom is applications.")
    },20000)

     setTimeout(function(){
        showRockyDialouge("Very top is Funfacts, contains all human knowledge for your disposal!")
        FFicon.classList.add("talkedabout")
    },24000)

    setTimeout(function(){
        showRockyDialouge("Underneath is Welcome and Gramaphone,can learn more about Thinking machine and listen to 'music'.")
        FFicon.classList.remove("talkedabout")
        Welcicon.classList.add("talkedabout")
        Gramaicon.classList.add("talkedabout")
    },28000)

    setTimeout(function(){
        showRockyDialouge("Bottom, is... wait, application unrecognised, was not there before..")
        Welcicon.classList.remove("talkedabout")
        Gramaicon.classList.remove("talkedabout")
        Notesicon.classList.add("talkedabout")
    },34000)

    setTimeout(function(){
        showRockyDialouge("Nevermind, much more to explore!")
    },39000)

    setTimeout(function(){
        showRockyDialouge("Next application is Snake, Grace show Rocky how to play, is boring. Maybe new human will enjoy.")
        Notesicon.classList.remove("talkedabout")
        Snakeicon.classList.add("talkedabout")
    },43000)

    setTimeout(function(){
        showRockyDialouge("Special application is after, Rocky was told this very very special, only explore after everthing else.")
        Snakeicon.classList.remove("talkedabout")
        Meicon.classList.add("talkedabout")
    },48000)

    setTimeout(function(){
        showRockyDialouge("Grace told to write a 'memorial', honor more humans and Earth saviours, is very interesting!")
        Meicon.classList.remove("talkedabout")
        Inmemeoryicon.classList.add("talkedabout")
    },56000)

    setTimeout(function(){
        showRockyDialouge("Very last one, but not very least application, Grace tell Rocky no touch. But Grace not here... so, it is not problem statement.")
        Inmemeoryicon.classList.remove("talkedabout")
        Shipicon.classList.add("talkedabout")
    },68000)

    setTimeout(function(){
        showRockyDialouge("Is all for now!")
        Shipicon.classList.remove("talkedabout")
    },78000)

    setTimeout(function(){
        showRockyDialouge("Time go searching!")
    },84000)

    setTimeout( function(){
        document.getElementById("rocky-textbox").classList.add("hidden");
        changerockystate('sitidle');
        resetfatiguetimer();
        
    },96000)


    setTimeout(function(){
         FFicon.classList.add('selected');
        Welcicon.classList.add('selected');
        Meicon.classList.add('selected');
        Snakeicon.classList.add('selected');
        Notesicon.classList.add('selected');
        Shipicon.classList.add('selected');
        Gramaicon.classList.add('selected');
        Inmemeoryicon.classList.add('selected');

    }, 97000)
}

startgreetingsequence()
