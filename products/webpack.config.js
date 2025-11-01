const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;


module.exports = {
mode: 'development',
devServer: { port: 8081 },
entry: './src/index.js',
output: { publicPath: 'http://localhost:8081/' },
plugins: [
new ModuleFederationPlugin({
name: 'products',
filename: 'remoteEntry.js',
exposes: { './ProductsPage': './src/index.js' },
}),
new HtmlWebpackPlugin({ template: './public/index.html' }),
],
};