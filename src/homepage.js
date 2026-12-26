import food1 from "./images/food1.jpg"
import food2 from "./images/food2.jpg"
import food3 from "./images/food3.jpg"
import food4 from "./images/food4.jpg"

function createHomepage(){
    const parent = document.getElementById("content");
    const homepage = document.createElement("div");
    const image_side = document.createElement("div");
    const text_side = document.createElement("div");
    image_side.id = "home-image";
    text_side.id="home-text";
    homepage.id="homepage";
    const slides = new Array();
    let slideIndex=0;


    function setTextSide(){
        const mainmenu = document.querySelector('#menu');
        const menuClick = new CustomEvent('click');
        const nameDiv = document.createElement("div");
        const descDiv =document.createElement("div");
        const buttonsDiv = document.createElement("div");
        const name1 = document.createElement("p");
        const name2 = document.createElement("p");
        const description = document.createElement("p");
        const menuBtn = document.createElement("BUTTON");
        const bookBtn = document.createElement("BUTTON");

        menuBtn.addEventListener('click',()=>{
            mainmenu.dispatchEvent(menuClick);
        })
        nameDiv.id = "hp-name";
        descDiv.id="hp-desc";
        buttonsDiv.id="hp-btns";
        name1.id="name-one";
        name2.id="name-two";

        name1.innerText="Glonojad";
        name2.innerText="Fish"
        nameDiv.appendChild(name1);
        nameDiv.appendChild(name2);

        description.innerText="The Ocean has its silent caves Deep, quiet, and alone Though there be fury on the waves,";
        descDiv.appendChild(description);

        menuBtn.innerText="Menu";
        bookBtn.innerText="Make Reservation";
        buttonsDiv.appendChild(menuBtn);
        buttonsDiv.appendChild(bookBtn);



        text_side.appendChild(nameDiv);
        text_side.appendChild(descDiv);
        text_side.appendChild(buttonsDiv);


        
    }
    function setImageSide(){
        

        const image1= document.createElement("img");
        const image2 =document.createElement("img");
        const image3 = document.createElement("img");
        const image4 = document.createElement("img");


        image1.src=food1;
        image2.src=food2;
        image3.src=food3;
        image4.src=food4;
        


        image1.classList.add("food-images");
        image2.classList.add("food-images");
        image3.classList.add("food-images");
        image4.classList.add("food-images");


        image1.classList.add("fade-left");
        image2.classList.add("fade-left");
        image3.classList.add("fade-left");
        image4.classList.add("fade-left");

        image_side.appendChild(image1);
        image_side.appendChild(image2);
        image_side.appendChild(image3);
        image_side.appendChild(image4);
        slides.push(image1);
        slides.push(image2);
        slides.push(image3);
        slides.push(image4);
        console.log(slides);
        
    }
    function slideShow(){
        slides.forEach(slide =>{
            slide.style.display="none";
        });
        slideIndex++;
        if(slideIndex > slides.length){
            slideIndex =1
        }
        slides[slideIndex-1].style.display="block";
        setTimeout(slideShow,4000);

    }
    

    setTextSide();
    setImageSide();
    slideShow();
    homepage.appendChild(text_side);
    homepage.appendChild(image_side);
    
    parent.appendChild(homepage);
    
}
export{createHomepage}