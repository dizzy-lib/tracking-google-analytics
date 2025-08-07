import { TrackElementInfo } from "@/lib/google-analytics/domain/TrackElementInfo";
import React, { JSX } from "react";
import { ClientTrackWrapper } from "./ClientTrackWrapper";

// Tipado específico para cada elemento HTML
type TrackElementProps<T extends HtmlElementTag> = TrackElementInfo &
    JSX.IntrinsicElements[T] & {
        children?: React.ReactNode;
    }

type HtmlElementTag = keyof JSX.IntrinsicElements;

// Factory tipado que combina props del elemento HTML + TrackElementInfo
type TrackElementFactory = {
    [K in HtmlElementTag]: (props: TrackElementProps<K>) => JSX.Element;
}

const createTrackElement = <T extends HtmlElementTag>(tagName: T) => {
    return function TrackElement(props: TrackElementProps<T>): JSX.Element {
        const { children, eventName, category, ...restProps } = props;

        // Si hay tracking info, envolver con client component
        if (eventName && category) {
            return (
                <ClientTrackWrapper
                    eventName={eventName}
                    category={category}
                    element={tagName}
                    trackData={{
                        href: 'href' in restProps ? restProps.href : undefined,
                        text: typeof children === 'string' ? children : undefined
                    }}
                >
                    {React.createElement(tagName, restProps, children)}
                </ClientTrackWrapper>
            );
        }

        // Sin tracking, renderizar directamente (puramente servidor)
        return React.createElement(tagName, restProps, children);
    }
}

const trackElementHandler: ProxyHandler<{}> = {
    get: function (target, prop: string | symbol) {
        if (typeof prop === 'string' && isValidHTMLElement(prop)) {
            return createTrackElement(prop as HtmlElementTag);
        }

        throw new Error(`Elemento HTML no válido: ${String(prop)}`);
    }
}

const isValidHTMLElement = (tagName: string): tagName is HtmlElementTag => {
    const validElements = [
        'a', 'div', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'button', 'input', 'form', 'img', 'ul', 'ol', 'li', 'nav',
        'header', 'footer', 'main', 'section', 'article', 'aside',
        'strong', 'em', 'code', 'pre', 'blockquote'
    ];

    return validElements.includes(tagName as any);
}

export const TrackElement = new Proxy({} as TrackElementFactory, trackElementHandler) as TrackElementFactory;
