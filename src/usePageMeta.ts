import { useEffect } from 'react';

const SITE = 'https://raisinriot.com';

export const HOME_META = {
    title: 'Raisin Riot | Party Games Your Twitch & TikTok Chat Can Play',
    description:
        'Raisin Riot makes party games for streamers and friends. Play Raisin Universe, Raisin Wordsearch, Raisin Word-Connect and Raisin Sudoku on Steam with Twitch and TikTok chat, or on the couch.',
};

/**
 * Sets the tab title, meta description and canonical URL for the current route.
 * Every routed page calls this, so values never leak from one page to the next.
 * Keep HOME_META in sync with index.html, which crawlers read before JS runs.
 */
export const usePageMeta = (title: string, description: string, path: string) => {
    useEffect(() => {
        document.title = title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', description);
        document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE}${path}`);
    }, [title, description, path]);
};
