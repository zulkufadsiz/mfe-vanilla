// const mount = async () =>  import('users/UsersPage');
const mountProducts = async () => import('products/ProductsPage');
const mountUsers = async () => import('users/UsersPage');
const mountOrders = async () => import('orders/OrdersPage');

mountProducts();
mountUsers();
mountOrders();
console.log('Bootstraping container');