export const theme = {
  colors: {
    // New primary palette (deep purple to teal gradient)
    primary: '#6E45E2',       // Vibrant purple
    primaryLight: '#8A63E8',  // Lighter purple
    primaryDark: '#4D2BB5',   // Deep purple

    // Complementary secondary (teal)
    secondary: '#88D3CE',     
    secondaryLight: '#A8E6E1',
    secondaryDark: '#68BAB5',

    // Gradient combinations
    gradients: {
      primary: ['#6E45E2', '#88D3CE'],  // Purple to teal
      secondary: ['#8A2BE2', '#00BFFF'], // Purple to blue
      success: ['#4CAF50', '#81C784'],   // Green gradient
      warning: ['#FFA000', '#FFC107'],   // Amber gradient
      error: ['#D32F2F', '#F44336'],     // Red gradient
    },

    // Status colors (more vibrant)
    success: '#4CAF50',       // Green
    successLight: '#81C784',
    successDark: '#388E3C',

    accent: '#8A2BE2',        // Bright purple accent
    warning: '#FFA000',       // Amber
    warningLight: '#FFC107',
    warningDark: '#FF8F00',

    error: '#D32F2F',         // Red
    errorLight: '#F44336',
    errorDark: '#B71C1C',

    // Gray scale (cool tones with deeper contrast)
    gray: {
      50: '#FAFAFF',          // Very light purple tint
      100: '#F5F7FA',
      200: '#E3E9EF',
      300: '#CCD4DB',
      400: '#9EA7B3',
      500: '#6B778C',
      600: '#4D5666',
      700: '#353F4F',
      800: '#212B36',
      900: '#0F172A',         // Matches dark background
    },

    black: '#121212',         // Soft black
    white: '#FFFFFF',

    background: {
      light: '#F8FAFC',       // Very light blue-gray
      dark: '#0f0c29',        // Deep navy (from auth screen)
      darker: '#0A081F',      // Even deeper variant
    },
  },

  // Enhanced spacing system
  spacing: {
    xxs: 2,
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },

  // Border radius (expanded)
  borderRadius: {
    none: 0,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    round: 9999,
  },

  // Typography with modern font stack
  fontSize: {
    xxs: 10,
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 30,
    display: 36,
    hero: 48,
  },

  fontWeight: {
    thin: '100',
    extralight: '200',
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },

  // Enhanced shadows with purple/teal undertones
  shadow: {
    xs: {
      shadowColor: '#6E45E2',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 1,
      elevation: 1,
    },
    small: {
      shadowColor: '#6E45E2',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 2,
    },
    medium: {
      shadowColor: '#6E45E2',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 4,
    },
    large: {
      shadowColor: '#6E45E2',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.2,
      shadowRadius: 10,
      elevation: 8,
    },
    xl: {
      shadowColor: '#6E45E2',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.25,
      shadowRadius: 15,
      elevation: 12,
    },
    inner: {
      shadowColor: '#6E45E2',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 2,
      shadowInner: true,
    },
  },

  // New additions for modern UI
  blur: {
    thin: 10,
    medium: 20,
    thick: 40,
  },

  // Animation constants
  animation: {
    quick: 200,
    standard: 400,
    entering: 600,
    exiting: 500,
    bounce: 800,
  },
};