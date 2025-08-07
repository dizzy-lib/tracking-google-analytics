import { TrackPageInfo } from "../domain/TrackPageInfo";
import { TrackWidgetInfo } from "../domain/TrackWidgetInfo";

export interface TrackableWidget {
    [identifier: string]: WidgetTrackMeta;
}

export interface WidgetTrackMeta {
    id: string,
    name: string,
    _ref: Element | null,
    data: Record<string, any>
}

export class TrackManager {
    static #instance: TrackManager;
    private _pageInfo: TrackPageInfo = {} as TrackPageInfo;
    private _widgetInfo: TrackableWidget = {};

    private constructor() { }

    public static get instance(): TrackManager {
        if (!TrackManager.#instance) {
            TrackManager.#instance = new TrackManager();
        }

        return TrackManager.#instance;
    }

    /**
     * Obtiene la información de la página
     */
    public get pageInfo() {
        return this._pageInfo;
    }

    public set pageInfo(data: TrackPageInfo) {
        // Intenta obtener la data actual de página
        const actualPageTrackData = this.pageInfo;

        // actualiza la información de la página
        this._pageInfo = {
            ...actualPageTrackData,
            ...data
        }
    }

    public get widgetInfo() {
        return this._widgetInfo;
    }

    public registerWidget(widgetMeta: WidgetTrackMeta) {

        if (this._widgetInfo[widgetMeta.id]) {
            console.warn('[warn] hay multiples instancias de trackable widgets con el mismo id: ', widgetMeta.id);
        }

        const { _ref, data, name, id } = widgetMeta;

        const updateWidgetMetaSet = { ...this._widgetInfo };

        updateWidgetMetaSet[widgetMeta.id] = {
            id,
            name,
            _ref,
            data
        }

        this._widgetInfo = updateWidgetMetaSet;
    }

    public searchWidget(widgetId: string) {
        return this._widgetInfo[widgetId];
    }
}