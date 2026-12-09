/* Edición de NRCs y profesores de cada materia */

// Cada NRC lleva su profesor: { nrc: "215666", profesor: "Mtro. Juan Pérez" }
// Para agregar otro NRC a una materia, copia una línea { nrc: "...", profesor: "..." } y sepárala con coma.
// Si aún no tienes el nombre, deja profesor: "" y se mostrará "Profesor por asignar".


//Profesores que no se toman en cuenta
//MUÑOZ GOMEZ, LUIS ALBERTO
//
//
const nrcsPorMateria = {
  // FILA 1
  "I7713": [
    { nrc: "215666", profesor: "JOSE HUMBERTO ACEVES RAMOS" },
    { nrc: "215544", profesor: "ANA MARIA FRANCO GORDO" },
    { nrc: "215247", profesor: "CECILIA ERIKA RAMIREZ ALBA" },
    { nrc: "215765", profesor: "SUCEL MORAN ROMERO" },
    { nrc: "215397", profesor: "MIREYA ISELA RODRIGUEZ OROZCO" },
    { nrc: "215454", profesor: "GLORIA DE LEON LOPEZ" }
  ],
  "I7722": [
    { nrc: "215532", profesor: "ADALBERTO CHAVEZ VELAZQUEZ" },
    { nrc: "215641", profesor: "LOTZY BEATRIZ FONSECA CHIU" },
    { nrc: "215516", profesor: "ADALBERTO CHAVEZ VELAZQUEZ" },
    { nrc: "215501", profesor: "CESAR ARMANDO RUVALCABA MENDOZA" }
  ],
  "I7715": [
    { nrc: "215663", profesor: "ADALBERTO CHAVEZ VELAZQUEZ" },
    { nrc: "215389", profesor: "IGNACIO ROBLES RAMIREZ" },
    { nrc: "215533", profesor: "EDUARDO GONZALEZ ALVAREZ" }
  ],
  "I7719": [
    { nrc: "215647", profesor: "ANGELES DEL ROCIO MONTAÑEZ URIBE" },
    { nrc: "215895", profesor: "ELIZABETH CRISTINA HERNANDEZ HERNANDEZ" },
    { nrc: "215383", profesor: "ADRIAN VARGAS GONZALEZ" }
  ],
  "I7721": [
    { nrc: "215223", profesor: "SERGIO TORRES MATA" },
    { nrc: "215215", profesor: "CARLOS ALEJANDRO SANCHEZ RAMIREZ" },
    { nrc: "215214", profesor: "ANA MARIA FRANCO GORDO" }
  ],
  "I7712": [
    { nrc: "215216", profesor: "ELIZABETH CRISTINA HERNANDEZ HERNANDEZ" },
    { nrc: "215517", profesor: "HECTOR JOAQUIN ESCOBAR CUEVAS" },
    { nrc: "260328", profesor: "ELIZABETH CRISTINA HERNANDEZ HERNANDEZ" }
  ],
  "I7716": [
    { nrc: "215209", profesor: "PAULINA RAMIREZ RAMIREZ" },
    { nrc: "215739", profesor: "DIANA LIZETH GUTIERREZ MUÑOZ" },
    { nrc: "252122", profesor: "LUIS ANTONIO MEDELLIN SERNA" }
  ],
  "I7717": [
    { nrc: "215360", profesor: "HECTOR HUMBERTO VALENZUELA RODRIGUEZ" },
    { nrc: "215818", profesor: "ADRIAN VARGAS GONZALEZ" },
    { nrc: "265238", profesor: "ADRIAN VARGAS GONZALEZ" }
  ],

  // FILA 2
  "I7714": [
    { nrc: "215543", profesor: "ARMEL RAMOS TAPIA" },
    { nrc: "215665", profesor: "RICARDO PEREZ ZUÑIGA" },
    { nrc: "215906", profesor: "RICARDO PEREZ ZUÑIGA" },
    { nrc: "215661", profesor: "RICARDO PEREZ ZUÑIGA" },
    { nrc: "240765", profesor: "PAULO CESAR GOMEZ SANCHEZ" },
    { nrc: "240771", profesor: "JOSE ANTONIO AVIÑA MENDEZ" }
  ],
  "I7718": [
    { nrc: "215244", profesor: "GUILLERMO EMMANUEL PECH TORRES" },
    { nrc: "215398", profesor: "MARCO ANTONIO MEDINA ALATORRE" },
    { nrc: "215541", profesor: "ROSALIA IÑIGUEZ BARAJAS" },
    { nrc: "215646", profesor: "LUIS RENE DURAN HERNANDEZ" }
  ],
  "I7729": [
    { nrc: "215391", profesor: "DEISY ACOSTA HAM" },
    { nrc: "215898", profesor: "DEISY ACOSTA HAM" },
    { nrc: "215390", profesor: "LOTZY BEATRIZ FONSECA CHIU" },
    { nrc: "215236", profesor: "DEISY ACOSTA HAM" }
  ],
  "I7727": [
    { nrc: "215229", profesor: "CARLOS ALBERTO GUZMAN MONTES" },
    { nrc: "215384", profesor: "DANIEL PEREZ VILLA" },
    { nrc: "215648", profesor: "CARLOS ALEJANDRO SANCHEZ RAMIREZ" }
  ],
  "I7730": [
    { nrc: "215379", profesor: "HECTOR DAVID HERNANDEZ FERMIN" },
    { nrc: "215523", profesor: "MARCO ANTONIO MEDINA ALATORRE" }
  ],
  "I7724": [
    { nrc: "215636", profesor: "RUBEN YAÑEZ REYNA" },
    { nrc: "215505", profesor: "MIGUEL ANGEL GARCIA RAMIREZ" }
  ],
  "I7726": [
    { nrc: "215210", profesor: "CARLOS ALEJANDRO MENDOZA ALVAREZ" },
    { nrc: "215744", profesor: "DANIEL PEREZ VILLA" }
  ],
  "I7739": [
    { nrc: "215203", profesor: "CARLOS ALEJANDRO SANCHEZ RAMIREZ" },
    { nrc: "215628", profesor: "LOTZY BEATRIZ FONSECA CHIU" }
  ],

  // FILA 3
  "I7711": [
    { nrc: "215248", profesor: "SUCEL MORAN ROMERO" },
    { nrc: "215545", profesor: "ANA MARIA AYALA VARELA" },
    { nrc: "215762", profesor: "HECTOR ALEJANDRO GALVEZ LOPEZ" },
    { nrc: "215234", profesor: "SUCEL MORAN ROMERO" },
    { nrc: "215534", profesor: "ANA MARIA FRANCO GORDO" }
  ],
  "I7737": [
    { nrc: "215399", profesor: "CARLOS ROBERTO MOYA JIMENEZ" },
    { nrc: "215233", profesor: "JOSE HUMBERTO ACEVES RAMOS" },
    { nrc: "215381", profesor: "PAULO CESAR GOMEZ SANCHEZ" },
    { nrc: "215204", profesor: "JOSE MARTIN VALENCIA VILLALVAZO" }
  ],
  "I7731": [
    { nrc: "215654", profesor: "DIANA LIZETH GUTIERREZ MUÑOZ" },
    { nrc: "215535", profesor: "MARCO ANTONIO MEDINA ALATORRE" },
    { nrc: "215756", profesor: "GLORIA DE LEON LOPEZ" }
  ],
  "I7723": [
    { nrc: "215355", profesor: "ADRIAN VARGAS GONZALEZ" },
    { nrc: "240846", profesor: "ADRIAN VARGAS GONZALEZ" }
  ],
  "I7741": [
    { nrc: "215522", profesor: "CARLOS ALEJANDRO MENDOZA ALVAREZ" },
    { nrc: "215623", profesor: "HASSEM RUBEN MACIAS BRAMBILA" },
    { nrc: "222715", profesor: "FELIPE SENCION ECHAURI" }
  ],
  "I7725": [
    { nrc: "215371", profesor: "CARLOS ALBERTO GUZMAN MONTES" },
    { nrc: "215824", profesor: "IGNACIO ROBLES RAMIREZ" },
    { nrc: "236079", profesor: "LUIS ANTONIO MEDELLIN SERNA" }
  ],
  "I7733": [],  /* No existen NRCs disponibles actualmente en el ciclo 2027A */
  "I7734": [
    { nrc: "215506", profesor: "CARLOS ALEJANDRO MENDOZA ALVAREZ" },
    { nrc: "215205", profesor: "ANA ROSA RIZO RIVAS" }
  ],

  // FILA 4
  "I7728": [
    { nrc: "215249", profesor: "CARLOS ROBERTO MOYA JIMENEZ" },
    { nrc: "215766", profesor: "MAURICIO RODOLFO ARREOLA GONZALEZ" },
    { nrc: "215546", profesor: "MARIA GUADALUPE PICHARDO GOBY" },
    { nrc: "240787", profesor: "GRISELDA PEREZ TORRES" },
    { nrc: "240789", profesor: "GRISELDA PEREZ TORRES" }
  ],
  "I7743": [
    { nrc: "215400", profesor: "PATRICIA DEL ROSARIO RETAMOZA VEGA" },
    { nrc: "215393", profesor: "ANA MARIA FRANCO GORDO" },
    { nrc: "215656", profesor: "RAFAEL LLANO PEREZ" },
    { nrc: "215948", profesor: "MIREYA ISELA RODRIGUEZ OROZCO" },
    { nrc: "215926", profesor: "ARMEL RAMOS TAPIA" }
  ],
  "I7744": [
    { nrc: "215240", profesor: "LIDIA ELENA MENDOZA LOPEZ" },
    { nrc: "215658", profesor: "SUCEL MORAN ROMERO" },
    { nrc: "215387", profesor: "LIDIA ELENA MENDOZA LOPEZ" },
    { nrc: "215527", profesor: "MARIA GRACIELA SANTANA FLORES" }
  ],
  "I7745": [
    { nrc: "215230", profesor: "ANA MARIA FRANCO GORDO" },
    { nrc: "215649", profesor: "URSULA DEL PILAR GONZALEZ ROBLES" },
    { nrc: "215892", profesor: "JORGE DE JESUS FLORES ROJON" }
  ],
  "I7732": [
    { nrc: "215524", profesor: "RICARDO PEREZ ZUÑIGA" },
    { nrc: "215509", profesor: "ROSALIA IÑIGUEZ BARAJAS" },
    { nrc: "240805", profesor: "GRISELDA PEREZ TORRES" }
  ],
  "I7735": [
    { nrc: "215372", profesor: "ENRIQUE EVERARDO LARA GOMEZ" },
    { nrc: "215364", profesor: "RAFAEL LLANO PEREZ" },
    { nrc: "251314", profesor: "JOSE ANTONIO AVIÑA MENDEZ" }
  ],
  "I7748": [
    { nrc: "215887", profesor: "ANA MARIA AYALA VARELA" },
    { nrc: "215632", profesor: "URSULA DEL PILAR GONZALEZ ROBLES" },
    { nrc: "215627", profesor: "LIDIA ELENA MENDOZA LOPEZ" }
  ],
  "I7736": [
    { nrc: "215361", profesor: "CARLOS ALBERTO GUZMAN MONTES" },
    { nrc: "215712", profesor: "ROBERTO CARLOS GUTIERREZ MARIN" },
    { nrc: "236035", profesor: "ABRAHAM ISRAEL LOPEZ EGUIARTE" }
  ],

  // FILA 5
  "I7742": [
    { nrc: "215404", profesor: "BEATRIZ ADRIANA RIVERA AGUILAR" },
    { nrc: "215250", profesor: "DAVID RAMIREZ PLASCENCIA" },
    { nrc: "215241", profesor: "CECILIA ERIKA RAMIREZ ALBA" },
    { nrc: "215903", profesor: "ERNESTO MENA HERNANDEZ" },
    { nrc: "215232", profesor: "ROSA LEONOR ULLOA CAZAREZ" },
    { nrc: "251872", profesor: "RUBEN YAÑEZ REYNA" }
  ],
  "I7720": [
    { nrc: "215653", profesor: "SONNY ANGELO CASTRO YAÑEZ" },
    { nrc: "223216", profesor: "MARIA MONTSERRAT WARIO DE LA MORA" },
    { nrc: "223217", profesor: "TLALOC HERNANDEZ GUZMAN" },
    { nrc: "223218", profesor: "CINTHIA ASTRID REYES LOZANO" }
  ],
  "I7738": [
    { nrc: "215378", profesor: "SERGIO ULISES LILLINGSTON PEREZ" },
    { nrc: "215222", profesor: "RAFAEL LLANO PEREZ" },
    { nrc: "260680", profesor: "SERGIO ULISES LILLINGSTON PEREZ" }
  ],
  "I7747": [
    { nrc: "215373", profesor: "IGNACIO ROBLES RAMIREZ" },
    { nrc: "215889", profesor: "IGNACIO ROBLES RAMIREZ" },
    { nrc: "215502", profesor: "ANA MARIA AYALA VARELA" }
  ],
  "I7740": [
    { nrc: "215365", profesor: "DIANA LIZETH GUTIERREZ MUÑOZ" },
    { nrc: "215797", profesor: "DANIEL PEREZ VILLA" },
    { nrc: "251336", profesor: "EVERARDO GOMEZ BAUTISTA" }
  ],
  "I7749": [
    { nrc: "215885", profesor: "ROSALIA IÑIGUEZ BARAJAS" },
    { nrc: "215357", profesor: "ANA MARIA AYALA VARELA" }
  ],

  // FILA 6
  "V2455": [
    { nrc: "213468", profesor: "EDUARDO MENDEZ PALOS" },
    { nrc: "213469", profesor: "LUIS ANTONIO MEDELLIN SERNA" },
    { nrc: "213470", profesor: "JORGE FAUSTO HERNANDEZ ANDRADE" },
    { nrc: "213471", profesor: "JOSE RUBEN MALDONADO MERCADO" },
    { nrc: "213472", profesor: "JOSE RUBEN MALDONADO MERCADO" },
    { nrc: "213473", profesor: "ADRIANA PEÑA PEREZ NEGRON" },
    { nrc: "213474", profesor: "ALMA YOLANDA ALANIS GARCIA" },
    { nrc: "213475", profesor: "LUIS ANTONIO MEDELLIN SERNA" },
    { nrc: "213476", profesor: "JORGE DE JESUS GALVEZ RODRIGUEZ" },
    { nrc: "213477", profesor: "FERNANDO ABRAHAM FAUSTO MARTINEZ" },
    { nrc: "213478", profesor: "HUGO ABRAHAM VELEZ PEREZ" },
    { nrc: "213004", profesor: "BLANCA LORENA REYNOSO GOMEZ" },
    { nrc: "213005", profesor: "GRISELDA PEREZ TORRES" },
    { nrc: "213006", profesor: "ADRIANA PEÑA PEREZ NEGRON" },
    { nrc: "213007", profesor: "RAFAEL FRANCO SAPIEN" },
    { nrc: "213143", profesor: "RUBEN JUAN SEBASTIAN GARCIA SANCHEZ" },
    { nrc: "216015", profesor: "JORGE DANIEL RIOS ARRAÑAGA" },
    { nrc: "223221", profesor: "RAUL SNELL CASTRO" },
    { nrc: "223222", profesor: "ELSA ESTRADA GUZMAN" },
    { nrc: "223223", profesor: "PATRICIA DEL ROSARIO RETAMOZA VEGA" },
    { nrc: "223258", profesor: "BERTHA DE LA MORA GONZALEZ" },
    { nrc: "223259", profesor: "EDUARDO MENDEZ PALOS" },
    { nrc: "236270", profesor: "PATRICIA DEL ROSARIO RETAMOZA VEGA" }
  ],
  "I7746": [
    { nrc: "215751", profesor: "CARLOS DE JESUS MARTINEZ CARDOZO" },
    { nrc: "215827", profesor: "ANA MARIA AYALA VARELA" },
    { nrc: "215934", profesor: "MONSSERAT GRANILLO GARRIDO" }
  ],

  // OPTATIVAS
  "I7754": [
    { nrc: "215395", profesor: "CARLOS ALBERTO GUZMAN MONTES" },
    { nrc: "215220", profesor: "ENRIQUE EVERARDO LARA GOMEZ" }
  ],
  "I7755": [
    { nrc: "215521", profesor: "ARMEL RAMOS TAPIA" }
  ],
  "I7758": [
    { nrc: "215217", profesor: "HECTOR ALEJANDRO GALVEZ LOPEZ" }
  ],
  "I7759": [
    { nrc: "215370", profesor: "CESAR MORAN SERNA" },
    { nrc: "215515", profesor: "GLORIA DE LEON LOPEZ" }
  ],
  "I7760": [
    { nrc: "215188", profesor: "FATIMA ACEVES QUIROZ" }
  ],
  "I7750": [
    { nrc: "215385", profesor: "KARLA GUADALUPE AYALA MIRANDA" }
  ],
  "I7751": [
    { nrc: "215514", profesor: "LUIS RENE DURAN HERNANDEZ" }
  ],
  "I7752": [
    { nrc: "215376", profesor: "EDUARDO GONZALEZ ALVAREZ" }
  ],
  "I7753": [
    { nrc: "215823", profesor: "CESAR MORAN SERNA" }
  ]
};

