let input = document.getElementById("in_put2");
let ClickableBtn = document.querySelectorAll("button");

let result = "";
let numbers = Array.from(ClickableBtn);

numbers.forEach((ClickableBtn) => {
  ClickableBtn.addEventListener("click", (prints) => {
    if (prints.target.innerHTML == "=") {
      result = eval(result);
      input.value = result;
    } else if (prints.target.innerHTML == "AC") {
      result = "";
      input.value = result;
    } else if (prints.target.innerHTML == "DEL") {
      result = result.substring(0, result.length - 1);
      input.value = result;
    } else {
      result += prints.target.innerHTML;
      input.value = result;
    }
  });
});
