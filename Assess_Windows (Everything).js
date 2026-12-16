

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



const backtoOsBTN = document.querySelector("#back_to_OSBtn")
const cameraBTN = document.querySelector("#camerasIcon")
const DiagnosticsBTN = document.querySelector("#DiagnosticsIcon")
const camerasWindow = document.querySelector("#camerasWindow")
const blueprintsBtn = document.querySelector("#blueprintsIcon")
const blueprintsWindow = document.querySelector("#blueprintsWindow")
const DiagnosticsWindow = document.querySelector("#DiagnosticsWindow")
const exitBTN = document.querySelector("#backtocockpitBtn")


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


