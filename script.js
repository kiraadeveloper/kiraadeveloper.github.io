const toggleTheme = document.getElementById("toggleTheme");
const btnSobre = document.getElementById("btnSobre");
const sobre = document.getElementById("sobre");

toggleTheme.onclick = () => {
document.body.classList.toggle("light");
};

btnSobre.onclick = () => {
if(sobre.style.display === "block"){
sobre.style.display = "none";
}else{
sobre.style.display = "block";
}
};

const statusText = document.getElementById("statusText");

document.addEventListener("visibilitychange", () => {
if(document.hidden){
statusText.textContent = "Ausente";
}else{
statusText.textContent = "Online agora";
}
});
