import React from 'react';

const Pagination = ({ page, totalPages, onChange }) => {
    if (totalPages <= 1) return null;

    // Show the pages around the current one, plus the first and last.
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
        (n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1,
    );

    return (
        <nav className="flex flex-wrap justify-center gap-2 mt-10" aria-label="Pages">
            <button className="btn" aria-label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1)}>
                &lt;
            </button>
            {pages.map((n, i) => (
                <React.Fragment key={n}>
                    {i > 0 && n - pages[i - 1] > 1 && <span className="self-center px-1">…</span>}
                    <button
                        className={`btn ${n === page ? 'btn-neutral' : ''}`}
                        aria-label={`Page ${n}`}
                        aria-current={n === page ? 'page' : undefined}
                        onClick={() => onChange(n)}
                    >
                        {n}
                    </button>
                </React.Fragment>
            ))}
            <button className="btn" aria-label="Next page" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
                &gt;
            </button>
        </nav>
    );
};

export default Pagination;
