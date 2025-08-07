import { Trackable } from "./Trackable";

export interface TrackPageInfo extends Trackable {
    module: string,
    segment: string,
}