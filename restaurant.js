const menuBtn=document.querySelector(".menu-btn");
const navBar=document.querySelector(".nav-container");
const navMenu=document.querySelectorAll(".nav-container a");

menuBtn.addEventListener("click" , function() {

   

    navBar.classList.toggle("active");

   
    if( navBar.classList.contains("active")){

        menuBtn.setAttribute("aria-expanded","true");

    }else{

        menuBtn.setAttribute("aria-expanded","false");


    }

    

})

navMenu.forEach( function(event){
    event.addEventListener("click",function(){
        navBar.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

    });
});
