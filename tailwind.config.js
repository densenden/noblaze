/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './screens/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // NoBlaze Brand Colors
        background: {
          dark: '#0A0A0A',
          light: '#F5F5F5',
        },
        surface: {
          dark: '#1A1A1A',
          'dark-alt': '#2A2A2A',
          light: '#FFFFFF',
          'light-alt': '#E5E5E5',
        },
        accent: {
          primary: '#D4A853',
          'primary-light': '#E5B75F',
          secondary: '#C97B4A',
        },
        text: {
          primary: {
            dark: '#FFFFFF',
            light: '#000000',
          },
          secondary: {
            dark: '#888888',
            light: '#666666',
          },
        },
        success: '#4CAF50',
        error: '#F44336',
        warning: '#FF9800',
        border: {
          dark: 'rgba(255,255,255,0.1)',
          light: 'rgba(0,0,0,0.1)',
        },
      },
      spacing: {
        // 8px base spacing system
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        // Numeric shortcuts
        '0.5': '4px',
        '1': '8px',
        '1.5': '12px',
        '2': '16px',
        '2.5': '20px',
        '3': '24px',
        '4': '32px',
        '5': '40px',
        '6': '48px',
        '8': '64px',
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '12px',
        md: '12px',
        lg: '16px',
        full: '9999px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        'inter': ['Inter', 'system-ui', 'sans-serif'],
        'inter-medium': ['Inter-Medium', 'system-ui', 'sans-serif'],
        'inter-semibold': ['Inter-SemiBold', 'system-ui', 'sans-serif'],
        'inter-bold': ['Inter-Bold', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Display: 32-40px for hero text
        display: ['40px', { lineHeight: '1.1', fontWeight: '700' }],
        'display-sm': ['32px', { lineHeight: '1.1', fontWeight: '700' }],
        // Headings
        h1: ['28px', { lineHeight: '1.2', fontWeight: '600' }],
        h2: ['22px', { lineHeight: '1.3', fontWeight: '600' }],
        h3: ['18px', { lineHeight: '1.4', fontWeight: '500' }],
        // Body text
        body: ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        caption: ['14px', { lineHeight: '1.4', fontWeight: '400' }],
        small: ['12px', { lineHeight: '1.3', fontWeight: '400' }],
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      // Button heights for consistent sizing
      height: {
        'btn-sm': '32px',
        'btn-md': '44px',
        'btn-lg': '52px',
      },
      // Minimum tap target for accessibility
      minHeight: {
        'tap': '44px',
      },
      minWidth: {
        'tap': '44px',
      },
    },
  },
  plugins: [],
}
