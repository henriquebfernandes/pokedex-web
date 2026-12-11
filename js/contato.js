const formulario = document.getElementById('form-contato');
const sucesso = document.getElementById('sucesso');

// Regra de validação de cada campo (pelo atributo name).
const regras = {
  nome: (valor) => valor.length >= 3,
  email: (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor),
  sugestao: (valor) => valor.trim().length > 0,
};

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  sucesso.classList.add('d-none');

  let valido = true;
  for (const [campo, regra] of Object.entries(regras)) {
    const entrada = formulario.elements[campo];
    const ok = regra(entrada.value.trim());
    entrada.classList.toggle('is-invalid', !ok);
    if (!ok) valido = false;
  }

  if (valido) {
    formulario.reset();
    sucesso.classList.remove('d-none');
  }
});
