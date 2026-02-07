const input = document.querySelectorAll("input");
const span = document.querySelector("span");
const btn = document.querySelector("button");

btn.addEventListener("click", function () {
  const input1 = Number(input[0].value);
  const input2 = Number(input[1].value);

  if (input1 > input2) {
    span.textContent = ">";
  } else if (input1 < input2) {
    span.textContent = "<";
  } else {
    span.textContent = "=";
  }
});
