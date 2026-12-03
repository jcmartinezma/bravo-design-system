import type { CSSProperties } from 'react';

const styles = [
  { token: 'typo.heading.1', css: '--typo-heading-1', sample: 'Page title', use: 'Page titles (h1)' },
  { token: 'typo.heading.2', css: '--typo-heading-2', sample: 'Section title', use: 'Section titles (h2)' },
  { token: 'typo.heading.3', css: '--typo-heading-3', sample: 'Subsection title', use: 'Subsection titles (h3)' },
  { token: 'typo.heading.4', css: '--typo-heading-4', sample: 'Minor heading', use: 'Minor headings (h4)' },
  {
    token: 'typo.body',
    css: '--typo-body',
    sample: 'Paragraphs and descriptions for reading.',
    use: 'Paragraphs and descriptions',
  },
  {
    token: 'typo.body-small',
    css: '--typo-body-small',
    sample: 'Tables, forms, cards, and menus.',
    use: 'Default body for dashboards',
  },
  { token: 'typo.label', css: '--typo-label', sample: 'Form label', use: 'Form labels, buttons, navigation' },
  { token: 'typo.caption', css: '--typo-caption', sample: 'Caption', use: 'Captions and fine print' },
  { token: 'typo.overline', css: '--typo-overline', sample: 'Overline', use: 'Small labels above a title' },
  { token: 'typo.code', css: '--typo-code', sample: 'const token = "typo.code"', use: 'Inline code and monospace' },
] as const;

const rowStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'minmax(9rem, 14rem) 1fr',
  gap: 'var(--spacing-md, 1rem)',
  alignItems: 'baseline',
  padding: 'var(--spacing-sm, 0.75rem) 0',
  borderBottom: '1px solid var(--color-border-neutral-base-idle-default, #d1d7e0)',
};

const metaStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.125rem',
  minWidth: 0,
};

const nameStyle: CSSProperties = {
  fontFamily: 'var(--text-face-mono, "IBM Plex Mono", monospace)',
  fontSize: 'var(--text-size-xs, 0.75rem)',
  color: 'var(--color-text-neutral-base-idle-subtle, #5c6578)',
};

const useStyle: CSSProperties = {
  fontFamily: 'var(--text-face-base, Asap, sans-serif)',
  fontSize: 'var(--text-size-xs, 0.75rem)',
  lineHeight: 'var(--text-leading-xs, 1.2)',
  color: 'var(--color-text-neutral-base-idle-subtle, #5c6578)',
};

/** Renders each composite text style from tokens.css. */
export function TypeSpecimen() {
  return (
    <div>
      {styles.map((style) => (
        <div key={style.token} style={rowStyle}>
          <div style={metaStyle}>
            <code style={nameStyle}>{style.token}</code>
            <span style={useStyle}>{style.use}</span>
          </div>
          <p style={{ margin: 0, font: `var(${style.css})`, color: 'var(--color-text-neutral-base-idle-default, #282b3c)' }}>
            {style.sample}
          </p>
        </div>
      ))}
    </div>
  );
}
