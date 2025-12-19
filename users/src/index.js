const { faker } = require('@faker-js/faker');

let currentUser = faker.person.fullName()
        
export default function mount(el) {
        if (!el) return;
    // inline CSS
    el.style.cssText = [
        'display:inline-block',
        'padding:8px 12px',
        "background:#f3f4f6",
        'border-radius:6px',
        "font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
        'color:#111827',
        'border:1px solid #e5e7eb',
        'box-shadow:0 1px 2px rgba(0,0,0,0.04)',
        'cursor:default',
        'user-select:none'
    ].join(';');
   
    el.textContent = currentUser ? `Hi, ${currentUser}` : 'Sign in';
}



if(process.env.NODE_ENV === 'development'){
    const el = document.getElementById('dev-user');
    mount(el);
}

