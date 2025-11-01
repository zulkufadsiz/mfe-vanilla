const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;


module.exports = {
mode: 'development',
devServer: { port: 8082 },
entry: './src/index.js',
output: { publicPath: 'http://localhost:8082/' },
plugins: [
new ModuleFederationPlugin({
name: 'orders',
filename: 'remoteEntry.js',
exposes: { './OrdersPage': './src/index.js' },
}),
new HtmlWebpackPlugin({ template: './public/index.html' }),
],
};