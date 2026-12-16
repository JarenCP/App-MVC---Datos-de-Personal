export class PersonalView {
  constructor() {
    this.form = document.getElementById("personalForm");
    this.btnLimpiar = document.getElementById("btnLimpiar");
    this.btnExportar = document.getElementById("btnExportar");
    this.inputImportar = document.getElementById("inputImportar");
    this.tbody = document.getElementById("tablaPersonalBody");
    this.contador = document.getElementById("contadorRegistros");
    this.mensajeEstado = document.getElementById("mensajeEstado");

    this.inputs = {
      cedula: document.getElementById("cedula"),
      ciudad: document.getElementById("ciudad"),
      telefono: document.getElementById("telefono"),
      sexo: document.getElementById("sexo"),
      email: document.getElementById("email"),
      fechanac: document.getElementById("fechanac"),
      salario: document.getElementById("salario"),
      profesion: document.getElementById("profesion")
    };
  }

  obtenerDatosFormulario() {
    return {
      cedula: this.inputs.cedula.value,
      ciudad: this.inputs.ciudad.value,
      telefono: this.inputs.telefono.value,
      sexo: this.inputs.sexo.value,
      email: this.inputs.email.value,
      fechanac: this.inputs.fechanac.value,
      salario: this.inputs.salario.value,
      profesion: this.inputs.profesion.value
    };
  }

  limpiarFormulario() {
    this.form.reset();
    this.inputs.cedula.focus();
  }

  mostrarMensaje(texto, tipo = "exito") {
    this.mensajeEstado.textContent = texto;
    this.mensajeEstado.className = `mensaje-estado ${tipo}`;
  }

  renderizarTabla(registros, onEliminar) {
    this.tbody.innerHTML = "";
    const total = registros.length;
    this.contador.textContent = `${total} ${total === 1 ? "registro" : "registros"}`;

    if (total === 0) {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="10" class="empty-row">No hay registros guardados.</td>`;
      this.tbody.appendChild(tr);
      return;
    }

    registros.forEach((persona, index) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${this._escapar(persona.cedula)}</td>
        <td>${this._escapar(persona.ciudad)}</td>
        <td>${this._escapar(persona.telefono)}</td>
        <td>${this._escapar(persona.sexo)}</td>
        <td>${this._escapar(persona.email)}</td>
        <td>${this._escapar(persona.fechanac)}</td>
        <td>$${this._escapar(persona.salario)}</td>
        <td>${this._escapar(persona.profesion)}</td>
        <td>
          <button type="button" class="btn btn-danger" data-id="${persona.id}">Eliminar</button>
        </td>
      `;

      tr.querySelector("button[data-id]").addEventListener("click", () => onEliminar(persona.id));
      this.tbody.appendChild(tr);
    });
  }

  descargarArchivoJSON(contenidoJSON, nombreArchivo = "datos_personal.json") {
    const blob = new Blob([contenidoJSON], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombreArchivo;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    URL.revokeObjectURL(url);
  }

  _escapar(valor) {
    const div = document.createElement("div");
    div.textContent = String(valor ?? "");
    return div.innerHTML;
  }
}
