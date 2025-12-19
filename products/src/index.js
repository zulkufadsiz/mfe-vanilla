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


export default function mount(el) {
    el.innerHTML = `
    <style>
      #products-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
      #products-list li { padding: 12px; border: 1px solid #e1e1e1; border-radius: 6px; background: #fff; transition: box-shadow .12s; }
      #products-list li:hover { box-shadow: 0 6px 18px rgba(0,0,0,.08); }
      #products-list li .price { color: #1a7f37; font-weight: 600; margin-left: 8px; }
      h1 { font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; margin-bottom: 12px; }
    </style>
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

if (process.env.NODE_ENV === 'development') {
  const el = document.getElementById('dev-products');
  mount(el);
}