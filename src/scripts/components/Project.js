import { autoBind } from "../decorators/autoBind.js";
import { ProjectRules } from "../store/ProjectRules.js";
import { projectState } from "../store/ProjectState.js";
import { Base } from "./Base.js";
export class Project extends Base {
    _project;
    constructor(projectsListId, project) {
        super("project-item", projectsListId, project.id, false);
        this._project = project;
        this._renderProject();
        this._deleteProject();
        this._runDragging();
    }
    /**
     * @desc render project
     */
    _renderProject() {
        const title = this.element.querySelector(".project_title");
        const desc = this.element.querySelector(".project_desc");
        title.textContent = this._project.title;
        desc.textContent = this._project.desc;
    }
    /**
     *  @desc delete project after click in delete button
     */
    _deleteProject() {
        const deleteButton = this.element.querySelector(".delete");
        deleteButton.addEventListener("click", this._handleDeleteProject);
    }
    /**
     *  @desc delete handler check user cofirm delete ? get function to delet this project
     */
    @autoBind
    _handleDeleteProject() {
        if (confirm("Are you sure you want to delete this project?")) {
            projectState.deleteProject(this._project.id);
        }
        return;
    }
    /**
     * @desc run dragging on the project : dragStart , dragEnd
     */
    _runDragging() {
        this.element.addEventListener("dragstart", this._handleDragStart);
        this.element.addEventListener("dragend", this._handleDragEnd);
    }
    /**
     * @desc when start drag set data in dataTransfer text/plain and project id
     * @param e Drag event
     */
    @autoBind
    _handleDragStart(e) {
        this.element.style.opacity = ".6";
        e.dataTransfer.setData("text/plain", this._project.id);
        e.dataTransfer.effectAllowed = "move";
    }
    @autoBind
    _handleDragEnd() {
        this.element.style.opacity = "1";
    }
}
//# sourceMappingURL=Project.js.map