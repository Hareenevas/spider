document.getElementById("registerForm")
.addEventListener("submit",function(e){

e.preventDefault();

const selectedHero =
document.querySelector(
'input[name="hero"]:checked'
).value;

document
.querySelector(".web-animation")
.classList.add("web-active");

setTimeout(()=>{

window.location.href=
"characters/"+selectedHero+".html";

},2000);

});