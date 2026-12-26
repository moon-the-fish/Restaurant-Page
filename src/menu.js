function createMenuPage(){
    const parent = document.getElementById("content");
    const menuPage = document.createElement("div");
    const image_side = document.createElement("div");
    const text_side = document.createElement("div");
    image_side.id = "menu-image";
    text_side.id="menut-text";
    menuPage.id="menupage";

    function setTextSide(){
        text_side.textContent="You watched the whole thing like a creep"
    }
    function setImageSide(){
        image_side.textContent="I heard your hearts dancing"
    }
    setImageSide();
    setTextSide();
    menuPage.appendChild(image_side);
    menuPage.appendChild(text_side);
    parent.appendChild(menuPage);
    
}
export{createMenuPage}