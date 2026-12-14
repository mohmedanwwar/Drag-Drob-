export declare class Base<T extends HTMLElement> {
    private _templateId;
    private _hostId;
    private _elementId;
    private _postionElementStart;
    private _template;
    private _hostElement;
    element: T;
    constructor(_templateId: string, _hostId: string, _elementId: string, _postionElementStart: boolean);
    /**
     * @desc target elements : template , host
     * @param1 templateId : string
     * @param2 hostId : string
     * @returns template : HTMLTemplateElement, host : HTMLDivElement
     */
    private _targetElements;
    /**
     * @desc insert element in postion start or end
     * @param postionStart : boolean
     * */
    private _insertElement;
}
//# sourceMappingURL=Base.d.ts.map