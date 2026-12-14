import { projectStatus } from "../utils/projectStatus.js";
import { ListnerType } from "./ListnerType.js";
declare class ProjectState {
    private static _instance;
    private _listners;
    private _projects;
    private _localStorageProjects;
    constructor();
    /**
     * @desc create singleton instance
     *
     */
    static getInstance(): ProjectState;
    /**
     * @desc create new  project
     * @param1 projectTitle : string
     * @param2 projectDesc : string
     */
    createProject(title: string, desc: string): void;
    /**
     @desc delete project from state and local storage into project id
     @param projectId : string
    * */
    deleteProject(projectId: string): void;
    changeProjectStatus(projectId: string, newStatus: projectStatus | false): void;
    /**
     * @des pushhing listners in array
     * @param listner : function
     */
    pushListner(listner: ListnerType): void;
    /**
     * @desc Run all lisners function and pass projects into them
     */
    private _runListners;
}
export declare const projectState: ProjectState;
export {};
//# sourceMappingURL=ProjectState.d.ts.map