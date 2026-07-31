const noob = document.getElementById("pleyar")
const button = document.getElementById("button")
const color = document.getElementById("color")

button.addEventListener("click" , function () {
 const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256); 
  const b = Math.floor(Math.random() * 256); 
  
  console.log("hello")
  pleyar.style = "red"
  color.style.backgroundColor = `rgb(${r} , ${g} , ${b})`
});

