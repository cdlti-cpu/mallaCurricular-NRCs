/* Edición de NRCs de cada materia */

// Para varios NRCs en una misma materia, sepáralos con comas: "I7713": ["182401", "182402"]
const nrcsPorMateria = {
  // FILA 1
  "I7713": ["215666", "215544", "215247", "215765", "215397", "215454"],
  "I7722": ["215532", "215641", "215516", "215501"],
  "I7715": ["215663", "215389", "215533"],
  "I7719": ["215647", "215895", "215383"],
  "I7721": ["215223", "215215", "215214"],
  "I7712": ["215216", "215517", "260328"],
  "I7716": ["215209", "215739", "252122"], 
  "I7717": ["215360", "215818", "265238"],

  // FILA 2
  "I7714": ["215543", "215665", "215906", "215661", "240765", "240771"],
  "I7718": ["215244", "215398", "215541", "215646"],
  "I7729": ["215391", "215898", "215390", "215236"],
  "I7727": ["215229", "215384", "215648"],
  "I7730": ["215379", "215523"],
  "I7724": ["215636", "215505"],
  "I7726": ["215210", "215744"],
  "I7739": ["215203", "215628"],

  // FILA 3
  "I7711": ["215248", "215545", "215762", "215234", "215534"],
  "I7737": ["215399", "215233", "215381", "215204"],
  "I7731": ["215654", "215535", "215756"],
  "I7723": ["215355", "240846"],
  "I7741": ["215522", "215623", "222715"],
  "I7725": ["215371", "215824", "236079"],
  "I7733": [""],  /* No existen NRCs disponibles actualmente en el ciclo 2027A */
  "I7734": ["215506", "215205"],

  // FILA 4
  "I7728": ["215249", "215766", "215546", "240787", "240789"],
  "I7743": ["215400", "215393", "215656", "215948", "215926"],
  "I7744": ["215240", "215658", "215387", "215527"],
  "I7745": ["215230", "215649", "215892"],
  "I7732": ["215524", "215509", "240805"],
  "I7735": ["215372", "215364", "251314"],
  "I7748": ["215887", "215632", "215627"],
  "I7736": ["215361", "215712", "236035"],

  // FILA 5
  "I7742": ["215404", "215250", "215241", "215903", "215232", "251872"],
  "I7720": ["215653", "223216", "223217", "223218"],
  "I7738": ["215378", "215222", "260680"],
  "I7747": ["215373", "215889", "215502"],
  "I7740": ["215365", "215797", "251336"],
  "I7749": ["215885", "215357"],

  // FILA 6
  "V2455": ["213468", "213469", "213470", "213471", "213472", "213473", "213474", "213475", "213476", "213477", "213478", "213004", "213005", "213006", "213007", "213143", "216015", "223221", "223222", "223223", "223258", "223259", "236270"],
  "I7746": ["215751", "215827", "215934"],

  // OPTATIVAS
  "I7754": ["215395", "215220"],
  "I7755": ["215521"],
  "I7758": ["215217"],
  "I7759": ["215370", "215515"],
  "I7760": ["215188"],
  "I7750": ["215385"],
  "I7751": ["215514"],
  "I7752": ["215376"],
  "I7753": ["215823"]
};

const modal = document.getElementById('modalNRC');
const modalClave = document.getElementById('modalClave');
const modalTitulo = document.getElementById('modalTitulo');
const listaNRC = document.getElementById('listaNRC');
const btnCerrarModal = document.getElementById('btnCerrarModal');

function abrirModalNRC(claveLookup, claveVisible, nombre, area = 'fbc') {
  modalClave.textContent = claveVisible || 'OPTATIVA';
  modalClave.className = `modal-clave ${area}`; // <-- Falta esta línea
  modalTitulo.textContent = nombre;
  listaNRC.innerHTML = '';

  if (claveLookup === '.') {
    listaNRC.innerHTML =
      '<li class="sin-nrc">Selecciona una de las materias en la sección <strong>Optativas</strong> de la parte inferior para consultar su NRC.</li>';
  } else {
    const nrcs = nrcsPorMateria[claveLookup] || [];

    if (nrcs.length === 0) {
      listaNRC.innerHTML = '<li class="sin-nrc">No hay NRCs registrados para esta materia.</li>';
    } else {
      nrcs.forEach((nrc) => {
        const li = document.createElement('li');

        const texto = document.createElement('span');
        texto.textContent = `NRC: ${nrc}`;

        const btnCopiar = document.createElement('button');
        btnCopiar.type = 'button';
        btnCopiar.className = 'btn-copiar';
        btnCopiar.textContent = 'Copiar';
        btnCopiar.addEventListener('click', () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(nrc);
          }
          btnCopiar.textContent = '¡Copiado!';
          btnCopiar.classList.add('copiado');
          setTimeout(() => {
            btnCopiar.textContent = 'Copiar';
            btnCopiar.classList.remove('copiado');
          }, 1500);
        });

        li.appendChild(texto);
        li.appendChild(btnCopiar);
        listaNRC.appendChild(li);
      });
    }
  }

  modal.classList.add('activo');
}

function cerrarModal() {
  modal.classList.remove('activo');
}

const areas = ['fbc', 'fbp', 'fe', 'foa'];

// Clic en todas las celdas con materia de la tabla
document.querySelectorAll('td .materia').forEach((materiaDiv) => {
  const celda = materiaDiv.closest('td');
  celda.addEventListener('click', () => {
    const clave = materiaDiv.querySelector('.clave').textContent.trim();
    const nombre = materiaDiv.querySelector('.nombre').textContent.trim();
    const claveVisible = clave === '.' ? 'OPTATIVA' : clave;
    const area = areas.find((clase) => celda.classList.contains(clase)) || 'fbc';
    abrirModalNRC(clave, claveVisible, nombre, area);
  });
});

// Clic en la lista de optativas (los <p> que tienen data-clave)
document.querySelectorAll('.leyenda-left p[data-clave]').forEach((item) => {
  item.addEventListener('click', () => {
    const claveLookup = item.dataset.clave;
    const claveVisible = item.dataset.claveVisible || claveLookup;
    abrirModalNRC(claveLookup, claveVisible, item.dataset.nombre, 'foa');
  });
});

btnCerrarModal.addEventListener('click', cerrarModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) cerrarModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') cerrarModal();
});