const modal = document.getElementById('modalNRC');
const modalClave = document.getElementById('modalClave');
const modalTitulo = document.getElementById('modalTitulo');
const listaNRC = document.getElementById('listaNRC');
const btnCerrarModal = document.getElementById('btnCerrarModal');

// Acepta texto ("215666") u objeto ({ nrc, profesor }), unifica el formato y descarta NRC vacíos
function normalizarNRCs(lista) {
  return lista
    .map((item) => (typeof item === 'string' ? { nrc: item, profesor: '' } : item))
    .map((item) => ({
      nrc: String(item.nrc ?? '').trim(),
      profesor: String(item.profesor ?? '').trim()
    }))
    .filter((item) => item.nrc !== '');
}

// Crea la fila: NRC y profesor a la izquierda, botón Copiar a la derecha
function crearFilaNRC({ nrc, profesor }) {
  const li = document.createElement('li');

  const info = document.createElement('div');
  info.className = 'nrc-info';

  const lineaNRC = document.createElement('div');
  lineaNRC.className = 'nrc-linea';

  const etiqueta = document.createElement('span');
  etiqueta.className = 'nrc-etiqueta';
  etiqueta.textContent = 'NRC';

  const numero = document.createElement('span');
  numero.className = 'nrc-numero';
  numero.textContent = nrc;

  lineaNRC.appendChild(etiqueta);
  lineaNRC.appendChild(numero);

  const lineaProfesor = document.createElement('div');
  lineaProfesor.className = profesor ? 'nrc-profesor' : 'nrc-profesor sin-profesor';
  lineaProfesor.textContent = profesor || 'Profesor por asignar';
  if (profesor) lineaProfesor.title = profesor;

  info.appendChild(lineaNRC);
  info.appendChild(lineaProfesor);

  const btnCopiar = document.createElement('button');
  btnCopiar.type = 'button';
  btnCopiar.className = 'btn-copiar';
  btnCopiar.textContent = 'Copiar';
  btnCopiar.addEventListener('click', () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(nrc); // copia solo el NRC
    }
    btnCopiar.textContent = '¡Copiado!';
    btnCopiar.classList.add('copiado');
    setTimeout(() => {
      btnCopiar.textContent = 'Copiar';
      btnCopiar.classList.remove('copiado');
    }, 1500);
  });

  li.appendChild(info);
  li.appendChild(btnCopiar);
  return li;
}

function abrirModalNRC(claveLookup, claveVisible, nombre, area = 'fbc') {
  modalClave.textContent = claveVisible || 'OPTATIVA';
  modalClave.className = `modal-clave ${area}`;
  modalTitulo.textContent = nombre;
  listaNRC.innerHTML = '';

  if (claveLookup === '.') {
    listaNRC.innerHTML =
      '<li class="sin-nrc">Selecciona una de las materias en la sección <strong>Optativas</strong> de la parte inferior para consultar su NRC.</li>';
  } else {
    const nrcs = normalizarNRCs(nrcsPorMateria[claveLookup] || []);

    if (nrcs.length === 0) {
      listaNRC.innerHTML = '<li class="sin-nrc">No hay NRCs registrados para esta materia.</li>';
    } else {
      nrcs.forEach((item) => listaNRC.appendChild(crearFilaNRC(item)));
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