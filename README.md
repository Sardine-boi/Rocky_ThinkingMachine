# Rocky's Thinking machine (RTM)
------------------------------

## About the project

Rocky's Thinking Machine or (as i will be refering it from now on) RTM is a small personal website which I created as a homage to the recent 2026 movie, Project Hail Mary. Of course, this is a fanmade project, in no way is anything shown in the website 100% accurate to the movie or the book; it is just a silly project made with lots of struggle and tons of love, dedicated to a stellar novel and movie adaptation.

Originally, this project was to be created for Stardance, which sadly ended before I could create a presentable submittion (being my first time participating in Hackclub, I joined quite late in the game unknowingly). A good friend of mine reccomended Embassy, and I've been grinding ever since!

This is the web-design project I have ever made, so obviously I am quite inexperienced in both the language(s) and using github for storing this project and I severely apologise if this README is a bit unsightly to look at.



## what does it actually do?

RTM looks(and behaves) a bit like a retro OS, the overall style is meant to be a mix of cozy and a dash of sleek, incognito style, because that's the same vibes I got when first watching the movie and would like everyone to feel that same warm feeling.

<p align="center">
 <img width="950" height="440" alt="Screenshot 2027-01-01 225509" src="https://github.com/user-attachments/assets/729095b5-12f5-48ee-845f-9bbe0b940aea" />

</p>

There are applications which you can open by interacting with apps on the page, sitting on the left side and the bottom bar of the index page (yes, there are multiple pages and it will make sense soon).

They include:
- Gramaphone: a music player app (the yellow gramaphone icon, left bottom sitting above the bottom bar)
- Fun facts: displays cool fun facts about the movie and book (top-left)
- Assess Ship: an application which opens up to another page, which showcases three more applications (bottom-right, last icon in bottom bar)
- Snake: a javascript snake game, to play around with (second icon in bottom bar)
- About Me : a small window detailing about me; my intrests, personal quips about the page, special thanks and something else(the green cat-like creature, thrid icon in the bottom bar)
- Welcome: just toggles the starting window on and off (left-middle, underneath funfact icon and on top of gramaphone icon)
- In Memory: a short entailing of matyrs within the aerospace world, serving as a memorial for important people and animals ( the star icon, fourth icon in the bottom bar)
- Undefined: a mysterious window which is a surprise! reviewers and explorers, that's for you to figure out!(big question mark icon, bottom-left icon, first icon in the bottom bar)

 The index html is the first and main page, the other page is a sub-page, shown by interacting with Asses Ship. 

One of the main features (and far the most cutest!~) of the page is an interactable Rocky, which has approximately the same functionability as a stationary desktop pet. Rocky has his own separate js script and in himself cuased me such a wild ride he should have his own subheading.

### Rocky (the silly :3)

<p align="center">
<img width="256" height="182" alt="Screenshot 2027-01-01 230319" src="https://github.com/user-attachments/assets/ca77d5b4-6e64-44d5-91df-ef5cad729f2c" />
</p>

Rocky is mainly a clicker pet; users interact with him by clicking him, triggering a function within his .js script to spew out user-visible reactions.

When interacting with him, you can achieve various things:
- on clicking, he will mostly create a sound and do a little squish animation
- occasionally, rocky will commit to a 'reaction', which is a pair of a unique animation and a unique sentence/phrase with the respective sound effect. The most notable phrases he has are the popular movie-coined quotes: "Fist my bump", "Thumbs up Baby!" etc.
- If users click him multiple times with little to no wait time, or "spam"clicking Rocky, then he will get "angry" and display a speal before settling down
- When not interacting with Rocky, he randomly will chose to execute a small action, a fidget if you may, instead of just sitting there lifelessly.
- If not interacted with for a long period of time, Rocky will "fall asleep" and "wake up" once he has been interacted with again.

Overall, Rocky's code aims him to seem as "alive" as possible, simulating having a little eridian friend watch your every move on the page, much like Rocky in the book and movie.

