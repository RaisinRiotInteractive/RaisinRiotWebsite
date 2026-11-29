import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Radio, Users, MessagesSquare, Download, Share2 } from 'lucide-react';
import { HOME_META, usePageMeta } from '../usePageMeta';

interface Game {
    title: string;
    art: string;
    artAlt: string;
    steamUrl: string;
    blurb: string;
    points: string[];
}

// Steam releases at 10:00 PT (18:00 UTC) on launch day.
const UNIVERSE_RELEASE = Date.UTC(2026, 10, 30, 18, 0, 0);

const FEATURED: Game = {
    title: 'Raisin Universe',
    art: '/img/raisin-universe.webp',
    artAlt: 'Raisin Universe key art: raisin characters on a starry board game path',
    steamUrl: 'https://store.steampowered.com/app/5539420/Raisin_Universe/',
    blurb:
        'A party board game in space. Roll the dice, dodge hazards on the way across the galaxy, and let your chat vote on events that help you or wreck your rivals.',
    points: [
        'Up to 8 players, on one screen or online',
        'Twitch and TikTok chat vote on event cards, change gravity and sabotage players',
        'Space hazards, item shops and dice on every board',
    ],
};

const MORE_GAMES: Game[] = [
    {
        title: 'Raisin Wordsearch',
        art: '/img/raisin-wordsearch.webp',
        artAlt: 'Raisin Wordsearch cover art',
        steamUrl: 'https://store.steampowered.com/app/4363140/Raisins_Wordsearch/',
        blurb: 'Find words on the grid alone, with friends on one screen, or with your whole chat.',
        points: ['Twitch and TikTok chat play', 'Party mode for up to 8 players', '200+ word categories and themes'],
    },
    {
        title: 'Raisin Word-Connect',
        art: '/img/raisin-word-connect.webp',
        artAlt: 'Raisin Word-Connect cover art',
        steamUrl: 'https://store.steampowered.com/app/4452990/Raisin_WordConnect/',
        blurb: 'Your chat finds words in a hex grid of letters and fights for the top of the leaderboard.',
        points: ['Twitch and TikTok chat play', 'Hex letter grid', 'Live leaderboard'],
    },
    {
        title: 'Raisin Sudoku',
        art: '/img/raisin-sudoku.webp',
        artAlt: 'Raisin Sudoku cover art',
        steamUrl: 'https://store.steampowered.com/app/5014910/Raisin_Sudoku/',
        blurb: 'Your chat solves the grid together and races the clock for a spot on the leaderboard.',
        points: ['Twitch and TikTok chat play', 'Classic sudoku rules', 'Live leaderboard'],
    },
];

const PILLARS = [
    {
        icon: Radio,
        color: 'text-[#8fd8ff]',
        title: 'Your chat plays',
        text: 'Viewers type in Twitch or TikTok chat to solve puzzles, vote on events and join the game.',
    },
    {
        icon: Users,
        color: 'text-[#5fd68a]',
        title: 'Couch multiplayer',
        text: 'Raisin Universe and Raisin Wordsearch take up to 8 players on one screen.',
    },
    {
        icon: MessagesSquare,
        color: 'text-[#ffd23f]',
        title: 'Built with players',
        text: 'Community word packs and new features come straight from player requests.',
    },
];

const PRESS_ASSETS = [
    { label: 'Raisin Riot icon', file: '/rasinriotpfp.png', name: 'RaisinRiot-Icon.png' },
    { label: 'Raisin Universe art', file: '/raisin_universe.jpg', name: 'RaisinUniverse-Art.jpg' },
    { label: 'Raisin Wordsearch art', file: '/title.webp', name: 'RaisinWordsearch-Art.webp' },
    { label: 'Raisin Word-Connect art', file: '/raisin_word_connect.png', name: 'RaisinWordConnect-Art.png' },
    { label: 'Raisin Sudoku art', file: '/raisin_sudoku.png', name: 'RaisinSudoku-Art.png' },
];

const scrollToSection = (id: string) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
};

// Background: still starfield, one UFO crossing the sky.
const STARS = [
    { top: '8%', left: '12%', size: 3 },
    { top: '15%', left: '78%', size: 4 },
    { top: '22%', left: '34%', size: 2 },
    { top: '18%', left: '92%', size: 3 },
    { top: '35%', left: '8%', size: 2.5 },
    { top: '42%', left: '85%', size: 3.5 },
    { top: '28%', left: '60%', size: 2 },
    { top: '55%', left: '18%', size: 3 },
    { top: '62%', left: '72%', size: 2.5 },
    { top: '70%', left: '30%', size: 3.5 },
    { top: '78%', left: '90%', size: 2 },
    { top: '85%', left: '14%', size: 3 },
    { top: '92%', left: '65%', size: 2.5 },
    { top: '12%', left: '48%', size: 3 },
    { top: '48%', left: '42%', size: 2 },
    { top: '65%', left: '5%', size: 3 },
];

