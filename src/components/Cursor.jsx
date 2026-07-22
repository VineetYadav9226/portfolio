import { useEffect } from "react";

function Cursor() {

useEffect(() => {

const cursor =
document.querySelector(".cursor");

const move = (e) => {

cursor.style.left =
e.clientX + "px";

cursor.style.top =
e.clientY + "px";
};

window.addEventListener(
"mousemove",
move
);

}, []);

return <div className="cursor"></div>;
}

export default Cursor;