My main issues with Rocky mostly stem from animating him; I, surprsingly, found coding his logic to be quite fun, coding in his animations and making it smoothly transition was a gargatuan pain to my side. Rocky's design is more evocative to his design within movie, rather than the book. I chose to lean to his movie design, since most people haven't read the Andy Weir novel and  he would be more recognisable to the main demographic of users, to be honest I'm sure most reveiwers here won't know who Rocky even is.. 


   oh well, guess theres nothing i can do about that now     ε=ε=ε=(~￣▽￣)~

Here is an imahge of the movie rocky to compare:
<p align="center">
 <img width="618" height="615" alt="hi-res-image-of-rocky-v0-ktf9b8bez7wg1" src="https://github.com/user-attachments/assets/1e4ecc68-246c-4eb6-8109-5aa5c70c48d8" />
</p>

!IMPORTANT! 
- ALL of the art shown on RTM (including Rocky, the site bgs, the other htmls'graphics etc) is made completely by hand, all belonging and done by me.
- ABSOLUTELY NO AI WAS USED TO MAKE GRAPHICS (the drawn stuff, obvs)
  
HTML also proved a bit difficult, there were times which Rocky became a litle baby eridian than the full-sized one he's meant to be.

Rocky took quite a chunk of time of the devolping process for me, I mean he is a desktop pet sorta situation. But he was the most enjoyable aspect of this personal page, as you will soon see.

### Assess Ship page

Asses ship page is the one which open once interacting eith Assess Ship application (Wow, i never knew they even correlated!).
This page was a toughie, for all its many, many reasons. 

The page first opens up to the main stage, which is a nicely animated html featuring a myriad of buttons to press and play with. The most important of the bunch are the Cameras, Blueprints and Diagnostics.

The Cameras button tries to sell the illusion (which it does so very badly) of there being a very cool security system within Hail Mary, showing the ship schema with cool buttons to swap the camera veiws, which is just my animations of various rooms swapped around using java and html. Currently, there is only the Exterior, Don't Go Crazy Room and Lab entrance (to which hopefully there will be more, but animating and colouring everything takes SOOO DAMN LONG).

The Camera window looks like this:

<p align="center">
 <img width="929" height="434" alt="Screenshot 2027-01-01 223329" src="https://github.com/user-attachments/assets/98c4876f-1386-4d92-8744-d21fc3254a2b" />
</p>

The camera screen div works by changing the source of the child image tag, this is done by running a function once clicking one of the camera buttons, which will prompt a change to the respective source. The ship schema image holds each of the buttons, the buttons and that image tag (ship schema) are children of a larger parent tag, which is a flex box last time i checked. each of the different camera screens has different sizes (human error on my part) which resulted in the rest of the div being pulled along with it. By some tweaking, the end result of the site kept the ship schema and the buttons fixed on their relative position.


The Diagnostics, just shows a few values and general information about Hail Mary(Of course, i can't vouch for 100% accuracy, take it with a grain if salt for any hard-core fans) and also features the crew's names, which open to their own htmls, each displaying a formative quote, a center image and a return button. Some values are dynamic, for example the Taumeba and astrophage numbers increase and decrease respectively at a set specific rate.

<p align="center">
 <img width="504" height="248" alt="Screenshot 2027-01-01 223309" src="https://github.com/user-attachments/assets/8fd2f25b-532a-4349-83f7-44d0389c5eeb" />
</p>


Finally, but surely not the least, the Blueprints button provides an in-depth description of the specifically the book version of the Hail Mary model (the Movie version, despite being more well-known, is also the most complicated version, so I explored the book's redition since it's considerably easier to explain and understand for new dabblers in Project Hail Mary, and it's even more so for me to code >:3)

The Blueprint window is split like so:

<p align="center">
 <img width="941" height="437" alt="Screenshot 2027-01-01 223250" src="https://github.com/user-attachments/assets/4b13816b-1aa3-42ac-8fe0-11c965b806b7" /> 
</p>

The Blueprint window is spilt in half: the first halve (left) of the window displays the "map" of the ship, which is a simple png image in a flexbox, on top there are a motley of blue nodes which are interactable buttons. Each button corressponds to an aspect of the ship(Cockpit, Lab etc.) The second halve (right) showcases the aspect name and a descriptive paragraph, detailing the part of the ship chosen.



My descriptions are really plain; the only way you can really get a feel for this site is by actively playing around with it till you can't anymore.






