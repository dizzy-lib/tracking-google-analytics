'use client';

import { TrackManager } from "@/lib/google-analytics/application/TrackManager";
import { TrackPageInfo } from "@/lib/google-analytics/domain/TrackPageInfo";
import { useEffect } from "react";

const trackManagerInstance = TrackManager.instance;

export interface RegisterPageDataProps extends TrackPageInfo { };

const RegisterPageData: React.FC<RegisterPageDataProps> = ({ module, segment, trackData }) => {
    useEffect(() => {
        // Agrega los datos de la página a la instancia
        trackManagerInstance.pageInfo = {
            module,
            segment,
            trackData
        }
    }, [])

    return null;
}

export default RegisterPageData;