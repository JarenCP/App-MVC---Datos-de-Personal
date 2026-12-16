import { PersonalModel } from "./model/PersonalModel.js";
import { PersonalView } from "./view/PersonalView.js";
import { PersonalController } from "./controller/PersonalController.js";

document.addEventListener("DOMContentLoaded", () => {
  const model = new PersonalModel();
  const view = new PersonalView();
  const controller = new PersonalController(model, view);
  controller.init();
});
