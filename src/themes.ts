export interface Theme {
  name: string;
  backgroundColor: string;
  textColor: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
}

export const themes: Record<string, Theme> = {
  all: {
    name: 'all',
    backgroundColor: '#ffffff',
    textColor: '#000000',
    primaryColor: '#6c757d',
    secondaryColor: '#adb5bd',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, \'.SF NS Text\', \'.Helvetica Neue\', Arial, sans-serif'
  },
  margarita: {
    name: 'margarita',
    backgroundColor: '#f0f8e8',
    textColor: '#3d403a',
    primaryColor: '#22c55e',
    secondaryColor: '#f97316',
    fontFamily: 'Comic Sans MS, cursive, sans-serif'
  },
  salsa: {
    name: 'salsa',
    backgroundColor: '#fdecec',
    textColor: '#412a2a',
    primaryColor: '#ef4444',
    secondaryColor: '#f59e0b',
    fontFamily: 'Georgia, serif'
  },
  brewery: {
    name: 'brewery',
    backgroundColor: '#fef9e7',
    textColor: '#422d1a',
    primaryColor: '#ca8a04',
    secondaryColor: '#1f2937',
    fontFamily: 'Helvetica, sans-serif'
  },
  mocktail: {
    name: 'mocktail',
    backgroundColor: '#f0f9ff',
    textColor: '#1e293b',
    primaryColor: '#38bdf8',
    secondaryColor: '#ec4899',
    fontFamily: 'Verdana, sans-serif'
  }
};