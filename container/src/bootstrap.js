const mount = async () =>  import('users/UsersPage');


mount(document.getElementById('user-slot'));
console.log('Bootstraping container');