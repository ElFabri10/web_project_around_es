export interface SectionConfig<T> {
    items: T[];
    renderer: (item: T) => void;
}
export declare class Section<T> {
    private items;
    private renderer;
    private containerSelector;
    constructor(config: SectionConfig<T>, containerSelector: string);
    renderItems(): void;
    addItem(element: HTMLElement): void;
}
//# sourceMappingURL=Section.d.ts.map