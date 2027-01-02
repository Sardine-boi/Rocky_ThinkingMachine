# Rocky's Thinking machine (RTM)
------------------------------

## About the project

Rocky's Thinking Machine or (as i will be refering it from now on) RTM is a small personal website which I created as a homage to the recent 2026 movie, Project Hail Mary. Of course, this is a fanmade project, in no way is anything shown in the website 100% accurate to the movie or the book; it is just a silly project made with lots of struggle and tons of love, dedicated to a stellar novel and movie adaptation.

Originally, this project was to be created for Stardance, which sadly ended before I could create a presentable submittion (being my first time participating in Hackclub, I joined quite late in the game unknowingly). A good friend of mine reccomended Embassy, and I've been grinding ever since!

This is the web-design project I have ever made, so obviously I am quite inexperienced in both the language(s) and using github for storing this project and I severely apologise if this README is a bit unsightly to look at.

I used Krita as my drawing program and Vs code as my editor for this project.

!IMPORTANT! 
- ALL of the art shown on RTM (including Rocky, the site bgs, the other htmls'graphics etc) is made completely by hand, all belonging and done by me.
- ABSOLUTELY NO AI WAS USED TO MAKE GRAPHICS (the drawn stuff, obvs)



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

Here are the Crew pages: 

<p align="center">
<img width="802" height="377" alt="Screenshot 2027-01-02 181818" src="https://github.com/user-attachments/assets/9b02494f-d548-4707-8a27-2b762c02316a" />

</p>


<p align="center">
<img width="766" height="374" alt="Screenshot 2027-01-02 181827" src="https://github.com/user-attachments/assets/1ee3ea18-b9ec-437b-bbae-ae6acbeb0ccd" />
</p>


<p align="center">
<img width="875" height="411" alt="Screenshot 2027-01-02 181838" src="https://github.com/user-attachments/assets/28f9e11b-8075-43cf-a9e6-adacdf13d2a9" />
</p>




Finally, but surely not the least, the Blueprints button provides an in-depth description of the specifically the book version of the Hail Mary model (the Movie version, despite being more well-known, is also the most complicated version, so I explored the book's redition since it's considerably easier to explain and understand for new dabblers in Project Hail Mary, and it's even more so for me to code >:3)

The Blueprint window is split like so:

<p align="center">
 <img width="941" height="437" alt="Screenshot 2027-01-01 223250" src="https://github.com/user-attachments/assets/4b13816b-1aa3-42ac-8fe0-11c965b806b7" /> 
</p>

The Blueprint window is spilt in half: the first halve (left) of the window displays the "map" of the ship, which is a simple png image in a flexbox, on top there are a motley of blue nodes which are interactable buttons. Each button corressponds to an aspect of the ship(Cockpit, Lab etc.) The second halve (right) showcases the aspect name and a descriptive paragraph, detailing the part of the ship chosen.


And thats all for the Assess_ship page!



My descriptions are really plain; the only way you can really get a feel for this site is by actively playing around with it till you can't anymore.


## Zine cover >:3

Here is the pdf to my zine cover for RTM:

Bon-apetite!


## Notable moments in production-lines

Just a few ofside comments about the design process quirks!

This part is not absolutely neccesary to read if you aren't assessing RTM, but it's still cool to take a look at.


With the sheer amounts of frames dedicated to rocky, my design for him ended up chnaging quite a bit during his animations, you can still see it in the finished product; the main difference was change of design in Rocky's legs, earlier which was bare, now it has an obvious segment distinguishing the main leg appendage and the connection between the limb and body.

The change was very gradual. By the time I actively realised it, I had already spent way too much time with his core animations (idle, sleeping and a few reactions) and i did not want to redo all that again, so I didn't. If you take a really close look at the animations, you may be able to spot exactly which animations or frames were changed or recent.


There was TONS of concept art which I made for this project, most of them being drafts of animations for rocky and application ideas. Unfortunately, ended up scrapping quite a few applications for lack of time and to make a more manageable scope, which would've have been really cool for RTM.

<p>
 <img width="1496" height="800" alt="older rocky sketches 2" src="https://github.com/user-attachments/assets/84d0e8fa-a61f-4b54-9d07-cc51c3aac86b" />
</p>

Some quite old rocky sketches, you can see a few inpiration here for poses in the final product. Here specifically i was trying to figure out how to draw Rocky looking up, which is a bit of a feat considering her has no obvious face.

<p>
<img width="70%" height="70%" alt="older rocky sketches 1" src="https://github.com/user-attachments/assets/dabbb7fb-b126-4be4-b6b4-02aee39b997d" />
</p>

This one is also quite old, but it is more relevant, this one consists of previous concepts for the angry speal Rocky would do if spammed


<p>
 <img width="50%" height="50%"  alt="plans for applications 2" src="https://github.com/user-attachments/assets/cae20518-7dc5-4be9-91f9-768660ce398f" />
 
<img width="50%" height="50%"  alt="plans for applications 3" src="https://github.com/user-attachments/assets/42e8ea87-1f9c-4b99-98cc-037e3271b29e" />

<img width="50%" height="50%"  alt="plnas for applications5" src="https://github.com/user-attachments/assets/99b1f221-ce9d-4d21-884d-db1eea2d614a" />

<img width="50%" height="50%" alt="plans for applications 4" src="https://github.com/user-attachments/assets/9b8fbe4a-0234-4c9a-86e2-a3d2520d2482" />

<img width=<img width="50%" height="50%"  alt="plans for applications" src="https://github.com/user-attachments/assets/d2f0d31c-5a82-4d56-889c-408007c06be3" />

<img width="50%" height="50%" alt="plans for applications 2" src="https://github.com/user-attachments/assets/f2563cc5-62a8-408e-bcee-4f1cf140bf47" />

<img width="50%" height="50%"  alt="plans for applications 3" src="https://github.com/user-attachments/assets/93b0f05f-11a3-41fe-9684-cf1fd528ea5b" />

<img width="50%" height="50%"  alt="plans for applications 4" src="https://github.com/user-attachments/assets/7d217fce-14e8-4ddf-9235-9c39cb200a0b" />

<img width="50%" height="50%"  alt="plans for applications5" src="https://github.com/user-attachments/assets/23ab46e6-2bae-48ea-a00a-81f2077066f6" />

<img width="50%" height="50%"  alt="plans for applications 2" src="https://github.com/user-attachments/assets/b91bf1c9-2c79-4601-a7d8-6b78013aaf5b" />

<img width="50%" height="50%"  alt="plans for applications 3" src="https://github.com/user-attachments/assets/0b6f2e71-d0ce-4653-9379-a17e09335d72" />

<img width="50%" height="50%"  alt="plans for applications" src="https://github.com/user-attachments/assets/4387a676-6f6e-4ee0-908d-5eee5e4aa36f" />

</p>

These ones are bits and pieces of concpet art for designing currently deployed applications (including the gramaphone, assess_ship and a few others)

There is a seperate folder within the project files labled "concept art" which has all the documented peices of concept art at your disposal. Please take a look through it if you are interseted in taking a closer look!


But please don't credit them as your own, I am trusting anyone vewiwing this to be a samaritian and not be out for stealing by giving you this freedom to go into my files.

Also on the topic, if you are not reviwers, PLEASE PLEASE don't change anything in this project folder.

I DO NOT GIVE CONSENT FOR PEOPLE TO CHANGE THINGS AND IT REALLY AFFECTS ME

so please, just don't.


One of those unused applications was meant to be another game for the OS to go along with Snake. It was going to based of Memory-snap (or a typical card guessing game). I drew a few card designs (Stratt & Grace), they both were quite intracate and making entire decks would've have taken lots of time, and even more time to implement. The cards itself (if the application was to air on the OS) would've taken inspiration from typical poker cards and tarot cards, using symbols, characters and lemotifs from the movie as the main graphic for the cards.

<p>
 <img width="70%" height="70%" alt="unused concept art of applications" src="https://github.com/user-attachments/assets/f97fcf08-2e1b-49bd-b130-2b80026f80ce" />

</p>

As you can see, Grace has lemotifs to the petrova line, the fox as well as drawing inspiration from the card "The Hanged Man", the petrova line meant to be drawn like a noose.

Stratt's main symbol is Damoceles Sword, often used to show a power figure (most commonly being a King) put is a difficult situation, often one with no good paths or clear solutions, paralleling the in-universe fate Stratt is assigned. I played more with the card deck inpiration, making her "double-faced" to with the aesthetic, which also unintentionally used as mirroring her choices then vs her apperance after, when Hail Mary has alreayd been long deployed and Earth is freezing.

Both Stratt and Grace's cards look incredibly simmilar to face cards on a standard deck and use the suits found in one too (spades, heart respectively).

Now that RTM is done, i do regret i didn't make the card game, but I think it was for the best. RTM is already a bit crowded and more htmls would've further fried my brain and created more unessecary errors


The rest of the unused applications include:
-  You've Got Mail: An application which would mimic a Windows XP inbox, cut it last minute because I realised it would take too much time and stuggle to implement. There was serious consideration before it was cut, resulting in tons of concept art. It was going to be used instead of the mysterious application, but replaced in favour for it.
  
-  An Art program: This was meant to mimic MS paint, but for obvious reasons it was cut from the final. No way could i figure that out on my own and for my first time.

-  A shop: This application was meant to go alongside with Rocky, using the amount of clicks he recieved as money to but neat things for his side of the airlock (the original list went something like this: skittles, twizzlers, a green sweater as a reference to the book and a plushy of a fox if i remember correctly)

-  Eridian translator: This was also meant to be a homage to the movie, referencing the translating setup Grace whips up to communicate with Rocky on his computer; cut becuase I simply forgot and the scope was far too big.

-  Google: a simple application which would put whatever you typed into a small box into a new tab google tab. This was cut cause I also forgot about this concept existing, didn't have time and also cuase i thought it was too boring.

-  video collection: This application was meant to just display pre-selected videos. the application was going to mimic the look of the old youtube page (I even made an icon incredibly reminiscent to the youtube icon but a bit cuter), it was going to feature some silly videos and even a "notification" loop which a image of a notification would ransomdly appear on the screen and float up, similar to socials today. As you can see, the scope was way to big and it was scrapped because of the effort that would have been raken from more important applications.

Again, you can veiw all of the artwork i made for these in the concept art folder, so please check it out!
  

so much possibilities sigh~ ...




More art I'm proud of ༼ つ ◕_◕ ༽つ :



<img width="300" height="392" alt="RTM_favicon" src="https://github.com/user-attachments/assets/775efff6-c1e9-4e5a-8340-7aaca1c6dcaf" />


Favicon of the main page



<img width=70% height=70% alt="AAA(lifeonErid)disc" src="https://github.com/user-attachments/assets/dae6387a-8898-443b-ac36-12c15bf681f7" />


a single disc from Gramophone, (Amaze Amaze Amaze, Life on Erid)


<img width= 50% height=50% alt="patapata_Orphyandthegng" src="https://github.com/user-attachments/assets/638138c8-bbb3-4550-b6f3-02f78a487d9a" />


Orphy and the gang!! so cutee :3



Again i have more art in my project folders, most of them are labled with things like "(random name) images" so please take a look if you are interested. :3



Aaand, That's it!

There's nothing else i can think of adding here..

I hope everyone seeing this will enjoy RTM  a lot and I'm so happy that I'm even here right now. I've learned so much stuff from this project and my love for coding and Vs code has really sprung.

which is Amaze Amaze Amaze !!

Have good one evrybody.

Peace out.








