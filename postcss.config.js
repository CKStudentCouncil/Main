import autoprefixer from 'autoprefixer';
import pxtorem from 'postcss-pxtorem';

export default {
  plugins: [
    // Type sizes are written in px but shipped in rem, so text follows the
    // reader's browser text-size setting; layout stays in px.
    pxtorem({ rootValue: 16, propList: ['font', 'font-size'], mediaQuery: false, minPixelValue: 0, exclude: /node_modules/i }),
    autoprefixer({ overrideBrowserslist: ['last 4 Chrome versions', 'last 4 Firefox versions', 'last 4 Edge versions', 'last 4 Safari versions', 'last 4 Android versions', 'last 4 ChromeAndroid versions', 'last 4 FirefoxAndroid versions', 'last 4 iOS versions'] }),
  ],
};
