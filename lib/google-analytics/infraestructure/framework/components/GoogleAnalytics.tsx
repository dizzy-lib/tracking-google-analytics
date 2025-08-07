
'use client';

import { GA4RepositoryImplementation } from "../../adapters/GARepositoryImplementation";
import { GoogleAnalyticsRepository } from "../../repositories/GoogleAnalyticsRepository";

export interface GoogleAnalyticsProps {
    gaId: string;
}

/**
 * Función que genera el compoennte de inicialización de GA4 con la implementación
 * del repositorio de GA4
 * @param ga4Repository repositorio de GA4
 * @returns Componente utilizando el repositorio
 */
const generateGoogleAnalyticsComponent = (ga4Repository: GoogleAnalyticsRepository) => {
    const ComponentWithRepository: React.FC<GoogleAnalyticsProps> = ({ gaId }) => {
        // Inicializa el GTM en el sistema
        ga4Repository.initialize({ gaId });
        return null;
    }

    return ComponentWithRepository;
}

/**
 * Componente que inicializa GA4 dentro del sistema utilizando el repositorio
 * @param config: configuración para inicializar GA4
 * @returns Componente que inicializa Google Analytics
 */
const GoogleAnalytics: React.FC<GoogleAnalyticsProps> = ({ gaId }) => {
    const Component = generateGoogleAnalyticsComponent(GA4RepositoryImplementation);
    return (
        <Component gaId={gaId} />
    )
}

export default GoogleAnalytics;