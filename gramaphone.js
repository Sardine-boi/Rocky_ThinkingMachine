
const vinylimage = document.getElementById("vinylDisk_img");
const songtitle = document.getElementById("track_title");
const play_backslider= document.getElementById("playback_slider");
let currentradioindex = 0;
const radio =[
    {vinyl_image:"applicationimages/AAA(fistmybump)disc.png", track_title:" Amaze Amaze Amaze -Fist My Bump-", track_src:"OS_sounds/Other music/Amaze Amaze Amaze (Fist My Bump) ｜ Project Hail Mary (Original Motion Picture Score) - SonySoundtracksVEVO.mp3"},
    {vinyl_image:"applicationimages/Learningtocommunicatedisc.png", track_title:"Learning To Communicate", track_src:"OS_sounds/Other music/Daniel Pemberton - Learning To Communicate ｜ Project Hail Mary (Original Motion Picture Score) - SonySoundtracksVEVO.mp3"},
    {vinyl_image:"applicationimages/Rockymovesindisc.png", track_title:" Rocky Moves In", track_src:"OS_sounds/Other music/Daniel Pemberton - Rocky Moves In ｜ Project Hail Mary (Original Motion Picture Score) - SonySoundtracksVEVO.mp3"},
    {vinyl_image:"applicationimages/TheMessagedisc.png", track_title:"The Message", track_src:"OS_sounds/Other music/Daniel Pemberton - The Message  ｜ Project Hail Mary (Original Motion Picture Score) - SonySoundtracksVEVO.mp3"},
    {vinyl_image:"applicationimages/clocknumbersdisc.png", track_title:"Clock Numbers", track_src:"OS_sounds/Other music/Daniel Pemberton - Clock Numbers ｜ Project Hail Mary (Original Motion Picture Score) - SonySoundtracksVEVO.mp3"},
    {vinyl_image:"applicationimages/Visualsdisc.png", track_title:"Visuals", track_src:"OS_sounds/Other music/Visuals - Project Hail Mary (4K IMAX) - Cinema Visuals.mp3"},
    {vinyl_image:"applicationimages/AAA(lifeonErid)disc.png", track_title:"Amaze Amaze Amaze -Life On Erid-", track_src:"OS_sounds/Other music/Amaze Amaze Amaze (Life on Erid) ｜ Project Hail Mary (Original Motion Picture Score) - SonySoundtracksVEVO.mp3"},
    {vinyl_image:"applicationimages/patapata_Orphyandthegng.png", track_title:"Pata Pata ♪ ~", track_src:"OS_sounds/Other music/Pata Pata - Miriam Makeba.mp3"},
    {vinyl_image:"", track_title:"Let Down", track_src:"OS_sounds/Other music/Let Down by Radiohead, but it will change your life. - LuGo.mp3"},
    {vinyl_image:"", track_title:"Dear Pet Rock", track_src:"OS_sounds/Other music/Dear Pet Rock (music video) - tv room.mp3"},

];

const playpausebutton = document.getElementById("playbutton");
const nextbutton = document.getElementById("nextbutton");
const prevbutton = document.getElementById("previousbutton");

const audio = document.createElement("audio");

updatesong();

prevbutton.addEventListener("click",function(){
    if(currentradioindex == 0){
        currentradioindex = radio.length-1;
    }
    currentradioindex--;
    playpausebutton.style.backgroundImage="url('applicationimages/play_pausebutton(play).png')";
    updatesong()
   
})

nextbutton.addEventListener("click",function(){
    if(currentradioindex == radio.length-1){
        currentradioindex = 0;     
    }
    currentradioindex++;
    
    playpausebutton.style.backgroundImage="url('applicationimages/play_pausebutton(play).png')";
    updatesong()
    
})

playpausebutton.addEventListener("click",function(){
    if(!audio.paused){
        audio.pause();
        playpausebutton.style.backgroundImage="url('applicationimages/play_pausebutton(play).png')";
        vinylimage.classList.remove("spinning");
        
        
    }
    else{

         if(songtitle.innerText == "Pata Pata ♪ ~" ||
            songtitle.innerText =="Let Down" ||
            songtitle.innerText == "Dear Pet Rock"){
            vinylimage.classList.remove("spinning");
        }
        else{
            vinylimage.classList.add("spinning");
        }
        audio.play();
        playpausebutton.style.backgroundImage="url('applicationimages/play_pausebutton(pause).png')";
       
        

    }
});


function updatesong(){
    const track = radio[currentradioindex];
    vinylimage.src = track.vinyl_image;
    songtitle.innerText= track.track_title;
    audio.src= track.track_src;
    if(songtitle.innerText == "Pata Pata ♪ ~" ||
            songtitle.innerText =="Let Down" ||
            songtitle.innerText == "Dear Pet Rock"){
            vinylimage.classList.remove("spinning");
        }
         else{
            vinylimage.classList.add("spinning");
        }
   
        

    audio.onloadedmetadata = function(){
        play_backslider.value = 0;
        play_backslider.max = audio.duration;


    }
}

play_backslider.addEventListener("click", function(){
    audio.currentTime = play_backslider.value
})

function moveslider(){
    play_backslider.value = audio.currentTime;

}

setInterval(moveslider, 1000);

audio.addEventListener("ended",()=>{
    if(currentradioindex == radio.length-1){
     currentradioindex = 0;
    }
    else{
        currentradioindex++;
         if(songtitle.innerText == "Pata Pata ♪ ~" ||
            songtitle.innerText =="Let Down" ||
            songtitle.innerText == "Dear Pet Rock"){
            vinylimage.classList.remove("spinning");
        }
        else{
            vinylimage.classList.add("spinning");
        }
    }
     updatesong();
     audio.play();
})