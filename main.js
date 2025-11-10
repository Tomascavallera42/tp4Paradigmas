const prompt = require("prompt-sync")();

const crearTarea = (id, titulo, descripcion = "", estado = "pendiente", dificultad = "baja", vencimiento = null) => 
  Object.freeze({
    id,
    titulo,
    descripcion,
    estado,
    dificultad,
    vencimiento,
    creacion: new Date().toLocaleString(),
    ultimaEdicion: new Date().toLocaleString()
  });

const agregarTarea = (lista, tarea) => [...lista, tarea];
const filtrarTareas = (lista, filtro) =>
  filtro === "todas" ? lista : lista.filter(t => t.estado === filtro);
const buscarTareas = (lista, clave) =>
  lista.filter(
    t =>
      t.titulo.toLowerCase().includes(clave.toLowerCase()) ||
      t.descripcion.toLowerCase().includes(clave.toLowerCase())
  );
const ordenarTareas = (lista, campo) =>
  [...lista].sort((a, b) => (a[campo] > b[campo] ? 1 : -1));
const actualizarTarea = (lista, id, nuevosDatos) =>
  lista.map(t =>
    t.id === id
      ? Object.freeze({
          ...t,
          ...nuevosDatos,
          ultimaEdicion: new Date().toLocaleString()
        })
      : t
  );
const obtenerTarea = (lista, id) => lista.find(t => t.id === id);

const mostrarDetalles = tarea => {
  console.log("\n=== DETALLES DE TAREA ===");
  console.log("Titulo:", tarea.titulo || "Sin datos");
  console.log("Descripcion:", tarea.descripcion || "Sin datos");
  console.log("Estado:", tarea.estado);
  console.log("Dificultad:", tarea.dificultad);
  console.log("Vencimiento:", tarea.vencimiento || "Sin datos");
  console.log("Creacion:", tarea.creacion);
  console.log("Ultima edicion:", tarea.ultimaEdicion);
};

const inputNuevaTarea = (idCounter) => {
  const titulo = prompt("Titulo: ");
  const descripcion = prompt("Descripcion: ");
  console.log("1. Pendiente  2. En curso  3. Terminada");
  const est = prompt("Estado: ");
  const estado = est === "2" ? "en curso" : est === "3" ? "terminada" : "pendiente";
  console.log("1. Baja  2. Media  3. Alta");
  const dif = prompt("Dificultad: ");
  const dificultad = dif === "2" ? "media" : dif === "3" ? "alta" : "baja";
  const vencimiento = prompt("Fecha de vencimiento (opcional): ");
  return crearTarea(idCounter, titulo, descripcion, estado, dificultad, vencimiento);
};

const inputEditarTarea = (tarea) => {
  const nuevoTitulo = prompt(`Nuevo titulo (${tarea.titulo}): `) || tarea.titulo;
  const nuevaDescripcion = prompt(`Nueva descripcion (${tarea.descripcion}): `) || tarea.descripcion;
  console.log("1. Pendiente  2. En curso  3. Terminada");
  const est = prompt("Nuevo estado: ");
  const nuevoEstado = est === "2" ? "en curso" : est === "3" ? "terminada" : tarea.estado;
  console.log("1. Baja  2. Media  3. Alta");
  const dif = prompt("Nueva dificultad: ");
  const nuevaDificultad = dif === "2" ? "media" : dif === "3" ? "alta" : tarea.dificultad;
  const nuevoVencimiento = prompt("Nueva fecha de vencimiento: ") || tarea.vencimiento;
  return {
    titulo: nuevoTitulo,
    descripcion: nuevaDescripcion,
    estado: nuevoEstado,
    dificultad: nuevaDificultad,
    vencimiento: nuevoVencimiento
  };
};

const verTareasMenu = (lista) => {
  console.log("\n=== VER MIS TAREAS ===");
  console.log("1. Todas");
  console.log("2. Pendientes");
  console.log("3. En curso");
  console.log("4. Terminadas");
  console.log("0. Volver");
  const opcion = prompt("Elige una opcion: ");
  if (opcion === "0") return;
  const filtro =
    opcion === "1"
      ? "todas"
      : opcion === "2"
      ? "pendiente"
      : opcion === "3"
      ? "en curso"
      : opcion === "4"
      ? "terminada"
      : "todas";
  const filtradas = filtrarTareas(lista, filtro);
  if (filtradas.length === 0) {
    console.log("No hay tareas para mostrar");
    return;
  }
  filtradas.forEach(t => console.log(`${t.id}. ${t.titulo} [${t.estado}]`));
  const id = prompt("Elige una tarea por ID (0 para volver): ");
  if (id === "0") return;
  const tarea = obtenerTarea(lista, parseInt(id));
  if (tarea) mostrarDetalles(tarea);
};

const mainMenu = () => {
  let lista = [];
  let idCounter = 1;
  while (true) {
    console.log("\n=== MENU PRINCIPAL ===");
    console.log("1. Ver Mis Tareas");
    console.log("2. Buscar una Tarea");
    console.log("3. Agregar una Tarea");
    console.log("4. Editar una Tarea");
    console.log("0. Salir");
    const opcion = prompt("Elige una opcion: ");
    if (opcion === "0") break;
    if (opcion === "1") {
      verTareasMenu(lista);
    } else if (opcion === "2") {
      const clave = prompt("Ingrese palabra clave: ");
      const resultados = buscarTareas(lista, clave);
      resultados.forEach(t => console.log(`${t.id}. ${t.titulo} [${t.estado}]`));
    } else if (opcion === "3") {
      const tarea = inputNuevaTarea(idCounter++);
      lista = agregarTarea(lista, tarea);
    } else if (opcion === "4") {
      const id = parseInt(prompt("ID de la tarea a editar: "));
      const tarea = obtenerTarea(lista, id);
      if (!tarea) {
        console.log("No existe esa tarea");
        continue;
      }
      const nuevosDatos = inputEditarTarea(tarea);
      lista = actualizarTarea(lista, id, nuevosDatos);
    }
  }
};

mainMenu();
