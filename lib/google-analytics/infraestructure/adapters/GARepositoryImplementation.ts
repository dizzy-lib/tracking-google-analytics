import { GoogleAnalyticsRepository, InitializeGA4Props, InitializeGAImplementation, SendGAImplementation } from "../repositories/GoogleAnalyticsRepository";
import ReactGA4 from 'react-ga4';

const reactGA4Initialization: InitializeGAImplementation = ({ gaId }) => {
    return ReactGA4.initialize(gaId);
}

const sendGA4Event: SendGAImplementation = (data) => {
    ReactGA4.gtag(data);
}

export const GA4RepositoryImplementation: GoogleAnalyticsRepository = {
    initialize: reactGA4Initialization,
    send: sendGA4Event
}