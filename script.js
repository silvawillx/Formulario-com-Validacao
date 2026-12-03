const form = document.getElementById('signup-form');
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

telefoneInput.addEventListener('input', () => {
  telefoneInput.value = formatarTelefone(telefoneInput.value);

  if (telefoneInput.classList.contains('is-invalid')) {
    validarTelefone();
  }
});

telefoneInput.addEventListener('blur', validarTelefone);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!validarTelefone()) {
    telefoneInput.focus();
    return;
  }

  console.log('Telefone válido:', telefoneInput.value);
});

form.addEventListener('reset', () => {
  limparErro(telefoneInput);
});