// const mount = async () =>  import('users/UsersPage');
const mountProducts = async () => import('products/ProductsPage');
const mountUsers = async () => import('users/UsersPage');
const mountOrders = async () => import('orders/OrdersPage');



mountProducts(document.getElementById('mfe-products'));
mountUsers(document.getElementById('mfe-user'));
mountOrders(document.getElementById('mfe-orders'));
console.log('Bootstraping container');