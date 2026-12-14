import { autoBind } from "../decorators/autoBind.js";
import { ProjectRules } from "../store/ProjectRules.js";
import { projectState } from "../store/ProjectState.js";
import { projectStatus } from "../utils/projectStatus.js";
import { Base } from "./Base.js";
import { Project } from "./Project.js";
export class ProjectsList extends Base {
    _status;
    constructor(_status) {
        super("project-list", "app", `${_status}-projects`, false);
        this._status = _status;
        this.renderProjectList();
        // * when refresh page get all projects from localStorage and show in the dom
        if (JSON.parse(localStorage.getItem("projects"))) {
            const localStorageProjects = JSON.parse(localStorage.getItem("projects"));
            this._showProjectInDom(localStorageProjects);
        }
        projectState.pushListner((projects) => {
            this._showProjectInDom(projects);
        });
        this._runDragging();
    }
    /**
     * @desc render projects list specific own  status
     */
    renderProjectList() {
        const title = this.element.querySelector(".title");
        const list = this.element.querySelector(".projects-list");
        list.id = `${this._status}-list`;
        title.textContent = `${this._status} Projects`;
    }
    /**
     * @desc show all projects in dom after filtering
     * @param projects: ProjectRules
     */
    _showProjectInDom(projects) {
        const filterProjects = this._filterProjectsStatus(projects);
        this._renderProjects(filterProjects);
    }
    /**
     * @desc render all projects in project list
     */
    _renderProjects(projects) {
        const projectsList = document.getElementById(`${this._status}-list`);
        projectsList.innerHTML = "";
        for (const project of projects) {
            new Project(`${this._status}-list`, project);
        }
    }
    /**
     * @desc take project from state and filter that specific project Status add them in projects array to render
     * @param projects : ProjectRules[]
     * @return project after filter
     */
    _filterProjectsStatus(projects) {
        const filterProjects = projects.filter((project) => {
            if (this._status === "Intial") {
                return project.status === projectStatus.Inital;
            }
            else if (this._status === "Active") {
                return project.status === projectStatus.Active;
            }
            else if (this._status === "Finished") {
                return project.status === projectStatus.Finished;
            }
        });
        return filterProjects;
    }
    /**
     * @desc run dragging on the projects list : dragOver , drop
     */
    _runDragging() {
        this.element.addEventListener("dragover", this._handleDragOver);
        this.element.addEventListener("drop", this._handleDrop);
    }
    /**
     * @desc  prevent default behavior beacuase i want to drop project
     */
    @autoBind
    _handleDragOver(e) {
        e.preventDefault();
    }
    @autoBind
    _handleDrop(e) {
        const projectId = e.dataTransfer.getData("text/plain");
        const newStatus = (this.element.id === "Intial-projects" && projectStatus.Inital) ||
            (this.element.id === "Active-projects" && projectStatus.Active) ||
            (this.element.id === "Finished-projects" && projectStatus.Finished);
        projectState.changeProjectStatus(projectId, newStatus);
    }
}
//# sourceMappingURL=ProjectsList.js.map