const CosmicBackground: React.FC = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[#531f94]/20 rounded-full blur-[140px]" />
        <div className="absolute top-[45%] -left-[100px] w-[500px] h-[500px] bg-[#3b126b]/25 rounded-full blur-[120px]" />
        <div className="absolute top-[65%] -right-[100px] w-[600px] h-[600px] bg-[#2b0c54]/30 rounded-full blur-[130px]" />

        {STARS.map((s, idx) => (
            <div
                key={idx}
                className="absolute rounded-full bg-white"
                style={{
                    top: s.top,
                    left: s.left,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    opacity: 0.35 + s.size * 0.12,
                    boxShadow: `0 0 ${s.size * 2}px rgba(255, 255, 255, 0.7), 0 0 ${s.size * 4}px rgba(181, 138, 255, 0.5)`,
                }}
            />
        ))}

        <div className="absolute top-0 left-0 animate-ufo">
            <div className="animate-ufo-wobble flex flex-col items-center">
                <svg width="76" height="44" viewBox="0 0 76 44" fill="none" className="drop-shadow-[0_4px_16px_rgba(181,138,255,0.6)]">
                    <path d="M26 20C26 12 31 6 38 6C45 6 50 12 50 20Z" fill="#8fd8ff" fillOpacity="0.85" />
                    <ellipse cx="38" cy="14" rx="8" ry="5" fill="#e0f4ff" fillOpacity="0.75" />
                    <circle cx="38" cy="15" r="3.2" fill="#120925" />
                    <ellipse cx="36.8" cy="14.5" rx="0.8" ry="1.1" fill="#5fd68a" />
                    <ellipse cx="39.2" cy="14.5" rx="0.8" ry="1.1" fill="#5fd68a" />
                    <ellipse cx="38" cy="22" rx="34" ry="10" fill="#331960" stroke="#7e4fc9" strokeWidth="1.5" />
                    <ellipse cx="38" cy="21" rx="30" ry="7.5" fill="#4a2785" />
                    <circle cx="16" cy="22" r="2.2" fill="#ffd23f" />
                    <circle cx="27" cy="24" r="2.2" fill="#5fd68a" />
                    <circle cx="38" cy="25" r="2.4" fill="#8fd8ff" />
                    <circle cx="49" cy="24" r="2.2" fill="#ffd23f" />
                    <circle cx="60" cy="22" r="2.2" fill="#5fd68a" />
                    <ellipse cx="38" cy="26" rx="14" ry="4" fill="#1e0d3c" stroke="#b58aff" strokeWidth="1" />
                    <ellipse cx="38" cy="27" rx="8" ry="2" fill="#ffd23f" />
                </svg>
                <div
                    className="animate-ufo-beam w-24 h-28 -mt-2.5"
                    style={{
                        clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
                        backgroundImage:
                            'linear-gradient(to bottom, rgba(143, 216, 255, 0.45) 0%, rgba(181, 138, 255, 0.2) 60%, transparent 100%)',
                    }}
                />
            </div>
        </div>
    </div>
);

