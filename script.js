// 1. grab the glass from the page

const glass = document.querySelector(".magnifying-glass");
// 2. remember where the glass is (x and y)

let x = 0;
let y = 0;
// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (event.key.includes("Arrow")){
    // b. update: change x and y

        if (event.key === "ArrowUp") {
            y -= 10
        } else if  (event.key === "ArrowDown") {
            y += 10
        } else if (event.key === "ArrowLeft") {
            x -= 10
        } else if (event.key === "ArrowRight") {
            x +=10
        };
        // c. limit: don't let them leave the desk

        if (x < 0) { x = 0 };
        if (x > 700) { x = 700 };
        if (y < 0) { y = 0 };
        if (y > 400) { y = 400 };
        
        // d. move: put the glass at the new position
        glass.style.left = x - 10 + "px";
        glass.style.top = y - 10 + "px";

        // e. check: is the glass on the website object?

       const props = document.querySelectorAll(".object");

        for (const prop of props) {
            if (x === prop.offsetLeft && y === prop.offsetTop) {
                prop.classList.add("big");
            }
        }
            
    } else {
        return
    }
};