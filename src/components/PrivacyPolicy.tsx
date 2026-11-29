import React from 'react';
import LegalPage, { type LegalSection } from './LegalPage';

const sections: LegalSection[] = [
    {
        id: 'introduction',
        title: 'Introduction',
        body: (
            <p>
                Welcome to Raisin Riot. This Privacy Policy is designed to help you understand how Raisin Universe (and other Raisin Riot interactive games) (the "Application") handles data when you play it and share it with your audience on platforms like Twitch and TikTok.
            </p>
        ),
    },
    {
        id: 'data-we-collect',
        title: 'What Data We Collect & Why',
        body: (
            <>
                <p>
                    The Application connects directly to your live stream to power interactive gameplay. During a session, the Application temporarily processes viewer interactions (e.g., chat messages, likes, gifts, follows) to display them in-game.
                </p>
                <p className="legal-subhead">Specifically for Debugging and Technical Support:</p>
                <p>
                    To help us fix bugs and improve the game experience, the Application may collect short-term diagnostic logs ("Session Logs"). As of March 2026, we have implemented a <strong>Privacy-First Logging System</strong>:
                </p>
                <ul>
                    <li><strong>Viewer Usernames:</strong> Are cryptographically scrambled/anonymized before being written to diagnostic logs. We do not store the actual usernames of your viewers.</li>
                    <li><strong>Viewer Chat Messages:</strong> The content of viewer chat messages is completely stripped out and replaced with a placeholder (e.g., <code>&lt;message obscured&gt;</code>) before logging. We do not store what your viewers type.</li>
                    <li><strong>Broadcaster Username:</strong> As the host who accepted the End User License Agreement (EULA), your connecting username is preserved in diagnostic logs to identify the session.</li>
                    <li><strong>Event Data:</strong> We log that structural events happened (e.g., "A viewer sent a gift", "A viewer joined") to understand the flow of the game when crashes occur, without attaching PII to those events.</li>
                </ul>
            </>
        ),
    },
    {
        id: 'where-data-goes',
        title: 'Where Data is Sent & Stored',
        body: (
            <>
                <p>
                    Diagnostic session logs (which contain no viewer PII as described above) may be transmitted to a secure, private developer channel for troubleshooting (e.g., a private developer Discord webhook) upon application closure.
                </p>
                <p>
                    These files are used strictly for technical triage and are routinely deleted once the associated issue has been resolved.
                </p>
            </>
        ),
    },
    {
        id: 'streamer-responsibilities',
        title: 'Streamer Responsibilities',
        body: (
            <p>
                As a Broadcaster/Streamer utilizing this Application, you remain responsible for ensuring your live stream and your use of this interactive tool complies with the Terms of Service of Twitch, TikTok, or any other connected platform, as well as the local privacy laws applicable to you and your audience.
            </p>
        ),
    },
    {
        id: 'contact',
        title: 'Contact Us',
        body: (
            <p>
                If you have any questions or concerns about this Privacy Policy or our data practices, please reach out to us via email at{' '}
                <a href="mailto:cameronraisinriot@gmail.com">cameronraisinriot@gmail.com</a>{' '}
                or through our official{' '}
                <a href="https://discord.gg/P882rNrBKb" target="_blank" rel="noopener noreferrer">
                    Discord community
                </a>.
            </p>
        ),
    },
];

const PrivacyPolicy: React.FC = () => (
    <LegalPage
        title="Privacy policy"
        covers="How Raisin Universe and our other games handle data when you play them on stream with Twitch, TikTok and other platforms."
        updated="November 2026"
        description="How Raisin Riot games handle viewer and streamer data on Twitch, TikTok and other platforms."
        sections={sections}
    />
);

export default PrivacyPolicy;
