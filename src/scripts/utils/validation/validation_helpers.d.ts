import { validation } from "./validation_types.js";
/**
 * @desc assign pattern validation in inputs
 * @param1 titleValue : string
 * @param2 descValue: string
 * @returns [titleInputRule , descInputRule]
 * */
export declare const assignValidateInputs: (titleValue: string, descValue: string) => validation[];
/**
 * @desc handle validation errors
 * @param input : input pattern validation
 * @returns error message : string
 * */
export declare const handleValidationErrors: (inputRule: validation) => string;
//# sourceMappingURL=validation_helpers.d.ts.map