import RegisterWidgetData from "./RegisterWidgetData";

export interface TrackWidgetProps extends React.HTMLAttributes<HTMLElement> {
    id: string;
    name: string;
    trackData?: Record<string, any>;
    children?: React.ReactNode;
}

const TrackWidget: React.FC<TrackWidgetProps> = ({
    id,
    name,
    trackData = {},
    children,
    ...sectionProps // Todas las demás props se pasan al section
}) => {
    return (
        <>
            <RegisterWidgetData
                id={id}
                name={name}
                trackData={trackData}
            />
            <section
                {...sectionProps} // Spread de todas las props nativas de section
                data-widget-id={id} // Esta prop específica siempre se mantiene
            >
                {children}
            </section>
        </>
    );
}

export default TrackWidget;