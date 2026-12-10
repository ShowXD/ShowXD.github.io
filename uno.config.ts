import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetWind3,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

// Single source of design tokens. DESIGN.md documents their intent; utility
// classes come from `theme` and every token is also exposed as a CSS variable.

const colors = {
  canvas: '#0b0d10',
  surface: {
    1: '#121519',
    2: '#171b20',
    3: '#1d2228',
  },
  line: {
    subtle: '#22272e',
    strong: '#323942',
  },
  ink: {
    DEFAULT: '#e6e9ee',
    secondary: '#a3abb7',
    tertiary: '#7c8591',
  },
  accent: {
    DEFAULT: '#7fa7d1',
    hover: '#a3c1e2',
    contrast: '#0b0d10',
  },
}

const fonts = {
  sans: 'Inter, "PingFang TC", "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace',
}

const radius = { sm: '6px', md: '8px', lg: '12px', full: '9999px' }

const motion = {
  'duration-fast': '120ms',
  'duration-base': '200ms',
  'ease-standard': 'cubic-bezier(0.2, 0, 0, 1)',
}

const zIndex = { 'navbar': '100', 'overlay': '200', 'skip-link': '300' }

function flatten(prefix: string, tokens: Record<string, unknown>): string[] {
  return Object.entries(tokens).flatMap(([key, value]) => {
    const name = key === 'DEFAULT' ? prefix : `${prefix}-${key}`
    return typeof value === 'object' && value !== null
      ? flatten(name, value as Record<string, unknown>)
      : [`${name}: ${value};`]
  })
}

const rootVariables = [
  ...flatten('--color', colors),
  ...flatten('--font', fonts),
  ...flatten('--radius', radius),
  ...flatten('-', motion),
  ...flatten('--z', zIndex),
]

export default defineConfig({
  content: {
    pipeline: {
      // src/data holds icon class names (e.g. social links); plain .ts files are not scanned by default.
      include: [/\.(vue|[jt]sx|html)($|\?)/, /src[\\/]data[\\/].*\.ts$/],
    },
  },
  presets: [
    presetWind3(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      warn: true,
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
      },
    }),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
  preflights: [
    { getCSS: () => `:root { ${rootVariables.join(' ')} }` },
  ],
  theme: {
    colors,
    fontFamily: fonts,
    borderRadius: radius,
  },
  shortcuts: {
    // Layout
    'container-page': 'mx-auto w-full max-w-[1120px] px-4 min-[480px]:px-6',
    'reading-width': 'max-w-[720px]',

    // Typography scale (DESIGN.md front matter). CJK overrides live in main.css.
    'type-display': 'font-sans font-600 text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.08] tracking-[-0.03em] text-ink',
    'type-title-lg': 'font-600 text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.15] tracking-[-0.02em] text-ink',
    'type-card-title': 'font-600 text-[1.125rem] leading-[1.35] tracking-[-0.01em] text-ink',
    'type-body-lg': 'text-[1.125rem] leading-[1.6]',
    'type-body': 'text-base leading-[1.65]',
    'type-body-sm': 'text-sm leading-[1.6]',
    'type-caption': 'text-[0.8125rem] leading-[1.5]',
    'type-label': 'text-sm font-500 leading-[1.2]',
    'type-eyebrow': 'font-mono text-xs leading-[1.4] tracking-[0.08em] uppercase text-ink-tertiary',
    'type-meta': 'font-mono text-[0.8125rem] leading-[1.5] text-ink-tertiary',

    // Components
    'section-block': 'border-t border-line-subtle py-16 md:py-24',
    'card': 'bg-surface-1 border border-line-subtle rounded-lg p-6',
    'tag': 'inline-flex items-center px-2 py-0.5 rounded-sm border border-line-subtle type-caption text-ink-secondary',
    'text-link': 'text-accent underline-offset-4 decoration-1 hover:(text-accent-hover underline) focus-visible:underline transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]',
    'btn': 'inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-md type-label transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]',
    'btn-primary': 'btn bg-accent text-accent-contrast hover:bg-accent-hover',
    'btn-secondary': 'btn bg-surface-1 text-ink border border-line-strong hover:bg-surface-2',
  },
})
