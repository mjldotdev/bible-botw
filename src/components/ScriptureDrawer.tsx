import React, { useEffect, useState } from 'react';
import type {
  BibleBookEntry,
  HeroPath,
  HeroWaypoint,
  OriginalLexeme,
  ReadingMode,
  ScripturePassage,
} from '../types/bible';
import { CheckOrbIcon, CloseIcon, HerosPathIcon } from './Icons';

interface ScriptureDrawerProps {
  book: BibleBookEntry;
  /** Optional active Hero's Path stop when opened via Hero's Path Mode */
  activeHero?: { path: HeroPath; waypoint: HeroWaypoint; index: number } | null;
  readingMode: ReadingMode;
  onChangeReadingMode: (mode: ReadingMode) => void;
  isIlluminated: boolean;
  onIlluminateBook: (bookId: string) => void;
  onDiscoverLexeme: (lexemeKey: string) => void;
  onLaunchHeroPath: (pathId: string) => void;
  onStepHero?: (delta: number) => void;
  onClose: () => void;
}

const LANGUAGE_LABELS: Record<ScripturePassage['language'], string> = {
  hebrew: 'Biblical Hebrew (Masoretic Text)',
  aramaic: 'Biblical Aramaic (Masoretic Text)',
  greek: 'Koine Greek (Original New Testament)',
};

