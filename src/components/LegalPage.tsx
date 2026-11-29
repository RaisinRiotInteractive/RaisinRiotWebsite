import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { usePageMeta } from '../usePageMeta';

export interface LegalSection {
    id: string;
    title: string;
    body: React.ReactNode;
}

interface LegalPageProps {
    title: string;
    /** One plain sentence: which product and which people this document covers. */
    covers: string;
    updated: string;
    /** Used for the browser tab title and meta description. */
    description: string;
    sections: LegalSection[];
}

const POLICIES = [
    { to: '/privacy', label: 'Games privacy policy', note: 'Raisin Riot games on Twitch, TikTok and more' },
    { to: '/botterms', label: 'RaisinConnect terms', note: 'Our chat bot for Joystick.tv' },
    { to: '/botprivacy', label: 'RaisinConnect privacy', note: 'What the Joystick.tv bot reads and keeps' },
];

// Tracks which section heading sits nearest the top of the viewport.
const useActiveSection = (ids: string[]) => {
    const [active, setActive] = useState(ids[0]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActive(visible[0].target.id);
            },
            { rootMargin: '0px 0px -65% 0px' },
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [ids]);

    return active;
};

const BoardPath: React.FC<{ sections: LegalSection[]; active: string; onPick?: () => void }> = ({
    sections,
    active,
    onPick,
}) => (
    <ol className="legal-path">
        {sections.map((s, i) => {
            const isActive = s.id === active;
            return (
                <li key={s.id}>
                    <a
                        href={`#${s.id}`}
                        onClick={onPick}
                        aria-current={isActive ? 'location' : undefined}
                        className="group flex items-center gap-3 py-1.5"
                    >
                        <span className={`legal-tile ${isActive ? 'legal-tile-active' : ''}`}>{i + 1}</span>
                        <span
                            className={`text-[15px] leading-snug ${
                                isActive ? 'text-[#f4f1e8] font-bold' : 'text-[#b9b1d9] group-hover:text-[#f4f1e8]'
                            }`}
                        >
                            {s.title}
                        </span>
                    </a>
                </li>
            );
        })}
    </ol>
);

const LegalPage: React.FC<LegalPageProps> = ({ title, covers, updated, description, sections }) => {
    const { pathname } = useLocation();
    const [ids] = useState(() => sections.map((s) => s.id));
    const active = useActiveSection(ids);
    const [tocOpen, setTocOpen] = useState(false);

    usePageMeta(`${title} | Raisin Riot`, description, pathname);

    const others = POLICIES.filter((p) => p.to !== pathname);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="min-h-screen w-full"
        >
            <div className="max-w-6xl mx-auto px-5 pt-6 pb-16">
                {/* Top bar */}
                <nav aria-label="Site" className="flex items-center justify-between mb-12 md:mb-16">
                    <Link to="/" className="flex items-center gap-3 rounded-xl" onClick={() => window.scrollTo(0, 0)}>
                        <img src="/img/raisin-riot-icon.webp" alt="" width={36} height={36} className="w-9 h-9 rounded-full" />
                        <span className="headline-arcade text-base sm:text-lg text-[#f4f1e8] hidden min-[420px]:inline">Raisin Riot</span>
                    </Link>
                    <Link
                        to="/"
                        onClick={() => window.scrollTo(0, 0)}
                        className="text-sm font-bold text-[#b9b1d9] hover:text-[#f4f1e8] underline-offset-4 hover:underline"
                    >
                        Back to games
                    </Link>
                </nav>

                {/* Header */}
                <header className="max-w-3xl mb-10 md:mb-14 md:ml-[17rem] lg:ml-[19rem]">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.05] text-[#f4f1e8] mb-4">
                        {title}
                    </h1>
                    <p className="text-lg text-[#b9b1d9] leading-relaxed mb-4 max-w-[60ch]">{covers}</p>
                    <p className="text-sm text-[#9f96c2]">
                        Last updated <time className="font-bold text-[#ffd23f]">{updated}</time>
                    </p>
                </header>

                <div className="md:grid md:grid-cols-[15rem_1fr] lg:grid-cols-[17rem_1fr] md:gap-8 lg:gap-8">
                    {/* Contents: board-game path, sticky on desktop */}
                    <aside className="hidden md:block">
                        <div className="sticky top-8">
                            <p className="text-sm font-bold text-[#9f96c2] mb-3">On this page</p>
                            <BoardPath sections={sections} active={active} />
                        </div>
                    </aside>

                    {/* Contents: collapsible on mobile */}
                    <div className="md:hidden mb-8 cosmic-panel !rounded-2xl">
                        <button
                            type="button"
                            onClick={() => setTocOpen((o) => !o)}
                            aria-expanded={tocOpen}
                            aria-controls="legal-toc-mobile"
                            className="w-full flex items-center justify-between px-5 py-4 text-left font-bold text-[#f4f1e8]"
                        >
                            On this page
                            <ChevronDown
                                size={20}
                                className={`text-[#b58aff] transition-transform ${tocOpen ? 'rotate-180' : ''}`}
                                aria-hidden="true"
                            />
                        </button>
                        {tocOpen && (
                            <div id="legal-toc-mobile" className="px-5 pb-5">
                                <BoardPath sections={sections} active={active} onPick={() => setTocOpen(false)} />
                            </div>
                        )}
                    </div>

                    {/* Document */}
                    <article className="cosmic-panel px-5 py-7 sm:px-10 sm:py-10 md:px-12 max-w-3xl">
                        <div className="legal-prose">
                            {sections.map((s, i) => (
                                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-8">
                                    <h2 id={`${s.id}-h`}>
                                        <span className="legal-num" aria-hidden="true">
                                            {i + 1}
                                        </span>
                                        <span className="sr-only">{i + 1}. </span>
                                        {s.title}
                                    </h2>
                                    {s.body}
                                </section>
                            ))}
                        </div>
                    </article>
                </div>

                {/* Other policies */}
                <section aria-labelledby="other-policies" className="mt-14 max-w-3xl md:ml-[17rem] lg:ml-[19rem]">
                    <h2 id="other-policies" className="text-xl font-black text-[#f4f1e8] mb-4">
                        Other policies
                    </h2>
                    <ul className="grid sm:grid-cols-2 gap-4">
                        {others.map((p) => (
                            <li key={p.to}>
                                <Link
                                    to={p.to}
                                    onClick={() => window.scrollTo(0, 0)}
                                    className="cosmic-tile block px-5 py-4 group"
                                >
                                    <span className="block font-black text-[#f4f1e8] group-hover:text-[#8fd8ff]">
                                        {p.label}
                                    </span>
                                    <span className="block text-sm text-[#b9b1d9] mt-0.5">{p.note}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </motion.div>
    );
};

export default LegalPage;
