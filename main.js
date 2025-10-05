const serviceSelect = document.getElementById('service');
const tokenSpan = document.getElementById('token');
const inputs = document.querySelectorAll('.token-input .digit');

// Autofocus while typing
inputs.forEach((input, index) => {
  input.addEventListener('input', () => {
    if (input.value.length === 1 && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !input.value && index > 0) {
      inputs[index - 1].focus();
    }
  });
});

// Generate token when user selects a service
serviceSelect.addEventListener('change', () => {
  if (serviceSelect.value === 'a' || serviceSelect.value === 'b') {
    let token = '';
    for (let i = 0; i < 6; i++) {
      token += Math.floor(Math.random() * 10); // digits 0-9
    }
    tokenSpan.textContent = token;
    inputs.forEach(input => input.value = ''); // clear previous input
  } else {
    tokenSpan.textContent = '';
    inputs.forEach(input => input.value = '');
  }
});
