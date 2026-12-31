const path = require('path');

// Emit a static index.html referencing the app bundle. This replaces
// html-webpack-plugin, whose html-minifier-terser dependency has
// unpatched Dependabot alerts.
class IndexHtmlPlugin {
  apply(compiler) {
    const { RawSource } = compiler.webpack.sources;
    compiler.hooks.thisCompilation.tap('IndexHtmlPlugin', (compilation) => {
      compilation.hooks.processAssets.tap(
        {
          name: 'IndexHtmlPlugin',
          stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONS,
        },
        () => {
          const html = [
            '<!DOCTYPE html>',
            '<html>',
            '<head>',
            '<meta charset="utf-8">',
            '<title>reversi</title>',
            '<meta name="viewport" content="width=device-width, initial-scale=1">',
            '<script defer src="app.bundle.js"></script>',
            '</head>',
            '<body></body>',
            '</html>',
            '',
          ].join('\n');
          compilation.emitAsset('index.html', new RawSource(html));
        },
      );
    });
  }
}

module.exports = {
  entry: {
    app: './src/index.ts',
  },
  devtool: 'inline-source-map',
  devServer: {
    static: './docs'
  },
  plugins: [
    new IndexHtmlPlugin(),
  ],
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js']
  },
  output: {
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, 'docs')
  },
};
