import { autoBind } from "../decorators/autoBind.js";
import { projectState } from "../store/ProjectState.js";
import { assignValidateInputs, handleValidationErrors, } from "../utils/validation/validation_helpers.js";
import { Base } from "./Base.js";
export class Fields extends Base {
    constructor() {
        super("fields", "app", "form", true);
        this._addProject();
    }
    _addProject() {
        this.element.addEventListener("submit", this._handleAddProject);
    }
    /**
     * @desc handle add projects
     */
    @autoBind
    _handleAddProject(e) {
        e.preventDefault();
        const [titleInput, descInput] = this._targetInputs();
        const [titleValue, descValue] = this._getInputsValues(titleInput, descInput);
        if (this._validateInputsValues(titleValue, descValue)) {
            projectState.createProject(titleValue, descValue);
            this._clearInputsValues(titleInput, descInput);
        }
    }
    /**
     * @desc get project inputs
     * @returns inputs [title , desc] : HTMLInputsElement[]
     */
    _targetInputs() {
        const titleInput = document.getElementById("title");
        const descInput = document.getElementById("desc");
        return [titleInput, descInput];
    }
    /**
     * @desc get  inputs values
     * @param1 titleInput : HTMLInputElement
     * @param2 descInput : HTMLInputElement
     * @returns values [title , desc] : string[]
     */
    _getInputsValues(titleInput, descInput) {
        const titleValue = titleInput.value;
        const descValue = descInput.value;
        return [titleValue, descValue];
    }
    /**
     * @desc make validation
     * @param1 titleValue :string
     * @param2 descValue :string
     * @returns true ? inputs is valid : inputs not valid show error message
     */
    _validateInputsValues(titleValue, descValue) {
        const [titleInputRule, descInputRule] = assignValidateInputs(titleValue, descValue);
        const titleErrorMsg = handleValidationErrors(titleInputRule);
        const descErrorMsg = handleValidationErrors(descInputRule);
        // target poup
        const popupContainer = document.getElementById("popup_container");
        const descPopup = document.querySelector(".desc_popup");
        if (titleErrorMsg.length) {
            popupContainer.classList.add("visible_popup");
            descPopup.textContent = titleErrorMsg;
            return false;
        }
        else if (descErrorMsg.length) {
            popupContainer.classList.add("visible_popup");
            descPopup.textContent = descErrorMsg;
            return false;
        }
        return true;
    }
    /**
     * @desc clear inputs values
     * @param1 title input : HTMLInputElement
     * @param2 descraption input : HTMLInputElement
     */
    _clearInputsValues(titleInput, descInput) {
        titleInput.value = "";
        descInput.value = "";
    }
}
//# sourceMappingURL=Fields.js.map