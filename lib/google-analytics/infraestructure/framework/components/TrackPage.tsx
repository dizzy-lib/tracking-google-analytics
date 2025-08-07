import { TrackPageInfo } from "@/lib/google-analytics/domain/TrackPageInfo";
import RegisterPageData from "./RegisterPageData";

export interface TrackPageProps extends TrackPageInfo {
    children?: React.ReactNode;
}

const TrackPage: React.FC<TrackPageProps> = ({
    module = "body",
    trackData = {},
    segment,
    children
}) => {
    return (
        <>
            <RegisterPageData
                module={module}
                segment={segment}
                trackData={trackData}
            />

            {children}
        </>
    );
}

export default TrackPage;