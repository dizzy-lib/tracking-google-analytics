import ReactGA4 from 'react-ga4';
import { CustomMark } from '../../domain/CustomMark';

export interface InitializeGA4Props {
    gaId: string;
}

export type InitializeGAImplementation = ({ gaId }: InitializeGA4Props) => void;
export type SendGAImplementation = (data: CustomMark) => void;

export interface GoogleAnalyticsRepository {
    initialize: InitializeGAImplementation;
    send: SendGAImplementation;
}