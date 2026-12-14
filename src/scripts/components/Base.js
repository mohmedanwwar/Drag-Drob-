export class Base {
    _templateId;
    _hostId;
    _elementId;
    _postionElementStart;
    _template;
    _hostElement;
    element;
    constructor(_templateId, _hostId, _elementId, _postionElementStart) {
        this._templateId = _templateId;
        this._hostId = _hostId;
        this._elementId = _elementId;
        this._postionElementStart = _postionElementStart;
        const [template, _] = this._targetElements(this._templateId, this._hostId);
        // import template content
        const templateContent = document.importNode(template.content, true);
        // assign Element to render
        this.element = templateContent.firstElementChild;
        if (this._elementId) {
            this.element.id = this._elementId;
            this._insertElement(this._postionElementStart);
        }
    }
    /**
     * @desc target elements : template , host
     * @param1 templateId : string
     * @param2 hostId : string
     * @returns template : HTMLTemplateElement, host : HTMLDivElement
     */
    _targetElements(templateId, hostId) {
        this._template = document.getElementById(templateId);
        this._hostElement = document.getElementById(hostId);
        return [this._template, this._hostElement];
    }
    /**
     * @desc insert element in postion start or end
     * @param postionStart : boolean
     * */
    _insertElement(postionStart) {
        const isInsertStart = postionStart ? "afterbegin" : "beforeend";
        this._hostElement.insertAdjacentElement(isInsertStart, this.element);
    }
}
//# sourceMappingURL=Base.js.map