export const ScriptureDrawer: React.FC<ScriptureDrawerProps> = ({
  book,
  activeHero,
  readingMode,
  onChangeReadingMode,
  isIlluminated,
  onIlluminateBook,
  onDiscoverLexeme,
  onLaunchHeroPath,
  onStepHero,
  onClose,
}) => {
  const passage: ScripturePassage = activeHero?.waypoint.passage ?? book.passage;
  const [selectedLexeme, setSelectedLexeme] = useState<OriginalLexeme | null>(passage.lexemes[0] ?? null);
  const [chosenOption, setChosenOption] = useState<number | null>(null);
  const [trialSolved, setTrialSolved] = useState<boolean>(isIlluminated);

  useEffect(() => {
    setSelectedLexeme(passage.lexemes[0] ?? null);
    setChosenOption(null);
    setTrialSolved(isIlluminated);
  }, [book.id, activeHero?.waypoint.id, isIlluminated, passage.lexemes]);

  const handleLexemeClick = (lex: OriginalLexeme) => {
    setSelectedLexeme(lex);
    onDiscoverLexeme(`${book.id}:${lex.transliteration}`);
  };

  const handleOptionSelect = (idx: number) => {
    setChosenOption(idx);
    if (idx === book.trial.correctIndex) {
      setTrialSolved(true);
      onIlluminateBook(book.id);
    }
  };

  const scriptClass = passage.language === 'greek' ? 'script-greek' : 'script-hebrew';

  return (
    <aside className="scripture-drawer" aria-label={`${book.name} Scripture & Original Text Explorer`}>
      <div className="drawer-header">
        <div>
          <h2 className="drawer-title">
            {activeHero ? `${activeHero.path.heroName} — ${activeHero.waypoint.title}` : book.name}
          </h2>
          <p className="drawer-subtitle">
            {activeHero ? (
              <>
                {activeHero.waypoint.ancientPlace} ({activeHero.waypoint.modernPlace}) · {activeHero.waypoint.yearLabel}
              </>
            ) : (
              <>
                <span className={book.language === 'greek' ? 'script-greek' : 'script-hebrew'} style={{ fontSize: '1.05rem', marginRight: 6 }}>
                  {book.originalTitle}
                </span>
                ({book.originalTitleTranslit}, “{book.originalTitleMeaning}”) · {book.primaryLocation} ({book.modernLocation})
              </>
            )}
          </p>
        </div>
        <button
          type="button"
          className="rail-btn"
          style={{ width: 34, height: 34, flexShrink: 0 }}
          onClick={onClose}
          aria-label="Close scroll panel"
        >
          <CloseIcon size={16} />
        </button>
      </div>

      <div className="drawer-body">
        {/* Status & Linked Hero Path Action */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.8rem',
              color: isIlluminated ? 'var(--cyan-relic)' : 'var(--amber-covenant)',
              fontWeight: 500,
            }}
          >
            <CheckOrbIcon size={15} />
            {isIlluminated ? 'Scroll Illuminated (Cyan)' : 'Undiscovered Scroll — Explore Original Text'}
          </span>

          {book.heroPathId && (
            <button
              type="button"
              className="control-btn primary-emerald"
              onClick={() => onLaunchHeroPath(book.heroPathId!)}
            >
              <HerosPathIcon size={15} />
              Trace Hero&apos;s Path
            </button>
          )}
        </div>

        {/* Storytelling Narrative Context */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
            <h3 className="section-heading cyan" style={{ margin: 0 }}>
              {activeHero ? `Journey Stop ${activeHero.index + 1} of ${activeHero.path.waypoints.length} · ${activeHero.waypoint.scriptureRef}` : `${book.eraLabel} · ${book.chapters} Chapters`}
            </h3>
            {activeHero && onStepHero && (
              <div style={{ display: 'inline-flex', gap: 6 }}>
                <button
                  type="button"
                  className="control-btn"
                  disabled={activeHero.index <= 0}
                  onClick={() => onStepHero(-1)}
                >
                  Prev Stop
                </button>
                <button
                  type="button"
                  className="control-btn primary-emerald"
                  disabled={activeHero.index >= activeHero.path.waypoints.length - 1}
                  onClick={() => onStepHero(1)}
                >
                  Next Stop
                </button>
              </div>
            )}
          </div>
          <p className="prose-reading">{activeHero ? activeHero.waypoint.narrative : book.summary}</p>
        </section>

        {/* Study Reading Order Control — Original First is Default */}
        <div className="reading-mode-bar" role="group" aria-label="Scripture reading order">
          <button
            type="button"
            className="mode-btn"
            aria-pressed={readingMode === 'original-first'}
            onClick={() => onChangeReadingMode('original-first')}
          >
            Original First → ESV
          </button>
          <button
            type="button"
            className="mode-btn"
            aria-pressed={readingMode === 'interlinear'}
            onClick={() => onChangeReadingMode('interlinear')}
          >
            Interlinear Focus
          </button>
          <button
            type="button"
            className="mode-btn"
            aria-pressed={readingMode === 'esv-clean'}
            onClick={() => onChangeReadingMode('esv-clean')}
          >
            ESV Clean Read
          </button>
        </div>

        {/* 1. ORIGINAL TEXT & LEXICON LAYER (FIRST — BEFORE ENGLISH TRANSLATION) */}
        {readingMode !== 'esv-clean' && (
          <section className="original-script-box" aria-label="Original language scripture">
            <h3 className="section-heading">
              {LANGUAGE_LABELS[passage.language]} · {passage.reference}
            </h3>

            <div className={scriptClass} lang={passage.language === 'greek' ? 'el' : 'he'}>
              {passage.originalText}
            </div>

            <p className="translit-text">{passage.transliteration}</p>

            {/* Interactive Clickable Lexemes */}
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-sand)', marginBottom: 6 }}>
                Select an original word to inspect its root &amp; save to Compendium:
              </div>
              <div className="lexeme-grid">
                {passage.lexemes.map((lex) => {
                  const isActive = selectedLexeme?.transliteration === lex.transliteration;
                  return (
                    <button
                      key={`${lex.transliteration}-${lex.literalGloss}`}
                      type="button"
                      className="lexeme-chip"
                      aria-pressed={isActive}
                      onClick={() => handleLexemeClick(lex)}
                    >
                      <span
                        className={`lexeme-word ${passage.language === 'greek' ? 'script-greek' : 'script-hebrew'}`}
                        style={{ fontSize: passage.language === 'greek' ? '1.05rem' : '1.22rem', lineHeight: 1.35 }}
                      >
                        {lex.original}
                      </span>
                      <span className="lexeme-gloss">
                        {lex.transliteration} · “{lex.literalGloss}”
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedLexeme && (
                <div className="lexeme-inspector" role="region" aria-label="Selected word study">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
                    <strong style={{ color: 'var(--amber-covenant)', fontSize: '0.95rem' }}>
                      {selectedLexeme.transliteration} — “{selectedLexeme.literalGloss}”
                    </strong>
                    {selectedLexeme.grammar && (
                      <span style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{selectedLexeme.grammar}</span>
                    )}
                  </div>
                  <p className="prose-reading" style={{ fontSize: '1rem', marginTop: 6 }}>
                    {selectedLexeme.meaning}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 2. PRESERVED MEANING & CONTEXT ("NO LOST IN TRANSLATION") */}
        {readingMode !== 'esv-clean' && (
          <section className="nuance-box">
            <h3 className="section-heading cyan">Preserved Nuance (Before English Translation)</h3>
            <p className="prose-reading" style={{ fontSize: '1.05rem' }}>
              {passage.preservedNuance}
            </p>
            <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-sand)', marginBottom: 4 }}>
                Historical &amp; Geographical Context
              </div>
              <p className="prose-reading" style={{ fontSize: '1rem', color: 'var(--ink-sand)' }}>
                {passage.historicalContext}
              </p>
            </div>
          </section>
        )}

        {/* 3. ENGLISH STANDARD VERSION (ESV) TRANSLATION */}
        <section className="esv-box" aria-label="English Standard Version translation">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
            <h3 className="section-heading" style={{ color: 'var(--ink-parchment)' }}>
              English Standard Version (ESV) · {passage.reference}
            </h3>
            <a
              href={`https://www.esv.org/${encodeURIComponent(passage.reference.replace(/\s*\(.*?\)/g, '').split(';')[0].trim())}/`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: '0.78rem', color: 'var(--cyan-relic)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Read full chapter on ESV.org
            </a>
          </div>
          <blockquote className="esv-quote">“{passage.esvText}”</blockquote>
          <div className="esv-cite">
            Scripture quotation from The ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway.
          </div>
        </section>

        {/* 4. BOTW SHRINE-INSPIRED SCROLL TRIAL (ILLUMINATES WAYPOINT) */}
        <section className="trial-box" aria-label="Scroll Illumination Trial">
          <h3 className="section-heading" style={{ color: 'var(--emerald-path)' }}>
            {trialSolved ? 'Scroll Illuminated — Wisdom Confirmed' : 'Scroll Trial — Illuminate This Waypoint'}
          </h3>
          <p className="prose-reading" style={{ fontSize: '1.02rem' }}>
            {book.trial.prompt}
          </p>

          <div className="trial-options">
            {book.trial.options.map((opt, idx) => {
              const isCorrect = idx === book.trial.correctIndex;
              const isChosen = chosenOption === idx;
              let cls = 'trial-option';
              if (trialSolved && isCorrect) cls += ' correct';
              else if (isChosen && !isCorrect) cls += ' wrong';

              return (
                <button
                  key={opt}
                  type="button"
                  className={cls}
                  onClick={() => handleOptionSelect(idx)}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {trialSolved && (
            <p className="prose-reading" style={{ fontSize: '0.98rem', color: 'var(--emerald-path)', marginTop: 12 }}>
              {book.trial.insight}
            </p>
          )}
          {chosenOption !== null && chosenOption !== book.trial.correctIndex && !trialSolved && (
            <p style={{ fontSize: '0.84rem', color: 'var(--crimson-trial)', marginTop: 10 }}>
              Re-read the original-language lexicon above and try again to illuminate this scroll.
            </p>
          )}
        </section>
      </div>
    </aside>
  );
};
