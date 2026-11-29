import React from 'react';
import LegalPage, { type LegalSection } from './LegalPage';

const sections: LegalSection[] = [
    {
        id: 'introduction',
        title: 'Introduction',
        body: (
            <p>
                This Privacy Policy explains how RaisinConnect (the "Bot") handles data when it is active on a streamer's Joystick.tv channel. RaisinConnect reads chat messages and tip/gift events during a live session so the Raisin Interactive Games (such as RaisinWord Connect) can score viewers who type valid words in chat.
            </p>
        ),
    },
    {
        id: 'data-we-collect',
        title: 'Data We Collect',
        body: (
            <>
                <p className="legal-subhead">From Streamers:</p>
                <ul>
                    <li><strong>OAuth Client Data:</strong> When a streamer authorizes RaisinConnect via Joystick.tv, we receive OAuth tokens and account identifiers needed to connect the Bot to their channel.</li>
                    <li><strong>Bot Configuration:</strong> Settings the streamer chooses for how the Bot and Games run on their channel.</li>
                </ul>
                <p className="legal-subhead">From Viewers:</p>
                <ul>
                    <li><strong>Chat Messages:</strong> The text of chat messages sent in a channel while the Bot is active, read in order to detect valid words for gameplay scoring.</li>
                    <li><strong>Usernames:</strong> The Joystick.tv username associated with a chat message or tip/gift event, so points can be attributed to the correct viewer.</li>
                    <li><strong>Tip/Gift Event Data:</strong> That a tip or gift occurred and its relevant details, used for in-game scoring and bonus logic.</li>
                </ul>
            </>
        ),
    },
    {
        id: 'why',
        title: 'Why We Collect It',
        body: (
            <p>
                This data is used solely to power live gameplay: detecting valid words typed in chat, scoring viewers in real time, and applying tip/gift-based bonus logic within the Games. We do not use chat or viewer data for advertising, profiling, or any purpose unrelated to running the Games.
            </p>
        ),
    },
    {
        id: 'retention',
        title: 'Data Retention',
        body: (
            <p>
                Chat messages, per-message viewer data, and tip/gift events are processed in memory during a live session to power gameplay and are not stored persistently. This data is discarded once the session ends. OAuth tokens and bot configuration for a streamer's channel are retained only for as long as needed to keep the Bot connected to that channel, and are removed if the streamer disconnects or revokes access.
            </p>
        ),
    },
    {
        id: 'sharing',
        title: 'Sharing',
        body: (
            <p>
                We do not sell viewer or streamer data, and we do not share it with third parties. Data collected by RaisinConnect is used only within Raisin Interactive Games to power gameplay.
            </p>
        ),
    },
    {
        id: 'third-party',
        title: 'Third-Party Services',
        body: (
            <p>
                RaisinConnect connects to Joystick.tv through its OAuth authorization and API to read chat and tip/gift events and to identify the streamer's channel. Joystick.tv's own handling of your data is governed by their{' '}
                <a href="https://joystick.tv/privacy" target="_blank" rel="noopener noreferrer">
                    Privacy &amp; Cookie Policy
                </a>.
            </p>
        ),
    },
    {
        id: 'age',
        title: 'Age Restriction',
        body: (
            <p>
                Joystick.tv requires all users to be at least 18 years old, and RaisinConnect operates only within Joystick.tv channels. We do not knowingly collect data from minors.
            </p>
        ),
    },
    {
        id: 'contact',
        title: 'Contact & Data Deletion Requests',
        body: (
            <p>
                Questions about this Privacy Policy, or requests regarding your data, can be directed to us via our{' '}
                <a href="https://discord.gg/P882rNrBKb" target="_blank" rel="noopener noreferrer">
                    Discord community
                </a>.
            </p>
        ),
    },
];

const BotPrivacy: React.FC = () => (
    <LegalPage
        title="RaisinConnect privacy policy"
        covers="What RaisinConnect, our chat bot for Joystick.tv, reads during a stream, why, and how long it keeps it."
        updated="August 14, 2026"
        description="How RaisinConnect, the Raisin Riot chat bot for Joystick.tv, handles chat, tip and account data."
        sections={sections}
    />
);

export default BotPrivacy;
