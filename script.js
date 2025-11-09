
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('btn-toggle-experiencia');
  const contenido = document.getElementById('contenido-experiencia');

  btn.addEventListener('click', () => {
    if (contenido.classList.contains('oculto')) {
      contenido.classList.remove('oculto');
      btn.textContent = 'Ocultar';
    } else {
      contenido.classList.add('oculto');
      btn.textContent = 'Mostrar';
    }
  });
});

// Resalta al pasar el mouse
function resaltar(elemento) {
  elemento.classList.add('resaltado');
}

// Quita el resaltado al quitar el mouse
function quitarResalte(elemento) {
  elemento.classList.remove('resaltado');
}
