import { Base } from "./Base.js";
export declare class ProjectsList extends Base<HTMLDivElement> {
    private _status;
    constructor(_status: "Intial" | "Active" | "Finished");
    /**
     * @desc render projects list specific own  status
     */
    private renderProjectList;
    /**
     * @desc show all projects in dom after filtering
     * @param projects: ProjectRules
     */
    private _showProjectInDom;
    /**
     * @desc render all projects in project list
     */
    private _renderProjects;
    /**
     * @desc take project from state and filter that specific project Status add them in projects array to render
     * @param projects : ProjectRules[]
     * @return project after filter
     */
    private _filterProjectsStatus;
    /**
     * @desc run dragging on the projects list : dragOver , drop
     */
    private _runDragging;
    /**
     * @desc  prevent default behavior beacuase i want to drop project
     */
    private _handleDragOver;
    private _handleDrop;
}
//# sourceMappingURL=ProjectsList.d.ts.map