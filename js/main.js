/* SELECT CLASSES */

const menuBtn=document.querySelector(".menu-btn");
const navBar=document.querySelector(".nav-container");
const navMenu=document.querySelectorAll(".nav-container a");
const menuCard=document.querySelectorAll(".menu-card");
const filterBtn=document.querySelectorAll(".filter-btn");

/* MENU OPEN CLOSE */


menuBtn.addEventListener("click" , function() {

    navBar.classList.toggle("active");
   
    if( navBar.classList.contains("active")){

        menuBtn.setAttribute("aria-expanded","true");
        menuBtn.setAttribute("aria-label", "Close navigation menu");

    }else{

        menuBtn.setAttribute("aria-expanded","false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");

    }

});


navMenu.forEach( function(link){
    link.addEventListener("click",function(){
        navBar.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");

    });
});

/* MENU KEYS */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        navBar.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");

    }

});


/* FILTER BUTTONS */

filterBtn.forEach(function(button){
    button.addEventListener("click",function(){

        const selectedCategory=button.dataset.category;

          filterBtn.forEach(function(btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        menuCard.forEach(function(card){

        const cardCategory=card.dataset.category;
        if(selectedCategory==="all" || cardCategory===selectedCategory){

            card.classList.remove("hide");

        }else{
            card.classList.add("hide");
        }
    });

    });
});