const SteamButton: React.FC<{ href: string; label: string; className?: string }> = ({ href, label, className = '' }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn-pressable btn-gold font-black inline-flex items-center justify-center ${className}`}
    >
        {label}
    </a>
);

const GameCard: React.FC<{ game: Game }> = ({ game }) => (
    <article className="cosmic-panel overflow-hidden flex flex-col">
        <img
            src={game.art}
            alt={game.artAlt}
            loading="lazy"
            width={600}
            height={900}
            className="w-full aspect-[4/5] object-cover object-top border-b border-white/10"
        />
        <div className="p-6 flex flex-col flex-1">
            <h3 className="text-2xl font-black text-[#f4f1e8] mb-2">{game.title}</h3>
            <p className="text-[15px] mb-4 text-[#b9b1d9] leading-relaxed">{game.blurb}</p>
            <ul className="mb-6 space-y-1.5 text-sm text-[#f4f1e8]/90 list-disc pl-5 marker:text-[#b58aff]">
                {game.points.map((p) => (
                    <li key={p}>{p}</li>
                ))}
            </ul>
            <SteamButton href={game.steamUrl} label="View on Steam" className="mt-auto w-full px-6 py-3 text-base" />
        </div>
    </article>
);

const DiscordGlyph: React.FC = () => (
    <div className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center bg-[#5865F2] text-white">
        <MessagesSquare size={24} strokeWidth={2.25} />
    </div>
);

const Home: React.FC = () => {
    const [copied, setCopied] = useState(false);
    const [isUniverseReleased] = useState(() => Date.now() >= UNIVERSE_RELEASE);
    usePageMeta(HOME_META.title, HOME_META.description, '/');

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Raisin Riot',
                    text: 'Party games your Twitch or TikTok chat can play.',
                    url: window.location.href,
                });
            } catch {
                // Share sheet closed
            }
        } else {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full relative min-h-screen"
        >
            <CosmicBackground />

            <main className="relative z-10 flex flex-col items-center px-5 pt-16 pb-12 md:pt-24 max-w-6xl mx-auto">
                {/* Hero */}
                <motion.header
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
                >
                    <h1 className="headline-arcade text-[3.25rem] leading-[1.05] sm:text-7xl md:text-8xl mb-6 text-[#f4f1e8]">
                        Raisin Riot
                    </h1>

                    <p className="text-xl md:text-2xl font-bold mb-3 text-[#f4f1e8] max-w-xl mx-auto leading-snug">
                        Party games your stream can play.
                    </p>

                    <p className="text-base mb-9 text-[#b9b1d9] max-w-lg mx-auto leading-relaxed">
                        Viewers join from Twitch, TikTok, Kick and more, or grab a controller on the couch. Missing your
                        platform?{' '}
                        <a
                            href="#contact"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('contact');
                            }}
                            className="underline underline-offset-2 text-[#ffd23f] hover:text-[#ffe484]"
                        >
                            Tell us
                        </a>
                        .
                    </p>

                    <div className="flex flex-wrap gap-4 justify-center">
                        <button
                            type="button"
                            onClick={() => scrollToSection('games')}
                            className="btn-pressable btn-gold px-9 py-4 text-lg font-black"
                        >
                            See the games
                        </button>
                        <a
                            href="https://discord.gg/P882rNrBKb"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-pressable btn-indigo px-9 py-4 text-lg font-bold"
                        >
                            Join the Discord
                        </a>
                    </div>
                </motion.header>

                {/* Games */}
                <section id="games" aria-labelledby="featured-title" className="w-full mb-24 scroll-mt-8">
                    {/* Featured: Raisin Universe */}
                    <div className="relative w-full mb-24">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px] bg-gradient-to-r from-[#531f94]/25 via-[#38166d]/30 to-[#8fd8ff]/10 rounded-full blur-[130px] pointer-events-none" />

                        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 max-w-5xl mx-auto">
                            <img
                                src={FEATURED.art}
                                alt={FEATURED.artAlt}
                                width={600}
                                height={900}
                                className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[400px] shrink-0 rounded-2xl border-2 border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(181,138,255,0.3)] lg:-rotate-2"
                            />

                            <div className="flex-1 text-center lg:text-left max-w-xl">
                                <p className="text-base sm:text-lg font-bold text-[#8fd8ff] mb-2">
                                    {isUniverseReleased ? 'Out now' : 'New game, out November 30, 2026'}
                                </p>
                                <h2
                                    id="featured-title"
                                    className="headline-arcade text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#f4f1e8] mb-6"
                                >
                                    {FEATURED.title}
                                </h2>
                                <p className="text-lg text-[#f4f1e8]/90 leading-relaxed mb-6">{FEATURED.blurb}</p>
                                <ul className="space-y-2 mb-9 text-left text-base text-[#f4f1e8]/90 leading-relaxed list-disc pl-5 marker:text-[#ffd23f] max-w-lg mx-auto lg:mx-0">
                                    {FEATURED.points.map((p) => (
                                        <li key={p}>{p}</li>
                                    ))}
                                </ul>
                                <SteamButton
                                    href={FEATURED.steamUrl}
                                    label={isUniverseReleased ? 'Get it on Steam' : 'Wishlist on Steam'}
                                    className="px-9 py-4 text-lg"
                                />
                            </div>
                        </div>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-black text-[#f4f1e8] mb-8 text-center md:text-left">
                        More games
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MORE_GAMES.map((g) => (
                            <GameCard key={g.title} game={g} />
                        ))}
                    </div>
                </section>

                {/* What the games share */}
                <section aria-labelledby="pillars-title" className="w-full mb-24">
                    <h2 id="pillars-title" className="text-3xl sm:text-4xl font-black text-[#f4f1e8] mb-8 text-center md:text-left">
                        How our games work
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8">
                        {PILLARS.map(({ icon: Icon, color, title, text }) => (
                            <div key={title} className="flex gap-4 md:block">
                                <Icon size={32} strokeWidth={2.25} className={`${color} shrink-0 md:mb-3`} aria-hidden="true" />
                                <div>
                                    <h3 className="text-xl font-black text-[#f4f1e8] mb-1.5">{title}</h3>
                                    <p className="text-[15px] text-[#b9b1d9] leading-relaxed max-w-xs">{text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact */}
                <section id="contact" aria-labelledby="contact-title" className="w-full mb-20 scroll-mt-8">
                    <h2 id="contact-title" className="text-3xl sm:text-4xl font-black text-[#f4f1e8] mb-8 text-center md:text-left">
                        Get in touch
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <a
                            href="https://discord.gg/P882rNrBKb"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cosmic-tile p-6 flex items-center gap-5 group"
                        >
                            <DiscordGlyph />
                            <div>
                                <h3 className="text-xl font-black text-[#f4f1e8] group-hover:text-[#8fd8ff] mb-0.5">
                                    Join our Discord
                                </h3>
                                <p className="text-[#b9b1d9] text-sm">
                                    Report bugs, request features and chat with the devs.
                                </p>
                            </div>
                        </a>
                        <a
                            href="https://www.tiktok.com/@raisinriot"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cosmic-tile p-6 flex items-center gap-5 group"
                        >
                            <img
                                src="/img/raisin-riot-icon.webp"
                                alt=""
                                width={48}
                                height={48}
                                className="w-12 h-12 shrink-0 rounded-xl object-cover"
                            />
                            <div>
                                <h3 className="text-xl font-black text-[#f4f1e8] group-hover:text-[#ffd23f] mb-0.5">
                                    Follow on TikTok
                                </h3>
                                <p className="text-[#b9b1d9] text-sm">@raisinriot: game clips and live streams.</p>
                            </div>
                        </a>
                    </div>
                </section>

                {/* Press */}
                <section id="press" aria-labelledby="press-title" className="w-full mb-20 scroll-mt-8">
                    <div className="cosmic-panel p-7 sm:p-9 md:flex md:gap-10 md:items-start">
                        <div className="md:w-2/5 mb-6 md:mb-0">
                            <h2 id="press-title" className="text-2xl sm:text-3xl font-black text-[#f4f1e8] mb-2">
                                Press kit
                            </h2>
                            <p className="text-[#b9b1d9] text-[15px] leading-relaxed">
                                Writing about Raisin Riot? Use these images freely in coverage. For anything else, ask
                                us on Discord.
                            </p>
                        </div>
                        <ul className="md:flex-1 grid sm:grid-cols-2 gap-2.5">
                            {PRESS_ASSETS.map((a) => (
                                <li key={a.file}>
                                    <a
                                        href={a.file}
                                        download={a.name}
                                        className="flex items-center gap-3 rounded-xl px-4 py-3 bg-[#120925] border border-[#28144c] hover:border-[#4a2785] text-sm font-bold text-[#f4f1e8]"
                                    >
                                        <Download size={18} className="text-[#8fd8ff] shrink-0" aria-hidden="true" />
                                        {a.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Footer */}
                <footer className="w-full pt-8 border-t border-[#28144c] flex flex-col md:flex-row items-center justify-between gap-5 text-sm">
                    <div className="flex items-center gap-3">
                        <img src="/img/raisin-riot-icon.webp" alt="" width={28} height={28} className="w-7 h-7 rounded-full" />
                        <p className="text-[#9f96c2]">© 2026 Raisin Riot</p>
                    </div>

                    <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                        <Link to="/privacy" onClick={() => window.scrollTo(0, 0)} className="text-[#b9b1d9] hover:text-[#f4f1e8] underline-offset-4 hover:underline">
                            Privacy policy
                        </Link>
                        <Link to="/botterms" onClick={() => window.scrollTo(0, 0)} className="text-[#b9b1d9] hover:text-[#f4f1e8] underline-offset-4 hover:underline">
                            RaisinConnect terms
                        </Link>
                        <Link to="/botprivacy" onClick={() => window.scrollTo(0, 0)} className="text-[#b9b1d9] hover:text-[#f4f1e8] underline-offset-4 hover:underline">
                            RaisinConnect privacy
                        </Link>
                        <div className="relative">
                            <button
                                type="button"
                                onClick={handleShare}
                                className="inline-flex items-center gap-1.5 text-[#b9b1d9] hover:text-[#f4f1e8]"
                            >
                                <Share2 size={15} aria-hidden="true" />
                                {copied ? 'Link copied' : 'Share this site'}
                            </button>
                            <AnimatePresence>
                                {copied && (
                                    <motion.span
                                        role="status"
                                        initial={{ opacity: 0, y: 0 }}
                                        animate={{ opacity: 1, y: -30 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute left-1/2 -translate-x-1/2 top-0 whitespace-nowrap bg-[#120925] border border-[#331960] text-[#5fd68a] text-xs font-black px-3 py-1.5 rounded-lg"
                                    >
                                        Copied to clipboard
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </nav>
                </footer>
            </main>
        </motion.div>
    );
};

export default Home;
