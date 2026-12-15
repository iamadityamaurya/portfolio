import { useEffect, useState } from 'react';
import { ArrowUpRight, GitMerge, GitPullRequest, GitPullRequestClosed } from 'lucide-react';

const pullroomUrl = 'https://pullroom.adityamaurya.dev/';
const feedUrl = 'https://api.github.com/search/issues?q=is%3Apr+author%3Aiamadityamaurya&sort=updated&order=desc&per_page=3';
const formatDate = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });

const states = {
    merged: { label: 'Merged', Icon: GitMerge },
    open: { label: 'Open', Icon: GitPullRequest },
    closed: { label: 'Closed', Icon: GitPullRequestClosed },
};

export default function PullroomEmbed() {
    const [feed, setFeed] = useState({ status: 'loading', items: [] });

    useEffect(() => {
        const controller = new AbortController();

        async function loadContributions() {
            try {
                const response = await fetch(feedUrl, {
                    headers: { Accept: 'application/vnd.github+json' },
                    credentials: 'omit',
                    signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
                });
                if (!response.ok) throw new Error('GitHub unavailable');
                const { items } = await response.json();
                if (!controller.signal.aborted) setFeed({ status: 'ready', items });
            } catch {
                if (!controller.signal.aborted) setFeed({ status: 'error', items: [] });
            }
        }

        void loadContributions();
        return () => controller.abort();
    }, []);

    const { status, items } = feed;

    return (
        <section id="open-source" className="pullroom-embed" aria-labelledby="pullroom-heading">
            <div className="pullroom-intro">
                <h2 id="pullroom-heading" className="display">Open source</h2>
                <a className="pullroom-cta" href={pullroomUrl} target="_blank" rel="noopener noreferrer">
                    View Pullroom <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            </div>

            <div className="pullroom-feed" aria-busy={status === 'loading'}>
                <h3>Recent pull requests</h3>
                {status === 'loading' && <p role="status">Loading contributions…</p>}
                {status === 'error' && <p role="status">GitHub couldn’t load recent contributions. Open Pullroom to see the activity.</p>}
                {status === 'ready' && items.length === 0 && <p>No recent public pull requests.</p>}
                {items.length > 0 && (
                    <ul className="pullroom-list">
                        {items.map((item) => {
                            const state = item.pull_request?.merged_at ? 'merged' : item.state;
                            const { label, Icon } = states[state] ?? states.closed;
                            const repository = item.repository_url.split('/').slice(-2).join('/');

                            return (
                                <li key={item.id}>
                                    <a className="pullroom-row" href={item.html_url} target="_blank" rel="noopener noreferrer">
                                        <span className="pullroom-copy">
                                            <span className="pullroom-title">{item.title}</span>
                                            <span className="pullroom-meta">{repository} #{item.number}</span>
                                        </span>
                                        <span className="pullroom-details">
                                            <span className="pullroom-state" data-state={state}>
                                                <Icon size={14} aria-hidden="true" />{label}
                                            </span>
                                            <time dateTime={item.updated_at}>{formatDate.format(new Date(item.updated_at))}</time>
                                        </span>
                                        <ArrowUpRight className="pullroom-arrow" size={17} aria-hidden="true" />
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </section>
    );
}
