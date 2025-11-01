const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;


module.exports = {
mode: 'development',
devServer: { port: 8080, historyApiFallback: true },
entry: './src/bootstrap.js',
output: { publicPath: 'http://localhost:8080/' },
plugins: [
new ModuleFederationPlugin({
name: 'container',
remotes: {
// products: 'products@http://localhost:8081/remoteEntry.js',
// orders: 'orders@http://localhost:8082/remoteEntry.js',
users: 'users@http://localhost:8083/remoteEntry.js',
},
shared: {},
}),
new HtmlWebpackPlugin({ template: './public/index.html' }),
],
};