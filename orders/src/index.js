import { faker } from '@faker-js/faker';

const createOrderItem = () => ({
    id: faker.string.uuid(),
    date: faker.date.past(),
    productName: faker.commerce.productName(),
    price: faker.commerce.price(),
    amount: faker.number.int({ min: 1, max: 5 }),
});

const orderDetails = Array.from({ length: 5 }).map(() => createOrderItem());

// Inject stylesheet that lives next to this file
const addStylesheet = () => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    // resolves relative to this module (works in module/bundler environments)
    link.href = new URL('./styles.css', import.meta.url).href;
    document.head.appendChild(link);
};

addStylesheet();


const mount = (el) => {
    el.innerHTML = `
    <h2>Orders</h2>
    <ul id="orders-list" class="orders-list"></ul>
    `;
    const ordersList = document.getElementById('orders-list');
    orderDetails.forEach(order => {
        const li = document.createElement('li');
        li.className = 'order-item';
        li.textContent = `${order.productName} - ${order.amount} x $${order.price} (Order Date: ${new Date(order.date).toLocaleDateString()})`;
        ordersList.appendChild(li);
    });
}

if (process.env.NODE_ENV === 'development') {
    const el = document.getElementById('dev-orders');
    mount(el);
}


export default mount;