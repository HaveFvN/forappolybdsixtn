'use strict'

//all elements needed
let btn_mask = document.querySelector(".maska");
let menu_div = document.querySelector(".menu");
let menu_btns = document.querySelectorAll(".activity");
let letter_div = document.querySelector(".letter");
let playlist_div = document.querySelector(".playlist");
let cards_div = document.querySelector(".cards");
let others_div = document.querySelector(".others");
let gift_div = document.querySelector(".gift");
let mask_flag = false;
let goBack_btns = document.querySelectorAll(".go_back");

//opening the menu, using mask button
btn_mask.addEventListener('click', function(e){
    e.preventDefault();
    if(!mask_flag){
        menu_div.style.display = "flex";
        setTimeout(() => {
            menu_div.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 100);
        mask_flag = true;
    }
    
})

//all menu choises
menu_btns[0].addEventListener('click', function(e){
    e.preventDefault();
    menu_div.style.display = "none";
    letter_div.style.display = "block";
    setTimeout(() => {
        letter_div.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
})
menu_btns[1].addEventListener('click', function(e){
    e.preventDefault();
    menu_div.style.display = "none";
    playlist_div.style.display = "block";
    setTimeout(() => {
        playlist_div.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
})
menu_btns[2].addEventListener('click', function(e){
    e.preventDefault();
    menu_div.style.display = "none";
    cards_div.style.display = "block";
    setTimeout(() => {
        cards_div.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
})
menu_btns[3].addEventListener('click', function(e){
    e.preventDefault();
    menu_div.style.display = "none";
    others_div.style.display = "block";
    setTimeout(() => {
        others_div.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
})
menu_btns[4].addEventListener('click', function(e){
    e.preventDefault();
    menu_div.style.display = "none";
    gift_div.style.display = "block";
    setTimeout(() => {
        gift_div.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
})

//all go back buttons
goBack_btns[0].addEventListener("click", function(e){
    e.preventDefault();
    letter_div.style.display = "none";
    menu_div.style.display = "flex";
})
goBack_btns[1].addEventListener("click", function(e){
    e.preventDefault();
    playlist_div.style.display = "none";
    menu_div.style.display = "flex";
})
goBack_btns[2].addEventListener("click", function(e){
    e.preventDefault();
    cards_div.style.display = "none";
    menu_div.style.display = "flex";
})
goBack_btns[3].addEventListener("click", function(e){
    e.preventDefault();
    others_div.style.display = "none";
    menu_div.style.display = "flex";
})
goBack_btns[4].addEventListener("click", function(e){
    e.preventDefault();
    gift_div.style.display = "none";
    menu_div.style.display = "flex";
})