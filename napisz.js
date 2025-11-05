export function napiszWTekstAkapitow() {
  const akapity = document.getElementsByTagName("p");
  for (let p of akapity) {
    p.textContent = "lorem ipsum lorem ipsum hhhhhhhhhhh";
  }
}
