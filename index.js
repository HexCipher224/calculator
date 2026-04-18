let display = document.getElementById("display");
let historyBox = document.getElementById("history");

let history = [];

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    let expression = display.value;
    let result = eval(expression);

    display.value = result;

    history.push(`${expression} = ${result}`);
    updateHistory();

  } catch (error) {
    display.value = "Error";
  }
}

function updateHistory() {
  historyBox.innerHTML = "";

  history.forEach(item => {
    let p = document.createElement("p");
    p.textContent = item;
    historyBox.appendChild(p);
  });
}