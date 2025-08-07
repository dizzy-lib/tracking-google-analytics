import GoogleAnalytics from "@/lib/google-analytics/infraestructure/framework/components/GoogleAnalytics";
import { TrackElement } from "@/lib/google-analytics/infraestructure/framework/components/TrackElement";
import TrackPage from "@/lib/google-analytics/infraestructure/framework/components/TrackPage";
import TrackWidget from "@/lib/google-analytics/infraestructure/framework/components/TrackWidget";

export function Breadcrumb() {
    return (
        <nav>
            <ul>
                <li>
                    <TrackElement.a category="home" eventName="goHome" href="#home">home</TrackElement.a>
                </li>
            </ul>
        </nav>
    )
}

export function HeroSection() {
    return (
        <TrackWidget
            id="heroSection"
            name="heroSection"
            trackData={{ hero: true }}
            style={{ display: 'inline-block', padding: '2rem', marginBlock: '3rem' }}
        >
            <Breadcrumb />
            <h1>Hero Section</h1>
        </TrackWidget>
    )
}

export default function AnalyticsPage() {
    return (
        <>
            <GoogleAnalytics gaId="GTM-TEST" />
            <TrackPage module="body" segment="personas" trackData={{ pageInfo: '@@@TESTING_PAGE' }}>

                <HeroSection />

                <h1>Analytics page</h1>
                <TrackWidget id="testingSection" name="testingSection" trackData={{ testing: true }}>
                    <h1>Widget</h1>
                    <TrackElement.a category="link" eventName="clickEnlace" href="/" style={{ color: "cyan" }} trackData={{ wow: true }}>
                        test
                    </TrackElement.a>

                    <TrackElement.button category="button" eventName="buttonClick">
                        button
                    </TrackElement.button>
                </TrackWidget>
                <TrackWidget id="testingSection2" name="testingSection" trackData={{ testing: false }}>
                    <h1>Widget</h1>
                </TrackWidget>
                <TrackWidget id="testingSection3" name="testingSection" trackData={{ testing: 2 }}>
                    <h1>Widget</h1>
                </TrackWidget>
            </TrackPage>
        </>
    )
}