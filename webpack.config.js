// webpack.config.js
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { SourceMapDevToolPlugin } = require('webpack');

module.exports = {
  mode: process.env.NODE_ENV || 'development',
  entry: { app: path.resolve(__dirname, 'src/app.js') },

  output: {
    filename: 'js/[name].bundle.js',
    path: path.resolve(__dirname, 'static/_bundles'), // 👈 aislado
    publicPath: '/_bundles/',
    clean: true, // limpia SOLO static/_bundles
  },

  module: {
    rules: [
      {
        test: /\.css$/i,
        use: [MiniCssExtractPlugin.loader, 'css-loader', 'postcss-loader'],
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: 'asset/resource',
        generator: { filename: 'images/[name][ext]' },
        exclude: [
          path.resolve(__dirname, 'src/icons'),
          path.resolve(__dirname, 'src/images'), // 👈 imágenes “de sitio”
        ],
      },
      {
        test: /\.(ttf|eot|woff2?)$/i,
        type: 'asset/resource',
        generator: { filename: 'fonts/[name][ext]' },
      },
    ],
  },

  resolve: { extensions: ['.js', '.jsx', '.css'] },

  plugins: [
    new MiniCssExtractPlugin({ filename: 'css/[name].css' }),
    new SourceMapDevToolPlugin({ filename: '[file].map' }),
    new CopyWebpackPlugin({
      patterns: [
        { from: 'src/fonts', to: 'fonts', noErrorOnMissing: true },
        // Copia a static/images (fuera de _bundles) para que Hugo las sirva en /images/...
        { from: 'src/images', to: path.resolve(__dirname, 'static/images'), noErrorOnMissing: true },
        { from: 'src/fonts', to: path.resolve(__dirname, 'static/fonts'), noErrorOnMissing: true },
        { from: 'src/public', to: '.', noErrorOnMissing: true },
      ],
    }),
  ],

  optimization: {
    minimizer: ['...', new CssMinimizerPlugin()],
  },

  performance: { hints: false },
};
