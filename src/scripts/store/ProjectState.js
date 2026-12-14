import { projectStatus } from "../utils/projectStatus.js";
import { ListnerType } from "./ListnerType.js";
import { ProjectRules } from "./ProjectRules.js";
class ProjectState {
    static _instance;
    _listners = [];
    _projects = [];
    _localStorageProjects = localStorage.getItem("projects")
        ? JSON.parse(localStorage.getItem("projects"))
        : [];
    constructor() {
        // * when refresh page send localStorage Projects to projects state
        this._projects = this._localStorageProjects;
    }
    /**
     * @desc create singleton instance
     *
     */
    static getInstance() {
        if (!this._instance) {
            this._instance = new ProjectState();
            return new ProjectState();
        }
        return this._instance;
    }
    /**
     * @desc create new  project
     * @param1 projectTitle : string
     * @param2 projectDesc : string
     */
    createProject(title, desc) {
        const newProject = new ProjectRules(Math.random().toString(), title, desc, projectStatus.Inital);
        this._projects.push(newProject);
        this._runListners();
        localStorage.setItem("projects", JSON.stringify(this._projects));
    }
    /**
     @desc delete project from state and local storage into project id
     @param projectId : string
    * */
    deleteProject(projectId) {
        const projectsAfterDelete = this._projects.filter((project) => {
            return project.id !== projectId;
        });
        this._projects = projectsAfterDelete;
        this._runListners();
        localStorage.setItem("projects", JSON.stringify(this._projects));
    }
    changeProjectStatus(projectId, newStatus) {
        const project = this._projects.find((p) => p.id === projectId);
        if (project && project.status !== newStatus) {
            project.status = newStatus ? newStatus : project.status;
            this._runListners();
            localStorage.setItem("projects", JSON.stringify(this._projects)); // * add all projects in local storage
        }
    }
    /**
     * @des pushhing listners in array
     * @param listner : function
     */
    pushListner(listner) {
        this._listners.push(listner);
    }
    /**
     * @desc Run all lisners function and pass projects into them
     */
    _runListners() {
        for (const listner of this._listners) {
            listner([...this._projects]);
        }
    }
}
export const projectState = ProjectState.getInstance();
//# sourceMappingURL=ProjectState.js.map