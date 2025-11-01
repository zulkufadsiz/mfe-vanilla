const { faker } = require('@faker-js/faker');

let currentUser = faker.person.fullName()
        
export default function mount(el) {
   
    el.textContent = currentUser ? `Hi, ${currentUser}` : 'Sign in';
}

const el = document.getElementById('dev-user');

mount(el);