import React from 'react';
import LegalPage, { type LegalSection } from './LegalPage';

const sections: LegalSection[] = [
    {
        id: 'scope',
        title: 'Scope',
        body: (
            <p>
                These Terms of Service ("Terms") govern your use of RaisinConnect (the "Bot"), a chat bot that connects to a streamer's Joystick.tv channel to power the Raisin Interactive Games (including RaisinWord Connect and other word-game products, collectively the "Games"). By installing the Bot on your channel, or by interacting with it as a viewer in a channel's chat, you agree to these Terms.
            </p>
        ),
    },
    {
        id: 'who-can-use',
        title: 'Who Can Use RaisinConnect',
        body: (
            <>
                <p>
                    <strong>Streamers</strong> may install and authorize the Bot on their own Joystick.tv channel via Joystick.tv's OAuth authorization flow. <strong>Viewers</strong> interact with the Bot indirectly by typing in a streamer's chat or sending tips/gifts while the Bot is active; viewers do not need to install anything.
                </p>
                <p>
                    Joystick.tv requires all users to be at least 18 years old. By using RaisinConnect, whether as a streamer or a viewer, you confirm that you meet Joystick.tv's eligibility requirements.
                </p>
            </>
        ),
    },
    {
        id: 'acceptable-use',
        title: 'Acceptable Use',
        body: (
            <>
                <p>You agree not to:</p>
                <ul>
                    <li>Interfere with, disrupt, or attempt to circumvent the normal operation of the Bot or the Games.</li>
                    <li>Attempt to abuse, exploit, reverse-engineer, or probe the Bot's scoring logic, API, or authentication flow beyond normal gameplay.</li>
                    <li>Use the Bot to spam, flood, or otherwise abuse a channel's chat.</li>
                    <li>Use the Bot for any purpose that violates Joystick.tv's own Terms of Service or applicable law.</li>
                </ul>
            </>
        ),
    },
    {
        id: 'warranty',
        title: 'Disclaimer of Warranty',
        body: (
            <p>
                The Bot and the Games are provided "as is" and "as available," without warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not guarantee that the Bot will be uninterrupted, error-free, or available at all times.
            </p>
        ),
    },
    {
        id: 'liability',
        title: 'Limitation of Liability',
        body: (
            <p>
                To the fullest extent permitted by law, Raisin Riot shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, revenue, or goodwill, arising out of or related to your use of, or inability to use, the Bot or the Games.
            </p>
        ),
    },
    {
        id: 'termination',
        title: 'Termination',
        body: (
            <p>
                We may suspend or revoke a streamer's access to the Bot, or block a viewer's interactions with it, at any time and without notice if we believe these Terms have been violated or if continued access poses a risk to the Bot, the Games, or their users.
            </p>
        ),
    },
    {
        id: 'changes',
        title: 'Changes to These Terms',
        body: (
            <p>
                We may update these Terms from time to time. Continued use of the Bot after changes are posted constitutes acceptance of the revised Terms. We encourage streamers and viewers to check this page periodically.
            </p>
        ),
    },
    {
        id: 'governing-law',
        title: 'Governing Law',
        body: (
            <p>
                These Terms are governed by general principles of applicable law, without regard to conflict-of-law rules. If any provision of these Terms is found unenforceable, the remaining provisions will remain in full effect.
            </p>
        ),
    },
    {
        id: 'contact',
        title: 'Contact',
        body: (
            <p>
                Questions about these Terms can be directed to us via our{' '}
                <a href="https://discord.gg/P882rNrBKb" target="_blank" rel="noopener noreferrer">
                    Discord community
                </a>.
            </p>
        ),
    },
];

const BotTerms: React.FC = () => (
    <LegalPage
        title="RaisinConnect terms of service"
        covers="The rules for using RaisinConnect, our chat bot for Joystick.tv, whether you install it on your channel or play through a streamer's chat."
        updated="August 14, 2026"
        description="Terms of service for RaisinConnect, the Raisin Riot chat bot for Joystick.tv streamers and viewers."
        sections={sections}
    />
);

export default BotTerms;
