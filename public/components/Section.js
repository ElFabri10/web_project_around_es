export class Section {
    items;
    renderer;
    containerSelector;
    constructor(config, containerSelector) {
        this.items = config.items;
        this.renderer = config.renderer;
        this.containerSelector = containerSelector;
    }
    renderItems() {
        this.items.forEach((item) => {
            this.renderer(item);
        });
    }
    addItem(element) {
        const container = document.querySelector(this.containerSelector);
        if (container) {
            container.append(element);
        }
    }
}
//# sourceMappingURL=Section.js.map