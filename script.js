// Datos iniciales
var empleados = [
  { nombre: "Carlos Pérez", cargo: "Administrador", edad: 35, salario: 2500 },
  { nombre: "Ana Gómez", cargo: "Secretaria", edad: 28, salario: 1800 },
  { nombre: "Luis Torres", cargo: "Ingeniero", edad: 40, salario: 3200 },
  { nombre: "María López", cargo: "Contadora", edad: 30, salario: 2200 },
  { nombre: "Pedro Sánchez", cargo: "Soporte TI", edad: 27, salario: 2000 }
];

$(document).ready(function () {
  // Inicializar DataTable
  let tabla = $('#tablaEmpleados').DataTable({
    data: empleados,
    columns: [
      { data: 'nombre' },
      { data: 'cargo' },
      { data: 'edad' },
      { 
        data: 'salario',
        render: data => "$ " + data.toLocaleString()
      },
      {
        data: null,
        orderable: false,
        render: function () {
          return `<button class="btn btn-sm btn-info btnEditar">Editar</button>`;
        }
      }
    ]
  });

  // Abrir modal al hacer clic en "Editar"
  $('#tablaEmpleados tbody').on('click', '.btnEditar', function () {
    let fila = tabla.row($(this).parents('tr')).data();
    let index = tabla.row($(this).parents('tr')).index();

    // Llenar el modal con los datos
    $('#editIndex').val(index);
    $('#editNombre').val(fila.nombre);
    $('#editCargo').val(fila.cargo);
    $('#editEdad').val(fila.edad);
    $('#editSalario').val(fila.salario);

    $('#modalEditar').modal('show');
  });

  // Guardar cambios (actualiza solo una fila)
  $('#formEditar').submit(function (e) {
    e.preventDefault();
    let index = $('#editIndex').val();
    let dataAnterior = tabla.row(index).data();

    //NO IMPORTA EL ORDEN SOLO QUE SE LLAME IGUAL A LAS COLUMNAS
    //DEBEN IR TODOS LOS DATOS DE LA COLUMNA
    let empleadoActualizado = {
      ...dataAnterior,  // copia todos los datos previos
      cargo: $('#editCargo').val(),
      nombre: $('#editNombre').val(),
      salario: parseFloat($('#editSalario').val()),
      nadaQueVer: 25

    };

    empleados[index] = empleadoActualizado;
    // Actualizar solo la fila editada
    tabla.row(index).data(empleadoActualizado).draw(false);
    $('#modalEditar').modal('hide');
  });
});
