export class PersonalController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }

  init() {
    this._actualizarVista();
    this._enlazarEventos();
  }

  _enlazarEventos() {
    this.view.form.addEventListener("submit", (event) => {
      event.preventDefault();
      this._guardar();
    });

    this.view.btnLimpiar.addEventListener("click", () => {
      this.view.limpiarFormulario();
      this.view.mostrarMensaje("", "exito");
    });

    this.view.btnExportar.addEventListener("click", () => {
      this._exportar();
    });

    this.view.inputImportar.addEventListener("change", (event) => {
      const archivo = event.target.files?.[0];
      if (archivo) {
        this._importar(archivo);
      }
      event.target.value = "";
    });
  }

  _validar(datos) {
    if (
      !datos.cedula.trim() ||
      !datos.ciudad.trim() ||
      !datos.telefono.trim() ||
      !datos.sexo.trim() ||
      !datos.email.trim() ||
      !datos.fechanac ||
      !datos.profesion.trim()
    ) {
      return "Completa todos los campos obligatorios.";
    }

    const cedulaRegex = /^\d{10}$/;
    if (!cedulaRegex.test(datos.cedula.trim())) {
      return "Ingresa un número de cédula válido de 10 dígitos.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(datos.email.trim())) {
      return "Ingresa un correo electrónico válido.";
    }

    const salario = Number(datos.salario);
    if (Number.isNaN(salario) || salario < 0) {
      return "Ingresa un salario válido (0 o mayor).";
    }

    return null;
  }

  _guardar() {
    const datos = this.view.obtenerDatosFormulario();
    const error = this._validar(datos);

    if (error) {
      this.view.mostrarMensaje(error, "error");
      return;
    }

    this.model.agregar(datos);
    this.view.limpiarFormulario();
    this._actualizarVista();
    this.view.mostrarMensaje("Registro guardado correctamente.", "exito");
  }

  _eliminar = (id) => {
    this.model.eliminar(id);
    this._actualizarVista();
    this.view.mostrarMensaje("Registro eliminado.", "exito");
  };

  _exportar() {
    const registros = this.model.obtenerTodos();
    if (registros.length === 0) {
      this.view.mostrarMensaje("No hay registros para exportar.", "error");
      return;
    }

    const json = this.model.exportarJSON();
    this.view.descargarArchivoJSON(json, "datos_personal.json");
    this.view.mostrarMensaje("Archivo JSON exportado correctamente.", "exito");
  }

  async _importar(archivo) {
    try {
      const texto = await archivo.text();
      const cantidad = this.model.importarDesdeJSON(texto);
      this._actualizarVista();
      this.view.mostrarMensaje(`Se importaron ${cantidad} registros desde JSON.`, "exito");
    } catch (error) {
      this.view.mostrarMensaje(error.message || "No se pudo importar el archivo JSON.", "error");
    }
  }

  _actualizarVista() {
    const registros = this.model.obtenerTodos();
    this.view.renderizarTabla(registros, this._eliminar);
  }
}
