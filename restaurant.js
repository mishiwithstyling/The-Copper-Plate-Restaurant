const menuBtn=document.querySelector(".menu-btn");
const navBar=document.querySelector(".nav-container");
const navMenu=document.querySelectorAll(".nav-container a");

menuBtn.addEventListener("click" , function() {

   

    navBar.classList.toggle("active");

   
    if( navBar.classList.contains("active")){

        menuBtn.setAttribute("aria-expanded","true");
        menuBtn.setAttribute("aria-label", "Close navigation menu");


    }else{

        menuBtn.setAttribute("aria-expanded","false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");

    }


})

navMenu.forEach( function(link){
    link.addEventListener("click",function(){
        navBar.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");


    });
});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        navBar.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");

    }

});