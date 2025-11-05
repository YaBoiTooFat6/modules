export function kolorujAkapity() {
  const akapity = document.querySelectorAll("#akapity p");
  akapity.forEach(p => {
    p.style.backgroundColor = "lightgreen";
  });
}
