const { faker } = require('@faker-js/faker');

export const makeProduct = () => {
  const category = faker.commerce.department();
  return {
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: Number(faker.commerce.price({ min: 5, max: 999, dec: 2 })),
    category,
    brand: faker.company.name(),
  };
};


export function mount(el) {
    el.innerHTML = `
    <h1>Products</h1>
    <ul id="products-list"></ul>
    `;
    const productsList = document.getElementById('products-list');
    const productItems = Array.from({ length: 5 }).map(() => makeProduct());
    productItems.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - ${item.price}`;
        li.style.cursor = 'pointer';
        li.onclick = () => {
            const event = new CustomEvent('product:selected', {
                detail: item,
            });
            el.dispatchEvent(event);
        }
        productsList.appendChild(li);
    });


}

const el = document.getElementById('dev-products');

mount(el);