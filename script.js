const form = document.getElementById('signup-form');
const cpfInput = document.getElementById('cpf');
const telefoneInput = document.getElementById('telefone');

function mostrarErro(input, mensagem) {
  const errorElement = document.getElementById(`${input.id}-error`);
  input.classList.add('is-invalid');
  input.setAttribute('aria-invalid', 'true');

  if (errorElement) {
    errorElement.textContent = mensagem;
    errorElement.classList.add('is-visible');
  }
}

function limparErro(input) {
  const errorElement = document.getElementById(`${input.id}-error`);
  input.classList.remove('is-invalid');
  input.removeAttribute('aria-invalid');

  if (errorElement) {
    errorElement.textContent = '';
    errorElement.classList.remove('is-visible');
  }
}

function formatarCPF(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 11);

  if (numeros.length <= 3) return numeros;
  if (numeros.length <= 6) return `${numeros.slice(0, 3)}.${numeros.slice(3)}`;
  if (numeros.length <= 9) {
    return `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(6)}`;
  }

  return `${numeros.slice(0, 3)}.${numeros.slice(3, 6)}.${numeros.slice(6, 9)}-${numeros.slice(9)}`;
}

function validarDigitosCPF(cpf) {
  
  if (/^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }
  let primeiroDigito = (soma * 10) % 11;
  if (primeiroDigito === 10) primeiroDigito = 0;

  if (primeiroDigito !== Number(cpf[9])) {
    return false;
  }

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }
  let segundoDigito = (soma * 10) % 11;
  if (segundoDigito === 10) segundoDigito = 0;

  return segundoDigito === Number(cpf[10]);
}

function validarCPF() {
  const valor = cpfInput.value.trim();

  if (valor === '') {
    mostrarErro(cpfInput, 'O CPF é obrigatório.');
    return false;
  }

  if (/[a-zA-Z]/.test(valor)) {
    mostrarErro(cpfInput, 'O CPF não pode conter letras.');
    return false;
  }

  const apenasNumeros = valor.replace(/\D/g, '');

  if (apenasNumeros.length !== 11) {
    mostrarErro(cpfInput, 'Informe um CPF completo com 11 dígitos.');
    return false;
  }

  if (!validarDigitosCPF(apenasNumeros)) {
    mostrarErro(cpfInput, 'Informe um CPF válido.');
    return false;
  }

  limparErro(cpfInput);
  return true;
}
function formatarTelefone(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 11);

  if (numeros.length === 0) return '';
  if (numeros.length <= 2) return `(${numeros}`;
  if (numeros.length <= 6) return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  if (numeros.length <= 10) {
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
  }

  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

function validarTelefone() {
  const valor = telefoneInput.value.trim();

  if (valor === '') {
    mostrarErro(telefoneInput, 'O telefone é obrigatório.');
    return false;
  }

  if (/[a-zA-Z]/.test(valor)) {
    mostrarErro(telefoneInput, 'O telefone não pode conter letras.');
    return false;
  }

  const apenasNumeros = valor.replace(/\D/g, '');

  if (apenasNumeros.length < 10 || apenasNumeros.length > 11) {
    mostrarErro(
      telefoneInput,
      'Informe um telefone válido com DDD + número.'
    );
    return false;
  }

  limparErro(telefoneInput);
  return true;
}

cpfInput.addEventListener('input', () => {
  cpfInput.value = formatarCPF(cpfInput.value);

  if (cpfInput.classList.contains('is-invalid')) {
    validarCPF();
  }
});

cpfInput.addEventListener('blur', validarCPF);

telefoneInput.addEventListener('input', () => {
  telefoneInput.value = formatarTelefone(telefoneInput.value);

  if (telefoneInput.classList.contains('is-invalid')) {
    validarTelefone();
  }
});

telefoneInput.addEventListener('blur', validarTelefone);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const cpfValido = validarCPF();
  const telefoneValido = validarTelefone();

  if (!cpfValido) {
    cpfInput.focus();
    return;
  }

  if (!telefoneValido) {
    telefoneInput.focus();
    return;
  }

  console.log('Dados válidos:', {
    cpf: cpfInput.value,
    telefone: telefoneInput.value,
  });
});

form.addEventListener('reset', () => {
  limparErro(cpfInput);
  limparErro(telefoneInput);
});