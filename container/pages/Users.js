
const mountUser = async (el) => {
  try {
    const mod = await import('users/UsersPage');
    const mount = mod && (mod.default || mod);
    console.log('Mount user (dynamic)', mount);
    if (typeof mount === 'function') {
      return mount(el);
    }
    return mount;
  } catch (err) {
    console.error('Failed to load users/UsersPage', err);
    throw err;
  }
};

export default mountUser;