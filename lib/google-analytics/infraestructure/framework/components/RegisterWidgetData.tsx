'use client';

import { TrackManager } from "@/lib/google-analytics/application/TrackManager";
import { useEffect, useRef } from "react";
import { TrackWidgetProps } from "./TrackWidget";

export interface RegisterWidgetDataProps extends TrackWidgetProps { }

const trackManagerInstance = TrackManager.instance;

const RegisterWidgetData: React.FC<RegisterWidgetDataProps> = ({ name, id, trackData = {} }) => {
    const widgetRef = useRef<Element | null>(null);

    useEffect(() => {
        const widgetQuery = document.querySelector(`[data-widget-id=${id}]`);

        if (!widgetQuery) {
            console.log('[warn] no se ha encontrado el widget id: ', id);
        }

        widgetRef.current = widgetQuery
    }, [])

    // Registra la data del widget dentro de la instancia de tracker manager
    useEffect(() => {
        trackManagerInstance.registerWidget({
            id: id,
            _ref: widgetRef.current,
            data: trackData,
            name: name
        })

        console.log(trackManagerInstance)
    }, [])

    return null;
}

export default RegisterWidgetData;