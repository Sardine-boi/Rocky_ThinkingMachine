
     /* Shows time! */
      function updateTime() {
         var current_time = new Date().toLocaleString();
        var timeText = document.querySelector("#timeElement");
        timeText.innerHTML = current_time
      }
      setInterval(updateTime,1000);

//  Alrighty, so this is the dragging code (got no idea how it works and im scared to do anythign with this, pray for me)
     


// Here where we put the initialization code for all windows, cuase im a bum at this
    var BiggestIndex = 1
    var topBar = document.querySelector("#top")


// Acc drag code down here
    function dragElement(element) {

      var initialX = 0;
      var initialY = 0;
      var currentX = 0;
      var currentY = 0;

 
  if (document.getElementById(element.id + "header")) {
  
    document.getElementById(element.id + "header").onmousedown = startDragging;
  } else {
   
    element.onmousedown = startDragging;
  }

  
  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    
    initialX = e.clientX;
    initialY = e.clientY;

    document.onmouseup = stopDragging;
    document.onmousemove = elementdrag;
  }

  function elementdrag(e) {
    e = e || window.event;
    e.preventDefault();
   
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;

    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
  
  
  //  So here im trying to get the welcome window to close at a lil button (or just general closing/opening business, that i could use for apps)
  
// CLOSING WELCOME SCREEN
/* var welcomeScreen = document.querySelector("#welcomeWindow")
  varelcomeScreenClose = document.querySelector("#welcomeClose")
  var welcomeScreenOpen = document.querySelector("#welcomeOpen")

 w
  welcomeScreenClose.addEventListener("click", function() {
  closeWindow(welcomeScreen);
});

welcomeScreenOpen.addEventListener("click", function() {
  openWindow(welcomeScreen);
});
*/

  
  function closeWindow(element) {
    element.style.display = "none";
    if(element.id == "In_MemoryWindow"){
      LaikaAud.pause()
      Laikabtn.textContent="Lullaby for Laika"
    }

    if(element.id == "gramaphoneWindow"){
      audio.pause()
    }
  }

  function openWindow(element) {
    element.style.display = "flex";
    BiggestIndex++;
    element.style.zIndex = BiggestIndex;
    topBar.style.zIndex = BiggestIndex + 1;
    if (element.id === "SnakeWindow") {
    resetGame();
}
}



//  selecting icons and things?
var SelectedIcon = undefined
    
   function selectIcon(element) {
    element.classList.add("selected")
    SelectedIcon = element

   }

   function stopSelectingIcon(element) {
      if (!element) return;
    element.classList.remove("selected")
    SelectedIcon = undefined

    setTimeout(function(){
      element.classList.add("selected")
    }, 1000)
   }

   function HandleIconTap(element) {

    if (element.classList.contains("selected")) {
        stopSelectingIcon(element)
        openWindow(window)


    } else {
        selectIcon(element)
    }
   }

   var BiggestIndex = 1

   function AddWindowTapHandling (element) {
    element.addEventListener( 'mousedown', () => handleWindowTap(element) )

   }

   function handleWindowTap(element) {
    BiggestIndex++;
    element.style.zIndex = BiggestIndex
    topBar.style.zIndex = BiggestIndex + 1;
     stopSelectingIcon(SelectedIcon)
   }

   function handleIconTap(icon, window){

    if (icon.classList.contains("selected")) {
        stopSelectingIcon(icon)
        openWindow(window)

   }
   else{
   selectIcon(icon)
   }
  }


  function initialiseIcon(name){
  var icon = document.querySelector("#" + name + "Icon")
  var window = document.querySelector("#"+ name +"Window")
  icon.addEventListener("click",() =>{
    handleIconTap(icon, window)
  });
}


  //   Giving all the windows, dragging, stacking and closing capabilities?
   function initializeWindow(elementName) {
  
     var screen = document.querySelector("#" + elementName+"Window")
    var closeBtn = document.querySelector("#"+elementName+"Close")
   AddWindowTapHandling(screen)
   dragElement(screen)
   closeBtn.addEventListener("click",() => closeWindow(screen))

    if (document.querySelector("#"+ elementName +"Icon")) {
      initialiseIcon(elementName)
    }
}

initializeWindow("welcome");
initializeWindow("Notes");
initializeWindow("Funfact");
initializeWindow("Me");
initializeWindow("Snake");
initializeWindow("In_Memory");
initializeWindow("gramaphone");

//initializeWindow("Bootup");


const LaikaAud = document.querySelector("#LaikaAud")
 const Laikabtn = document.querySelector("#LaikaButn")


Laikabtn.addEventListener("click", ()=>{
  if(LaikaAud.paused == true){
    LaikaAud.play()
    Laikabtn.textContent= " || Pause Lullaby"

  }
  else{
    LaikaAud.pause()
    Laikabtn.textContent= "Lullaby for Laika"
  }
})

   
   
//  so uhh, trying to get cockpit veiw in its own opening and closing, pray for me god

const assess_shipIcon = document.querySelector("#Assess_ShipIcon");

assess_shipIcon.addEventListener("click",()=>{
  window.open("assess_ahip.html","_blank");

});