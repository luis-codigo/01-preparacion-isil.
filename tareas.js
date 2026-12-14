//1. Creamos la lista  y cargamos lo que hay  en la momoria (si no hay nada, sera un arreglo vacio)
let misTareas = JSON.parse(localStorage.getItem("tareas_guardadas")) || [];
//2. Funcion para guardar en la memoria 
function guardarEnMemoria() {
    localStorage.setItem("tareas_guardadas", JSON.stringify(misTareas));
}
function agregarTarea() {
    let input = document.getElementById("input-tarea");
    let texto = input.value;

    if (texto === "") {
        alert("Por favor, escribe una tarea.");
        return;
    }
    //.Agregamos la tarea al Array
    misTareas.push({texto: texto, completada: false});

    //.Guardamos en la memoria del navegador
    guardarEnMemoria();

    //.Limpiamos la caja
    input.value = "";

    //.Volvemos a dibujar la lista en pantalla
    mostrarTareas();
     }
    
function mostrarTareas(tareasAMostrar = misTareas) {
    let lista = document.getElementById("lista-tareas");
    lista.innerHTML = ""; // Limpiamos la pantalla
    //OJO: Ahora recorremos el parametro "tareasMostrar"

    for (let i = 0; i < tareasAMostrar.length; i++) {
        let nuevaTarea = document.createElement("li");
        nuevaTarea.textContent = tareasAMostrar[i].texto;
    

        // --- BOTÓN ELIMINAR ---
                // --- CREAMOS EL BOTÓN ELIMINAR (Esto es lo que faltaba) ---
        let botonEliminar = document.createElement("button");
        botonEliminar.textContent = "X";
        botonEliminar.style.marginLeft = "10px";
        botonEliminar.style.backgroundColor = "red";
             botonEliminar.onclick = function() {
            // Buscamos el índice real en el array original usando el texto
            let indiceReal = misTareas.findIndex(t => t.texto === tareasAMostrar[i].texto);
            if (indiceReal !== -1) {
                misTareas.splice(indiceReal, 1);
                guardarEnMemoria();
                mostrarTareas(); // Volvemos a mostrar todo
                 
            }
            
        };

        // --- BOTÓN COMPLETAR ---
        let botonCompletar = document.createElement("button");
        botonCompletar.textContent = "✓";
        botonCompletar.style.backgroundColor = "green";
        botonCompletar.style.marginRight = "10px";
        botonCompletar.onclick = function() {
            let indiceReal = misTareas.findIndex(t => t.texto === tareasAMostrar [i].texto);
            if (indiceReal !== -1){
                misTareas[indiceReal].completada = !misTareas[indiceReal].completada;
            guardarEnMemoria();
            mostrarTareas();
             }
        };

        // --- ESTILO SI ESTÁ COMPLETADA ---
        if (tareasAMostrar[i].completada === true) {
            nuevaTarea.style.textDecoration = "line-through";
            nuevaTarea.style.color = "gray";
        }

        // --- UNIMOS TODO ---
        nuevaTarea.appendChild(botonCompletar);
        nuevaTarea.appendChild(botonEliminar);
        lista.appendChild(nuevaTarea);
    }
    actualizarResumen(); 
} 

// 🚨 Esta llave cierra el for, la de abajo cierra la función.

//conectando el boton con la funcion usando el estandar profecional
let botonAgregar = document.getElementById("btn-agregar");
botonAgregar.addEventListener("click", agregarTarea);

let btnPendientes = document.getElementById("btn-pendientes");
btnPendientes.addEventListener("click", function() {
    //1. Usamos filter para crear un nuevo array solo con la NO completadas
    let tareasPendientes = misTareas.filter(function(tarea){
        return tarea.completada === false;
    });
     // 2. Ahora dibujamos SOLO ese array filtrado en pantalla.
    // (Aquí tendríamos que adaptar tu función mostrarTareas para que acepte 
    // un array como parámetro, pero para no enredar tu código actual, 
    // hagamos una prueba en consola):
    btnPendientes.addEventListener("click", function() {
    let tareasPendientes = misTareas.filter(function(tarea) {
        return tarea.completada === false;
    });
    
    // Ahora SÍ, dibujamos el array filtrado en la pantalla
    mostrarTareas(tareasPendientes);
    let btnTodas = document.getElementById("btn-todas");
btnTodas.addEventListener("click", function() {
    mostrarTareas(); // Al no pasarle parámetros, usa el array completo (misTareas)
       
        
});
});
});
function actualizarResumen() {
    // 1. Filtramos las pendientes (las que NO están completadas)
    let pendientes = misTareas.filter(function(tarea) {
        return tarea.completada === false;
    });

    // 2. Obtenemos el total de tareas
    let total = misTareas.length;

    // 3. Actualizamos el HTML
    let resumenHTML = document.getElementById("resumen-tareas");
    resumenHTML.textContent = "📊 Tienes " + pendientes.length + " tareas pendientes de " + total + " en total.";
}