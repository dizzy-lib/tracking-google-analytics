
/**
 * Función que obtiene el widget padre del elemento que tiene data-widget-id
 * @param element - El elemento DOM desde donde iniciar la búsqueda
 * @returns El elemento padre con data-widget-id o null si no se encuentra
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