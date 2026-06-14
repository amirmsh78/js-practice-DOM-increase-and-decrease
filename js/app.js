var plus = document.querySelector("#increase");
var minus = document.querySelector("#decrease");
var number = document.querySelector("#number");
function increase() {
  if (number.innerHTML < 5) {
    number.innerHTML = parseInt(number.innerHTML) + 1;
  } else {
    alert("You cannot increase the number beyond 5.");
  }
}
function decrease() {
  if (number.innerHTML > 0) {
    number.innerHTML = parseInt(number.innerHTML) - 1;
  } else {
    alert("You cannot decrease the number below 0.");
  }
}
plus.addEventListener("click", increase);
minus.addEventListener("click", decrease);
