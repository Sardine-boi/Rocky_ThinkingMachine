
//  list of fun facts to say


 const Funfact = [
    "Project Hail Mary is popularised from the 2026 movie -- but it was originally a novel written in 2021 by Andy Weir, who also has written another aclaimed novel, The Martian.",
    "Rocky from the book was originally described much different than his representation in the movie: in the book, Rocky wears a green sweater, which is homaged in the movie from his green spots on Rocky's carapace.",
    "The original blueprint from the novel for Hail Mary Ship flashes for an instant in the movie.",
    "Hail Mary's design was more cramped and smaller compared to the spacious design presented in the movie.",
    "Grace's name is a play on the prayer Hail mary, full of grace'. the pun being, when graces wakes up he is the only one in Hail Mary, making Hail mary literally 'full of grace'.",
    "the Beatles were literally named after the band ",
    'the puppeteers and crew memebers working on Rocky were dubbed "Rocketeers"',
    "Rocky's mate,Adrian, is named after the partner of Rocky from the Rocky movies",
    "You should conisder watching the movie if you havent already",
    
]
let funfacttobedisplayed = "";
let box ="";

function choseFunfact(){

     if (Funfact.length == 0 ) return;
    const index = Math.floor(Math.random()* Funfact.length);
    const chosenfunfact = Funfact[index]
    funfacttobedisplayed = chosenfunfact

}

function showFunfact(){

box = document.getElementById("funfactbox");
    const textspot = document.getElementById("funfactboxinsidetext")
    textspot.innerText = funfacttobedisplayed;


}

function resetFunfact(){
    box.classList.remove("hidden");
    setTimeout(function(){
        choseFunfact();
        showFunfact();
    })
}

choseFunfact();
showFunfact();



