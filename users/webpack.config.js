const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;


module.exports = {
mode: 'development',
devServer: { port: 8083 },
entry: './src/index.js',
output: { publicPath: 'http://localhost:8083/' },
plugins: [
new ModuleFederationPlugin({
name: 'users',
filename: 'remoteEntry.js',
exposes: { './UsersPage': './src/index.js' },
}),
new HtmlWebpackPlugin({ template: './public/index.html' }),
],
};