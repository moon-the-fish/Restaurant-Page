function createAboutPage(){
    const parent = document.getElementById("content");
    const aboutPage = document.createElement("div");
    const image_side = document.createElement("div");
    const text_side = document.createElement("div");
    image_side.id = "about-image";
    text_side.id="about-text";
    aboutPage.id="aboutpage";

    function setTextSide(){
        text_side.textContent="Iabout mee shabooiiii"
    }
    function setImageSide(){
        image_side.textContent="hehehe"
    }
    setImageSide();
    setTextSide();
    aboutPage.appendChild(image_side);
    aboutPage.appendChild(text_side);
    parent.appendChild(aboutPage);
    
}
export{createAboutPage}