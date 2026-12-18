import type { CardData } from "../utils/Types.js";

export interface SectionConfig<T> {
    items: T[];
    renderer: (item: T) => void;
}

export class Section<T> {
    private items: T[];
    private renderer: (item:T)=> void;
    private containerSelector: string;

    constructor(config: SectionConfig<T>, containerSelector: string){
        this.items = config.items;
        this.renderer = config.renderer;
        this.containerSelector = containerSelector;
    }

    public renderItems(): void{
        this.items.forEach((item: T) => {
            this.renderer(item);
        });
    }

    public addItem(element: HTMLElement): void{
        const container = document.querySelector<HTMLElement>(this.containerSelector);

        if (container){
        container.append(element);
        }
    }
}