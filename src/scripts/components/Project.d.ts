import { ProjectRules } from "../store/ProjectRules.js";
import { Base } from "./Base.js";
export declare class Project extends Base<HTMLDivElement> {
    private _project;
    constructor(projectsListId: string, project: ProjectRules);
    /**
     * @desc render project
     */
    private _renderProject;
    /**
     *  @desc delete project after click in delete button
     */
    private _deleteProject;
    /**
     *  @desc delete handler check user cofirm delete ? get function to delet this project
     */
    private _handleDeleteProject;
    /**
     * @desc run dragging on the project : dragStart , dragEnd
     */
    private _runDragging;
    /**
     * @desc when start drag set data in dataTransfer text/plain and project id
     * @param e Drag event
     */
    private _handleDragStart;
    private _handleDragEnd;
}
//# sourceMappingURL=Project.d.ts.map