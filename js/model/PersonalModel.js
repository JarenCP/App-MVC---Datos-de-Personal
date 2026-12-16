const STORAGE_KEY = "app_mvc_personal_registros_v1";

export class PersonalModel {
  constructor() {
    this.registros = this._cargarDesdeStorage();
  }

  _cargarDesdeStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Error al cargar datos de localStorage:", error);
      return [];
    }
  }

  _guardarEnStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.registros));
  }

  obtenerTodos() {
    return [...this.registros];
  }

  agregar(datos) {
    const nuevo = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      cedula: datos.cedula.trim(),
      ciudad: datos.ciudad.trim(),
      telefono: datos.telefono.trim(),
      sexo: datos.sexo.trim(),
      email: datos.email.trim(),
      fechanac: datos.fechanac,
      salario: Number(datos.salario).toFixed(2),
      profesion: datos.profesion.trim()
    };

    this.registros.push(nuevo);
    this._guardarEnStorage();
    return nuevo;
  }

  eliminar(id) {
    this.registros = this.registros.filter((item) => item.id !== id);
    this._guardarEnStorage();
  }

  exportarJSON() {
    return JSON.stringify(this.registros, null, 2);
  }

  importarDesdeJSON(contenidoTexto) {
    const data = JSON.parse(contenidoTexto);
    if (!Array.isArray(data)) {
      throw new Error("El archivo JSON debe contener una lista de registros.");
    }

    const validados = data.map((item, idx) => {
      if (
        !item ||
        !String(item.cedula ?? "").trim() ||
        !String(item.ciudad ?? "").trim() ||
        !String(item.telefono ?? "").trim() ||
        !String(item.sexo ?? "").trim() ||
        !String(item.email ?? "").trim() ||
        !String(item.fechanac ?? "").trim() ||
        item.salario === undefined ||
        Number.isNaN(Number(item.salario)) ||
        Number(item.salario) < 0 ||
        !String(item.profesion ?? "").trim()
      ) {
        throw new Error(`Registro inválido en la posición ${idx + 1}.`);
      }

      return {
        id: Number(item.id) || Date.now() + idx,
        cedula: String(item.cedula).trim(),
        ciudad: String(item.ciudad).trim(),
        telefono: String(item.telefono).trim(),
        sexo: String(item.sexo).trim(),
        email: String(item.email).trim(),
        fechanac: String(item.fechanac).trim(),
        salario: Number(item.salario).toFixed(2),
        profesion: String(item.profesion).trim()
      };
    });

    this.registros = validados;
    this._guardarEnStorage();
    return this.registros.length;
  }
}
