import {createHomepage} from "./homepage.js"
import { createAboutPage } from "./about.js";
import { createMenuPage } from "./menu.js";
function clearDiv(){
    const parent = document.getElementById("content");
    parent.textContent="";

}

(function setListeners(){
    const homebutton = document.getElementById("home");
    homebutton.addEventListener('click',()=>{
        clearDiv();
        createHomepage();

    })
    const aboutbutton = document.getElementById("about");
    aboutbutton.addEventListener('click',()=>{
        clearDiv();
        createAboutPage();

    })

    const menubutton = document.getElementById("menu");
    menubutton.addEventListener('click',()=>{
        clearDiv();
        createMenuPage();

    })
})();