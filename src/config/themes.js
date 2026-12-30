export const themes = {
  forestGreen: { primary: '#214e3b', primaryDark: '#153829', accent: '#b8d96b', soft: '#edf4ef', ink: '#17231d' },
  deepNavy: { primary: '#17365d', primaryDark: '#102642', accent: '#e3b85c', soft: '#edf2f8', ink: '#172333' },
  industrialBlue: { primary: '#245b78', primaryDark: '#173e54', accent: '#e2a84a', soft: '#edf4f7', ink: '#1c2930' },
  graphite: { primary: '#39434a', primaryDark: '#252d32', accent: '#d9a441', soft: '#f0f2f3', ink: '#20272b' },
  burgundy: { primary: '#713b48', primaryDark: '#4c2630', accent: '#d6b16b', soft: '#f7eff1', ink: '#2a2023' },
  teal: { primary: '#176b68', primaryDark: '#104b49', accent: '#e4bd69', soft: '#eaf5f3', ink: '#172927' },
  cobalt: { primary: '#304f9a', primaryDark: '#20366b', accent: '#e7b84e', soft: '#eef1fa', ink: '#1c2437' },
  copper: { primary: '#8a5136', primaryDark: '#603824', accent: '#d7b16c', soft: '#f8f0eb', ink: '#30251f' },
  plum: { primary: '#59436f', primaryDark: '#3d2c4e', accent: '#d7bd7b', soft: '#f3eff6', ink: '#28212f' },
  slate: { primary: '#526578', primaryDark: '#354655', accent: '#d7b56e', soft: '#eff3f6', ink: '#202a32' }
};
export function applyTheme(name) {
  const theme = themes[name] || themes.forestGreen;
  Object.entries(theme).forEach(([key, value]) => document.documentElement.style.setProperty(`--${key}`, value));
}
