

/* function Authenticate_process(){

    const Entered_Name = document.querySelector("#Name_answer")
    const Entered_Code = document.querySelector("#Code_answer")

    if( Entered_Name.value.trim() == "Ryland Grace" && Entered_Code.value.trim() =="HD 10700 e"){
        
        window.dispatchEvent(new CustomEvent("SuccessfulAuth"));

    } else{
        //  show Name and code was incorrect, attempt again

    }

 }


 window.addEventListener("SuccessfulAuth", ()=>{
    const AuthWindow = document.querySelector("#Booting_Assess_ShipWindow")
    const BootupWindow = document.querySelector("#Assess_ShipWindow")

    closeWindow(AuthWindow)
    OpenWindow(BootupWindow)


 })
*/



const backtoOsBTN = document.querySelector("#back_to_OSBtn");
const cameraBTN = document.querySelector("#camerasIcon");
const DiagnosticsBTN = document.querySelector("#DiagnosticsIcon");
const camerasWindow = document.querySelector("#camerasWindow");
const blueprintsBtn = document.querySelector("#blueprintsIcon");
const blueprintsWindow = document.querySelector("#blueprintsWindow");
const DiagnosticsWindow = document.querySelector("#DiagnosticsWindow");
const exitBTN = document.querySelector("#backtocockpitBtn");
const DaigexitBTN = document.querySelector("#daigexit")
const BlueexitBTN = document.querySelector("#blueexit")

let CurrentCamerascreen = document.getElementById("activecameravideo");
let roomname = document.getElementById("Room Name");

let partdescription= document.getElementById("blueprintexplainationtext");
let partname= document.getElementById("partname");



let TauAmount = document.getElementById("Tau_Amount");
let Astroamount= document.getElementById("Astro_Amount");
let tauvalue = 3521.3;
let astrovalue= 200000;





setInterval(changevalues,6000);


function changevalues(){
    astrovalue= Math.max(0, astrovalue - 0.1).toFixed(1) 
    tauvalue +=2
 Astroamount.textContent= astrovalue;
 TauAmount.textContent = tauvalue.toFixed(0.1);

}



backtoOsBTN.addEventListener("click", ()=>{
    window.close();
    window.location.href = "index.html";
})


cameraBTN.addEventListener("click", ()=>{
    camerasWindow.style.display ="block"
    DiagnosticsWindow.style.display ="none"
    blueprintsWindow.style.display ="none"
})


blueprintsBtn.addEventListener("click", ()=>{
    blueprintsWindow.style.display ="block"
    camerasWindow.style.display ="none"
    DiagnosticsWindow.style.display ="none"
})



DiagnosticsBTN.addEventListener("click", ()=>{
    DiagnosticsWindow.style.display ="block"
    camerasWindow.style.display ="none"
    blueprintsWindow.style.display ="none"
    
})


exitBTN.addEventListener("click", ()=>{
    camerasWindow.style.display ="none"
})

DaigexitBTN.addEventListener("click", ()=>{
    DiagnosticsWindow.style.display ="none"
})

BlueexitBTN.addEventListener('click',()=>{
    blueprintsWindow.style.display="none"
})
// list of functions for camera application

function changetoCAM1(){
    CurrentCamerascreen.src ="assess_ship one/images/Outside_CAMfinished.webp";
    roomname.textContent="Exterior Hull"
}

function changetoCAM2(){
    CurrentCamerascreen.src ="assess_ship one/images/Dont_Go_Crazy_Room_CAM (animated finished).apng";
    roomname.textContent=" Don't Go Crazy Room"
}

function changetoCAM3(){
    CurrentCamerascreen.src ="assess_ship one/images/lab(+taumeba farm thingy) PROPER.apng";
    roomname.textContent=" Airlock-Lab Intersection"
}





// list of functions for blueprints application



//  the book version
function explainbeatles(){
    
    partname.textContent=" The Beatles "
    partdescription.textContent="Simmilar to the movie, The Beatles are a quad of un-maned, mini-spaceships with their sole purpose to relay information and the potential cure for the astrophage dillemma. They are situated at the topmost level of the ship, stored on the exterior hull at the tip of the spacecraft as oppossed to movie, which the Beatles are shown stored in the cargo bay."
}

function explaincockpit(){
    
    partname.textContent=" Control Room "
    partdescription.textContent="The control room is situated at the uppermost level of the main body of the vessel. Originally meant for supremely the flight officer, unfavorable circumstances called for Grace taking control of steering the ship when needed."
}


function explainairlock(){
    
    partname.textContent=" AirLock "
    partdescription.textContent="An airlock designed for spacewalks in Russian Orlan chutes, hail mary runs at 40kpa, eliminating the need for prebreathing. "
}


function explainlab(){
    
    partname.textContent=" Lab "
    partdescription.textContent="The Lab is a cramped, ulitarian space, packed with human science equipment, with its purpose wholly being for research, emphasising the mission's status of being a one-way-trip. Rocky creates over-head tunnels spanning up and across the walls and celling of the lab."
}


function explaindormitory(){
    
    partname.textContent=" Dormitory "
    partdescription.textContent="The basic living quarters of the crew. When Rocky moves into the ship, he resides in the dormitory along with Grace, seperated by a xenonite wall.Rocky utilisings a system of crawl-spaces to move through Mary, most notable being the connection between the Lab and Dormitory."
}


function explaincable(){
    
    partname.textContent=" Cables "
    partdescription.textContent="Cables located onboth sides of Hail Mary assist with the centrifuge mode, keeping the split halves of the ship attached and free to spin to generate the needed gravity."
}


function explainstorage(){
    
    partname.textContent=" Storage "
    partdescription.textContent=" The storage sits underneath the Dormitory, its is an incredibly cramp crawl-space, only 1 meter high and spanning the entire 4 meter (10ft) hull diameter. It stores all the resources the full crew would need for their time there."
}

function explaincablefarring(){
    
    partname.textContent=" Cable Fairing "
    partdescription.textContent=" Essentially protection for the cables. They keep the cables kept away until th ship exits out of a striaght-line thrust."
}


function explainfueltanks(){
    
    partname.textContent=" Fuel Tanks "
    partdescription.textContent=" The fuel tanks store all 2 million killos which was created to power Hail Mary, making 75% of all the weigth in Mary."
}


function explainspindrive(){
    
    partname.textContent=" Spin Drives "
    partdescription.textContent=" the Spin drives are  engines, located at the rear of the ship, that activate astrophages to emit directional infrared light, generating thrust through radiation pressure."
}

