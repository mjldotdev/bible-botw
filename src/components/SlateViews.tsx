import React, { useMemo, useState } from 'react';
import { DIVISION_META } from '../data';
import { CARBON_AUDIT_SUMMARY } from '../data/checkpointLedger';
import { REGIONAL_TOWERS } from '../data/geography';
import type { BibleBookEntry, CanonDivision, HeroPath, PlayerProgress, StampType } from '../types/bible';
import { CheckOrbIcon, HerosPathIcon, StampPinIcon, TowerIcon } from './Icons';

interface BooksLogViewProps {
  books: BibleBookEntry[];
  illuminatedBooks: Set<string>;
  onOpenBookOnMap: (book: BibleBookEntry) => void;
  onLaunchHeroPath: (pathId: string) => void;
}

export const BooksLogView: React.FC<BooksLogViewProps> = ({
  books,
  illuminatedBooks,
  onOpenBookOnMap,
  onLaunchHeroPath,
}) => {
  const [query, setQuery] = useState('');
  const [testamentFilter, setTestamentFilter] = useState<'all' | 'old' | 'new'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      if (testamentFilter !== 'all' && b.testament !== testamentFilter) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.originalTitleTranslit.toLowerCase().includes(q) ||
        b.primaryLocation.toLowerCase().includes(q) ||
        b.modernLocation.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q)
      );
    });
  }, [books, query, testamentFilter]);

  const divisionsOrder: CanonDivision[] = [
    'pentateuch',
    'historical',
    'wisdom',
    'major-prophets',
    'minor-prophets',
    'gospels',
    'acts-paul',
    'general-revelation',
  ];

  return (
    <div className="slate-overlay-view" role="region" aria-label="Adventure Log of Biblical Books">
      <div className="slate-container">
        <div className="view-header">
          <div>
            <h1 className="view-title">Adventure Log — Canonical Scrolls</h1>
            <p className="view-lead">
              Explore every book as a mapped checkpoint with original Hebrew, Aramaic, or Koine Greek first, followed by ESV rendering and interactive illumination trials.
            </p>
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--cyan-relic)', fontWeight: 600 }} className="tabular-nums">
            {illuminatedBooks.size} / {books.length} Scrolls Illuminated
          </div>
        </div>

        <div className="filter-bar">
          <input
            type="search"
            className="search-input"
            placeholder="Search book, Hebrew/Greek title, ancient or modern place…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search canonical books"
          />
          {(['all', 'old', 'new'] as const).map((t) => (
            <button
              key={t}
              type="button"
              className={`control-btn ${testamentFilter === t ? 'primary-emerald' : ''}`}
              onClick={() => setTestamentFilter(t)}
            >
              {t === 'all' ? `All (${books.length})` : t === 'old' ? 'Old Testament' : 'New Testament'}
            </button>
          ))}
        </div>

        {divisionsOrder.map((div) => {
          const items = filtered.filter((b) => b.division === div);
          if (items.length === 0) return null;
          const meta = DIVISION_META[div];
          return (
            <section key={div} className="division-section">
              <h2 className="division-heading">
                <span>{meta.label}</span>
                <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-ui)', color: 'var(--ink-muted)', fontWeight: 400 }}>
                  {meta.range} · {items.length} books
                </span>
              </h2>

              <div className="books-grid">
                {items.map((book) => {
                  const illum = illuminatedBooks.has(book.id);
                  return (
                    <div key={book.id} className={`book-row-btn ${illum ? 'illuminated' : ''}`}>
                      <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                        <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem', color: 'var(--ink-parchment)' }}>
                          {book.order}. {book.name}
                        </strong>
                        <span
                          className={book.language === 'greek' ? 'script-greek' : 'script-hebrew'}
                          style={{ fontSize: book.language === 'greek' ? '0.96rem' : '1.15rem', color: 'var(--amber-covenant)', lineHeight: 1.2 }}
                        >
                          {book.originalTitle}
                        </span>
                      </div>

                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-sand)' }}>
                        “{book.originalTitleMeaning}” · {book.primaryLocation}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                        Modern: {book.modernLocation}
                      </div>

                      <div style={{ display: 'flex', gap: 8, marginTop: 8, width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                        <button
                          type="button"
                          className="control-btn"
                          onClick={() => onOpenBookOnMap(book)}
                        >
                          <CheckOrbIcon size={14} />
                          {illum ? 'Revisit Scroll' : 'Locate on Atlas'}
                        </button>
                        {book.heroPathId && (
                          <button
                            type="button"
                            className="control-btn primary-emerald"
                            onClick={() => onLaunchHeroPath(book.heroPathId!)}
                          >
                            <HerosPathIcon size={14} />
                            Hero&apos;s Path
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

interface CompendiumViewProps {
  books: BibleBookEntry[];
  heroPaths: HeroPath[];
  discoveredLexemes: Set<string>;
  onJumpToBook: (book: BibleBookEntry) => void;
  onLaunchHeroPath: (pathId: string) => void;
}

export const CompendiumView: React.FC<CompendiumViewProps> = ({
  books,
  heroPaths,
  discoveredLexemes,
  onJumpToBook,
  onLaunchHeroPath,
}) => {
  const [category, setCategory] = useState<'lexicon' | 'heroes' | 'places'>('lexicon');
  const [search, setSearch] = useState('');

  const allLexemes = useMemo(() => {
    const rows: Array<{
      key: string;
      book: BibleBookEntry;
      original: string;
      transliteration: string;
      literalGloss: string;
      meaning: string;
      grammar?: string;
    }> = [];
    for (const book of books) {
      for (const lex of book.passage.lexemes) {
        rows.push({
          key: `${book.id}:${lex.transliteration}`,
          book,
          ...lex,
        });
      }
    }
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.transliteration.toLowerCase().includes(q) ||
        r.literalGloss.toLowerCase().includes(q) ||
        r.meaning.toLowerCase().includes(q) ||
        r.book.name.toLowerCase().includes(q)
    );
  }, [books, search]);

  return (
    <div className="slate-overlay-view" role="region" aria-label="Biblical Compendium">
      <div className="slate-container">
        <div className="view-header">
          <div>
            <h1 className="view-title">Biblical Compendium</h1>
            <p className="view-lead">
              A living lexicon of original Hebrew, Aramaic, and Koine Greek terms, character Hero&apos;s Paths, and sacred sites connecting ancient geography to the modern world.
            </p>
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--amber-covenant)', fontWeight: 500 }} className="tabular-nums">
            {discoveredLexemes.size} Words Collected · {heroPaths.length} Hero&apos;s Paths
          </div>
        </div>

        <div className="filter-bar">
          <button
            type="button"
            className={`control-btn ${category === 'lexicon' ? 'primary-emerald' : ''}`}
            onClick={() => setCategory('lexicon')}
          >
            Original Words ({allLexemes.length})
          </button>
          <button
            type="button"
            className={`control-btn ${category === 'heroes' ? 'primary-emerald' : ''}`}
            onClick={() => setCategory('heroes')}
          >
            Hero&apos;s Paths ({heroPaths.length})
          </button>
          <button
            type="button"
            className={`control-btn ${category === 'places' ? 'primary-emerald' : ''}`}
            onClick={() => setCategory('places')}
          >
            Regional Towers ({REGIONAL_TOWERS.length})
          </button>
          {category === 'lexicon' && (
            <input
              type="search"
              className="search-input"
              placeholder="Filter lexicon (e.g. hesed, ruach, logos, shalom)…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          )}
        </div>

        {category === 'lexicon' && (
          <div className="books-grid">
            {allLexemes.map((item) => {
              const collected = discoveredLexemes.has(item.key);
              return (
                <div key={item.key} className={`book-row-btn ${collected ? 'illuminated' : ''}`}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'baseline', gap: 8 }}>
                    <span
                      className={item.book.language === 'greek' ? 'script-greek' : 'script-hebrew'}
                      style={{ fontSize: item.book.language === 'greek' ? '1.2rem' : '1.42rem', color: 'var(--amber-covenant)', lineHeight: 1.3 }}
                    >
                      {item.original}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: collected ? 'var(--cyan-relic)' : 'var(--ink-muted)' }}>
                      {item.book.name}
                    </span>
                  </div>
                  <strong style={{ fontSize: '0.92rem', color: 'var(--ink-parchment)' }}>
                    {item.transliteration} — “{item.literalGloss}”
                  </strong>
                  <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: '0.98rem', color: 'var(--ink-sand)', lineHeight: 1.5 }}>
                    {item.meaning}
                  </p>
                  <button
                    type="button"
                    className="control-btn"
                    style={{ marginTop: 8 }}
                    onClick={() => onJumpToBook(item.book)}
                  >
                    Open in {item.book.name}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {category === 'heroes' && (
          <div className="books-grid">
            {heroPaths.map((path) => (
              <div key={path.id} className="book-row-btn illuminated">
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'baseline' }}>
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: 'var(--emerald-path)' }}>
                    {path.heroName}
                  </strong>
                  <span style={{ fontSize: '0.88rem', color: 'var(--amber-covenant)' }}>{path.originalName}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  {path.originalNameTranslit} (“{path.originalNameMeaning}”) · {path.waypoints.length} mapped stops
                </div>
                <p style={{ margin: '4px 0 8px', fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--ink-sand)', lineHeight: 1.5 }}>
                  {path.summary}
                </p>
                <button
                  type="button"
                  className="control-btn primary-emerald"
                  onClick={() => onLaunchHeroPath(path.id)}
                >
                  <HerosPathIcon size={15} />
                  Play Hero&apos;s Path
                </button>
              </div>
            ))}
          </div>
        )}

        {category === 'places' && (
          <div className="books-grid">
            {REGIONAL_TOWERS.map((tower) => (
              <div key={tower.id} className="book-row-btn">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--cyan-relic)' }}>
                  <TowerIcon size={16} />
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>{tower.name}</strong>
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-parchment)' }}>{tower.ancientRegion}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--modern-border)' }}>Modern: {tower.modernRegions}</div>
                <p style={{ margin: '4px 0 0', fontFamily: 'var(--font-body)', fontSize: '0.98rem', color: 'var(--ink-sand)', lineHeight: 1.5 }}>
                  {tower.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface JournalViewProps {
  progress: PlayerProgress;
  totalBooks: number;
  onToggleFog: () => void;
  onToggleSound: () => void;
  onDeleteStamp: (stampId: string) => void;
  onResetProgress: () => void;
  onSyncAllTowers: () => void;
}

const STAMP_LABELS: Record<StampType, string> = {
  covenant: 'Covenant Star',
  trial: 'Trial / Battle',
  well: 'Spring / Well',
  temple: 'Altar / Temple',
  scroll: 'Scroll Insight',
  voyage: 'Sea Voyage',
};

export const JournalView: React.FC<JournalViewProps> = ({
  progress,
  totalBooks,
  onToggleFog,
  onToggleSound,
  onDeleteStamp,
  onResetProgress,
  onSyncAllTowers,
}) => {
  return (
    <div className="slate-overlay-view" role="region" aria-label="Pilgrim Journal and Settings">
      <div className="slate-container">
        <div className="view-header">
          <div>
            <h1 className="view-title">Pilgrim Journal &amp; Slate Settings</h1>
            <p className="view-lead">
              Track your illuminated scrolls, synchronized regional towers, personal map stamps, and exploration preferences. Progress saves automatically in your browser.
            </p>
          </div>
        </div>

        <div className="books-grid" style={{ marginBottom: 28 }}>
          <div className="book-row-btn illuminated">
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Regional Towers Synchronized</span>
            <strong className="tabular-nums" style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--cyan-relic)' }}>
              {progress.synchronizedTowers.length} / {REGIONAL_TOWERS.length}
            </strong>
          </div>
          <div className="book-row-btn illuminated">
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Scrolls Illuminated</span>
            <strong className="tabular-nums" style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--amber-covenant)' }}>
              {progress.illuminatedBooks.length} / {totalBooks}
            </strong>
          </div>
          <div className="book-row-btn illuminated">
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Original Words Inspected</span>
            <strong className="tabular-nums" style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--emerald-path)' }}>
              {progress.discoveredLexemes.length}
            </strong>
          </div>
          <div className="book-row-btn illuminated">
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Personal Atlas Stamps</span>
            <strong className="tabular-nums" style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--ink-parchment)' }}>
              {progress.stamps.length}
            </strong>
          </div>
        </div>

        <section className="division-section">
          <h2 className="division-heading">Exploration Preferences</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button type="button" className={`control-btn ${progress.explorerFog ? 'primary-emerald' : ''}`} onClick={onToggleFog}>
              {progress.explorerFog ? 'Explorer Fog: ON (Sync Towers to Clear)' : 'Explorer Fog: OFF (Full Atlas Revealed)'}
            </button>
            <button type="button" className={`control-btn ${progress.soundEnabled ? 'primary-emerald' : ''}`} onClick={onToggleSound}>
              {progress.soundEnabled ? 'Harmonic Slate Audio: ON' : 'Harmonic Slate Audio: Muted'}
            </button>
            <button type="button" className="control-btn" onClick={onSyncAllTowers}>
              Synchronize All 8 Towers
            </button>
            <button type="button" className="control-btn" style={{ borderColor: 'rgba(240, 108, 91, 0.5)', color: 'var(--crimson-trial)' }} onClick={onResetProgress}>
              Reset Saved Journey
            </button>
          </div>
        </section>

        <section className="division-section">
          <h2 className="division-heading">Keyboard &amp; Map Controls</h2>
          <p className="prose-reading" style={{ fontSize: '1rem', color: 'var(--ink-sand)' }}>
            Drag to pan, scroll or pinch to zoom, press <strong>X</strong> to toggle Hero&apos;s Path Mode, <strong>M</strong> to toggle the Modern Map Overlay, <strong>W/A/S/D</strong> or Arrow keys to walk in Pilgrim Mode, and <strong>Escape</strong> to close open scroll panels.
          </p>
        </section>

        <section className="division-section">
          <h2 className="division-heading">Saved Map Stamps ({progress.stamps.length})</h2>
          {progress.stamps.length === 0 ? (
            <p className="prose-reading" style={{ fontSize: '1rem', color: 'var(--ink-muted)' }}>
              No stamps placed yet. On the Atlas tab, click the Stamp Pin tool on the left rail to mark meaningful places and personal reflections on the map.
            </p>
          ) : (
            <div className="books-grid">
              {progress.stamps.map((s) => (
                <div key={s.id} className="book-row-btn">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--amber-covenant)', fontSize: '0.86rem' }}>
                      <StampPinIcon size={15} />
                      {STAMP_LABELS[s.type]}
                    </span>
                    <button type="button" className="control-btn" onClick={() => onDeleteStamp(s.id)}>
                      Remove
                    </button>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--ink-parchment)' }}>{s.note || 'Pinned reflection'}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }} className="tabular-nums">
                    {s.lat.toFixed(2)}°N, {s.lon.toFixed(2)}°E
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="division-section">
          <h2 className="division-heading">
            <span>Scholarship Verification Ledger ({CARBON_AUDIT_SUMMARY.model})</span>
            <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-ui)', color: 'var(--emerald-path)', fontWeight: 500 }}>
              {CARBON_AUDIT_SUMMARY.totalPassed}/{CARBON_AUDIT_SUMMARY.totalSlicesAudited} Verified Slices PASS
            </span>
          </h2>
          <p className="prose-reading" style={{ fontSize: '0.96rem', color: 'var(--ink-sand)', marginBottom: 12 }}>
            Each canonical division, original Hebrew/Aramaic/Koine Greek passage, ESV rendering, and Hero&apos;s Path coordinate set is audited independently by {CARBON_AUDIT_SUMMARY.model}. Full audit reports are saved in <code>docs/checkpoints/</code>.
          </p>
          <div className="books-grid">
            {CARBON_AUDIT_SUMMARY.divisions.map((row) => (
              <div key={row.division} className={`book-row-btn ${row.needsFixes === 0 && row.passed > 0 ? 'illuminated' : ''}`}>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.96rem', color: 'var(--ink-parchment)', textTransform: 'capitalize' }}>
                  {row.division.replace('-', ' & ')}
                </strong>
                <div style={{ fontSize: '0.82rem', color: row.needsFixes === 0 ? 'var(--emerald-path)' : 'var(--amber-covenant)' }} className="tabular-nums">
                  {row.passed}/{row.totalVerified} PASS {row.needsFixes > 0 ? `· ${row.needsFixes} refined` : ''}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="division-section">
          <h2 className="division-heading">Translation &amp; Scholarship Attribution</h2>
          <p className="prose-reading" style={{ fontSize: '0.98rem', color: 'var(--ink-sand)' }}>
            Original Hebrew and Biblical Aramaic passages follow the Masoretic Text tradition; New Testament passages follow Koine Greek critical texts (SBLGNT/NA28). English quotations are from The ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Geographic coastlines and modern national boundaries derive from Natural Earth 1:50m public domain data.
          </p>
        </section>
      </div>
    </div>
  );
};
