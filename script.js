const form = document.getElementById('signup-form');
const nascimentoInput = document.getElementById('nascimento');
const cpfInput = document.getElementById('cpf');
const emailInput = document.getElementById('email');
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

function formatarData(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 8);

  if (numeros.length <= 2) return numeros;
  if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;

  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
}

function validarDataNascimento() {
  const valor = nascimentoInput.value.trim();

  if (valor === '') {
    mostrarErro(nascimentoInput, 'A data de nascimento é obrigatória.');
    return false;
  }

  if (/[a-zA-Z]/.test(valor)) {
    mostrarErro(nascimentoInput, 'A data de nascimento não pode conter letras.');
    return false;
  }

  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(valor)) {
    mostrarErro(nascimentoInput, 'Informe a data completa no formato dd/mm/aaaa.');
    return false;
  }

  const [dia, mes, ano] = valor.split('/').map(Number);

  const dataInformada = new Date(ano, mes - 1, dia);
  dataInformada.setFullYear(ano);
  dataInformada.setHours(0, 0, 0, 0);

  const dataExiste =
    ano >= 1900 &&
    dataInformada.getFullYear() === ano &&
    dataInformada.getMonth() === mes - 1 &&
    dataInformada.getDate() === dia;

  if (!dataExiste) {
    mostrarErro(nascimentoInput, 'Informe uma data válida no calendário.');
    return false;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (dataInformada > hoje) {
    mostrarErro(nascimentoInput, 'A data de nascimento não pode estar no futuro.');
    return false;
  }

  limparErro(nascimentoInput);
  return true;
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

function validarEmail() {
  const valor = emailInput.value.trim();

  if (valor === '') {
    mostrarErro(emailInput, 'O e-mail é obrigatório.');
    return false;
  }

  const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor) && !/\.\./.test(valor);

  if (!formatoValido) {
    mostrarErro(emailInput, 'Informe um e-mail válido (exemplo: nome@email.com).');
    return false;
  }

  limparErro(emailInput);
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
      'Informe um telefone válido com DDD + número (10 ou 11 dígitos).'
    );
    return false;
  }

  limparErro(telefoneInput);
  return true;
}

nascimentoInput.addEventListener('input', () => {
  nascimentoInput.value = formatarData(nascimentoInput.value);

  if (nascimentoInput.classList.contains('is-invalid')) {
    validarDataNascimento();
  }
});

nascimentoInput.addEventListener('blur', validarDataNascimento);

cpfInput.addEventListener('input', () => {
  cpfInput.value = formatarCPF(cpfInput.value);

  if (cpfInput.classList.contains('is-invalid')) {
    validarCPF();
  }
});

cpfInput.addEventListener('blur', validarCPF);

emailInput.addEventListener('input', () => {
  if (emailInput.classList.contains('is-invalid')) {
    validarEmail();
  }
});

emailInput.addEventListener('blur', validarEmail);

telefoneInput.addEventListener('input', () => {
  telefoneInput.value = formatarTelefone(telefoneInput.value);

  if (telefoneInput.classList.contains('is-invalid')) {
    validarTelefone();
  }
});

telefoneInput.addEventListener('blur', validarTelefone);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const nascimentoValido = validarDataNascimento();
  const cpfValido = validarCPF();
  const emailValido = validarEmail();
  const telefoneValido = validarTelefone();

  if (!nascimentoValido) {
    nascimentoInput.focus();
    return;
  }

  if (!cpfValido) {
    cpfInput.focus();
    return;
  }

  if (!emailValido) {
    emailInput.focus();
    return;
  }

  if (!telefoneValido) {
    telefoneInput.focus();
    return;
  }

  console.log('Dados válidos:', {
    nascimento: nascimentoInput.value,
    cpf: cpfInput.value,
    email: emailInput.value.trim(),
    telefone: telefoneInput.value,
  });
});

form.addEventListener('reset', () => {
  limparErro(nascimentoInput);
  limparErro(cpfInput);
  limparErro(emailInput);
  limparErro(telefoneInput);
});