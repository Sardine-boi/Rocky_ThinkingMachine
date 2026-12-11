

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


const exteriorHullbtn = document.querySelector("#ExteriorHullbtn")

exteriorHullbtn.addEventListener("click", ()=>{
    const outsideHullCAMwindow = document.querySelector("#OutsideHullCAMWindow")
    openWindow(outsideHullCAMwindow)
})