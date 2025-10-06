let seleccion = {
  fase1: '',
  fase2: '',
  fase3: ''
};

let liquidoColor = '';
let liquidoAltura = 0;

function manejarSeleccion(fase, valor, botones) {
  seleccion[fase] = valor;
  botones.forEach(btn => btn.classList.remove('selected'));
  const boton = [...botones].find(b => b.dataset.value === valor);
  if (boton) boton.classList.add('selected');
}

function crearBurbuja() {
  const burbujas = document.getElementById('burbujas');
  const burbuja = document.createElement('div');
  burbuja.classList.add('burbuja');
  burbuja.style.left = `${Math.random() * 100}%`;
  burbujas.appendChild(burbuja);

  setTimeout(() => {
    burbuja.remove();
  }, 2000);
}

document.querySelectorAll('#fase1 button').forEach(button => {
  button.addEventListener('click', () => {
    manejarSeleccion('fase1', button.dataset.value, document.querySelectorAll('#fase1 button'));

    // Definir color base
    switch (button.dataset.value) {
      case 'agua':
        liquidoColor = '#a67c52'; break;
      case 'tinta':
        liquidoColor = '#000000'; break;
      case 'fluorescente':
        liquidoColor = 'orange'; break;
    }

    liquidoAltura = 30;
    actualizarLlenado();
  });
});

document.querySelectorAll('#fase2 button').forEach(button => {
  button.addEventListener('click', () => {
    manejarSeleccion('fase2', button.dataset.value, document.querySelectorAll('#fase2 button'));
    if (liquidoAltura < 60) {
      liquidoAltura += 20;
      actualizarLlenado();
    }
  });
});

document.querySelectorAll('#fase3 button').forEach(button => {
  button.addEventListener('click', () => {
    manejarSeleccion('fase3', button.dataset.value, document.querySelectorAll('#fase3 button'));
  });
});

document.getElementById('crear').addEventListener('click', () => {
  const { fase1, fase2, fase3 } = seleccion;
  const resultadoDiv = document.getElementById('resultado');

  resultadoDiv.textContent = '';
  if (fase3 === 'soplar') {
    for (let i = 0; i < 10; i++) {
      setTimeout(crearBurbuja, i * 150);
    }
  }

  // Resultado lógico
  let mensaje = '';
  if (fase1 === 'fluorescente' && fase2 === 'algodon' && fase3 === 'soplar') {
    mensaje = '🍊 Has creado Fanta';
  } else if (fase1 === 'tinta' && fase2 === 'caramelos' && fase3 === 'soplar') {
    mensaje = '🥤 Has creado Coca-Cola\n👉 La palabra secreta es espero';
  } else if (fase1 === 'agua' && fase2 === 'hoja' && fase3 === 'remover') {
    mensaje = '🍵 Has creado Nestea';
  } else {
    mensaje = '❌ Error: mezcla fallida';
  }

  setTimeout(() => {
    resultadoDiv.textContent = mensaje;
  }, 1000);
});

function actualizarLlenado() {
  const liquidoDiv = document.getElementById('liquido');
  liquidoDiv.style.backgroundColor = liquidoColor;
  liquidoDiv.style.height = `${liquidoAltura}%`;
}