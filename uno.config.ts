import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetUno,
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

// Not mapped into `theme.borderRadius` yet: that would silently change the
// existing `rounded-*` utilities before the redesign (#6) replaces them.
const radius = { sm: '6px', md: '8px', lg: '12px', full: '9999px' }

const motion = {
  'duration-fast': '120ms',
  'duration-base': '200ms',
  'ease-standard': 'cubic-bezier(0.2, 0, 0, 1)',
}

const zIndex = { 'navbar': '100', 'overlay': '200', 'skip-link': '300' }

// shortcut: pre-redesign palette kept so the current UI still renders; delete in #6
// together with the legacy shortcuts below.
const legacy = {
  colors: {
    bg: { DEFAULT: '#0a0a1a', surface: '#12122a', elevated: '#1a1a3a', overlay: '#1e1e42' },
    primary: { DEFAULT: '#6C63FF', light: '#8B85FF', dark: '#4D45E0' },
    accent: { cyan: '#00D9FF', pink: '#FF6B9D', gold: '#FFD93D', green: '#43E97B' },
    text: { primary: '#E0E0FF', secondary: '#8888AA', muted: '#555577' },
  },
  variables: {
    'gradient-primary': 'linear-gradient(135deg, #6C63FF 0%, #00D9FF 100%)',
    'glow-primary': '0 0 30px rgba(108, 99, 255, 0.4)',
    'glow-cyan': '0 0 30px rgba(0, 217, 255, 0.4)',
    'z-cursor': '9999',
  },
}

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
  ...flatten('--color', legacy.colors),
  ...flatten('--font', fonts),
  ...flatten('--radius', radius),
  ...flatten('-', motion),
  ...flatten('--z', zIndex),
  ...flatten('-', legacy.variables),
]

export default defineConfig({
  presets: [
    presetUno(),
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
    colors: {
      ...legacy.colors,
      ...colors,
      accent: { ...legacy.colors.accent, ...colors.accent },
    },
    fontFamily: {
      ...fonts,
      display: fonts.sans,
    },
  },
  shortcuts: {
    'container-section': 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8',
    // Legacy shortcuts (see `legacy` above).
    'heading-xl': 'font-display font-700 text-4xl sm:text-5xl lg:text-6xl text-text-primary',
    'heading-lg': 'font-display font-600 text-3xl sm:text-4xl text-text-primary',
    'heading-md': 'font-display font-600 text-2xl sm:text-3xl text-text-primary',
    'body-text': 'font-sans text-base text-text-secondary leading-relaxed',
    'gradient-primary': 'bg-gradient-to-r from-primary to-accent-cyan bg-clip-text text-transparent',
    'gradient-pink': 'bg-gradient-to-r from-accent-pink to-primary bg-clip-text text-transparent',
    'glass-card': 'bg-bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl',
    'glow-card': 'glass-card transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(108,99,255,0.15)]',
    'btn-primary': 'px-6 py-3 rounded-xl font-600 text-white bg-gradient-to-r from-primary to-accent-cyan hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(108,99,255,0.5)]',
    'btn-outline': 'px-6 py-3 rounded-xl font-600 text-primary border border-primary/50 hover:bg-primary/10 transition-all duration-300',
    'tech-tag': 'px-3 py-1 rounded-full text-xs font-500 bg-primary/15 text-primary border border-primary/30',
    'section-base': 'py-20 sm:py-24',
  },
})
