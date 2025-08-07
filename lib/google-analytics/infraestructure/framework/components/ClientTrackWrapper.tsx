"use client";

import React, { cloneElement, isValidElement, ReactElement } from "react";
import { GA4RepositoryImplementation } from "../../adapters/GARepositoryImplementation";
import { TrackManager } from "@/lib/google-analytics/application/TrackManager";

interface ClientTrackWrapperProps {
    eventName: string;
    category: string;
    element: string;
    trackData?: Record<string, any>;
    children: ReactElement;
}

const trackManagerInstance = TrackManager.instance;

/**
 * Función que obtiene el widget padre del elemento que tiene data-widget-id
 */
const getCurrentWidgetParent = (element: Element): Element | null => {
    let currentElement: Element | null = element;

    // Navegar hacia arriba en el DOM hasta encontrar data-widget-id
    while (currentElement && currentElement !== document.documentElement) {
        if (currentElement.hasAttribute('data-widget-id')) {
            return currentElement;
        }
        currentElement = currentElement.parentElement;
    }

    return null;
};

/**
 * Extrae información completa del widget padre
 */
const getCurrentWidgetInfo = (element: Element): { element: Element; widgetId: string } | null => {
    const widgetElement = getCurrentWidgetParent(element);

    if (widgetElement) {
        const widgetId = widgetElement.getAttribute('data-widget-id');
        if (widgetId) {
            return {
                element: widgetElement,
                widgetId
            };
        }
    }

    return null;
};

// Helper para enviar eventos a Google Analytics
const sendTrackingEvent = (
    eventName: string,
    category: string,
    element: string,
    widgetInfo: { element: Element; widgetId: string } | null,
    additionalData?: Record<string, any>
) => {
    const pageTrackData = trackManagerInstance.pageInfo;

    // Incluir información del widget en el evento
    const eventData = {
        event: 'custom_interaction',
        event_params: {
            eventName,
            category,
            element,
            widget_id: widgetInfo?.widgetId || 'unknown',
            widget_element: widgetInfo?.element.tagName || 'unknown',
            interaction_module: pageTrackData.module,
            segment: pageTrackData.segment,
            ...pageTrackData.trackData,
            ...additionalData,
        }
    };

    console.log('Widget Info:', widgetInfo);
    GA4RepositoryImplementation.send(eventData);
};

export function ClientTrackWrapper({
    eventName,
    category,
    element,
    trackData: additionalData,
    children
}: ClientTrackWrapperProps) {

    const handleClick = (originalEvent: React.MouseEvent) => {
        // Obtener información del widget padre
        const clickedElement = originalEvent.currentTarget as Element;
        const widgetInfo = getCurrentWidgetInfo(clickedElement);

        if (!widgetInfo) {
            console.warn('[warn] se ha intentado marcar un elemento sin widget padre');
            return;
        }

        // Enviar tracking con información del widget
        sendTrackingEvent(eventName, category, element, widgetInfo, additionalData);

        // Si el elemento original tenía onClick, ejecutarlo
        const originalOnClick = (children.props as any)?.onClick;
        if (originalOnClick && typeof originalOnClick === 'function') {
            originalOnClick(originalEvent);
        }
    };

    // Clonar el elemento del servidor y agregarle el onClick
    if (isValidElement(children)) {
        const newProps = {
            ...(children.props as any),
            onClick: handleClick
        };

        return cloneElement(children, newProps);
    }

    return children;
}