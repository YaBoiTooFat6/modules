
export function dodajAkapit() {
  const div = document.getElementById("akapity");
  const p = document.createElement("p");
  p.textContent = "akapit";
  p.style.border = "1px solid black";
  p.style.padding = "5px";
  div.appendChild(p);
}