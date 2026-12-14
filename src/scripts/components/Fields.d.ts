import { Base } from "./Base.js";
export declare class Fields extends Base<HTMLFormElement> {
    constructor();
    private _addProject;
    /**
     * @desc handle add projects
     */
    private _handleAddProject;
    /**
     * @desc get project inputs
     * @returns inputs [title , desc] : HTMLInputsElement[]
     */
    private _targetInputs;
    /**
     * @desc get  inputs values
     * @param1 titleInput : HTMLInputElement
     * @param2 descInput : HTMLInputElement
     * @returns values [title , desc] : string[]
     */
    private _getInputsValues;
    /**
     * @desc make validation
     * @param1 titleValue :string
     * @param2 descValue :string
     * @returns true ? inputs is valid : inputs not valid show error message
     */
    private _validateInputsValues;
    /**
     * @desc clear inputs values
     * @param1 title input : HTMLInputElement
     * @param2 descraption input : HTMLInputElement
     */
    private _clearInputsValues;
}
//# sourceMappingURL=Fields.d.ts.map