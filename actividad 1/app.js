const display = document.getElementById('display');
let currentInput = '0';
let previousInput = null;
let operator = null;
let resetDisplay = false;

const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const number = btn.dataset.number;
    const action = btn.dataset.action;

    if(number !== undefined){
      inputNumber(number);
    } else if(action){
      handleAction(action);
    }
  });
});

function inputNumber(num){
  if(resetDisplay){
    currentInput = '0';
    resetDisplay = false;
  }
  if(num === '.' && currentInput.includes('.')) return;
  currentInput = currentInput === '0' ? num : currentInput + num;
  updateDisplay();
}

function handleAction(action){
  switch(action){
    case 'clear':
      currentInput = '0';
      previousInput = null;
      operator = null;
      break;
    case 'percent':
      currentInput = (parseFloat(currentInput)/100).toString();
      break;
    case 'add':
    case 'subtract':
    case 'multiply':
    case 'divide':
      if(previousInput !== null && !resetDisplay){
        calculate();
      }
      operator = action;
      previousInput = currentInput;
      resetDisplay = true;
      break;
    case 'equals':
      calculate();
      operator = null;
      previousInput = null;
      resetDisplay = true;
      break;
  }
  updateDisplay();
}

function calculate(){
  let result = 0;
  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);
  if(isNaN(prev) || isNaN(curr)) return;

  switch(operator){
    case 'add': result = prev + curr; break;
    case 'subtract': result = prev - curr; break;
    case 'multiply': result = prev * curr; break;
    case 'divide': result = prev / curr; break;
  }
  currentInput = result.toString();
}

function updateDisplay(){
  display.textContent = currentInput;
}
