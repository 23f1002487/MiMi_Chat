module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@': './src',
          '@/components': './src/components',
          '@/screens': './src/screens',
          '@/spaces': './src/spaces',
          '@/ai-core': './src/ai-core',
          '@/messaging': './src/messaging',
          '@/storage': './src/storage',
          '@/types': './src/types',
          '@/utils': './src/utils',
          '@/assets': './src/assets',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};