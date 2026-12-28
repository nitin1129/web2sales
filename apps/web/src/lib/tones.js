// One colour per service group, used for icons, card edges and glows so the four
// groups are easy to tell apart. Class names are written out for Tailwind.
const TONES = {
  'get-found': {
    icon: 'bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/25',
    soft: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100',
    bar: 'from-sky-400 to-indigo-600',
    glow: 'bg-sky-400/20',
    hover: 'hover:border-indigo-300'
  },
  'get-leads': {
    icon: 'bg-gradient-to-br from-violet-500 to-[#4b3d8f] text-white shadow-lg shadow-violet-500/25',
    soft: 'bg-violet-50 text-violet-700 ring-1 ring-violet-100',
    bar: 'from-violet-400 to-[#4b3d8f]',
    glow: 'bg-violet-400/20',
    hover: 'hover:border-violet-300'
  },
  'convert-and-retain': {
    icon: 'bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-lg shadow-emerald-600/25',
    soft: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100',
    bar: 'from-emerald-400 to-teal-600',
    glow: 'bg-emerald-400/20',
    hover: 'hover:border-emerald-300'
  },
  'brand-and-content': {
    icon: 'bg-gradient-to-br from-fuchsia-500 to-rose-600 text-white shadow-lg shadow-rose-500/25',
    soft: 'bg-rose-50 text-rose-700 ring-1 ring-rose-100',
    bar: 'from-fuchsia-400 to-rose-500',
    glow: 'bg-rose-400/20',
    hover: 'hover:border-rose-300'
  }
};

export const toneOf = (groupSlug) => TONES[groupSlug] || TONES['get-leads'];
