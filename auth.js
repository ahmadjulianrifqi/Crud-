/* js/auth.js
   Simple auth module using localStorage.
   - stores users list in "users"
   - stores current logged-in user in "currentUser"
   - migrates legacy "user" key to "currentUser" automatically
   - ensures a default admin exists
*/
(function(){
  const DEFAULT_ADMIN = { name: 'Admin Belandja', email: 'admin@belandja.com', password: 'admin123', role: 'admin' };

  function getUsers(){
    try { return JSON.parse(localStorage.getItem('users')) || []; } catch(e){ return []; }
  }
  function saveUsers(users){
    localStorage.setItem('users', JSON.stringify(users));
  }

  function ensureDefaultAdmin(){
    const users = getUsers();
    if(!users.some(u => u.role === 'admin')){
      users.push(DEFAULT_ADMIN);
      saveUsers(users);
    }
  }

  // migrate legacy "user" key -> "currentUser"
  function migrateLegacyCurrentUser(){
    try {
      const legacy = JSON.parse(localStorage.getItem('user') || 'null');
      if(legacy && !localStorage.getItem('currentUser')){
        localStorage.setItem('currentUser', JSON.stringify(legacy));
      }
    } catch(e){}
  }

  function register({ name, email, password, role = 'user' }){
    if(!email || !password) return { ok: false, msg: 'Email & password wajib diisi' };
    const users = getUsers();
    if(users.some(u => u.email.toLowerCase() === email.toLowerCase())){
      return { ok: false, msg: 'Email sudah terdaftar' };
    }
    const newUser = { name: name || email.split('@')[0], email, password, role };
    users.push(newUser);
    saveUsers(users);
    return { ok: true, user: newUser };
  }

  function login(email, password){
    const users = getUsers();
    const u = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if(!u) return { ok: false, msg: 'Email atau password salah' };
    localStorage.setItem('currentUser', JSON.stringify(u));
    // keep legacy compatibility - also write "user" (optional)
    localStorage.setItem('user', JSON.stringify(u));
    return { ok: true, user: u };
  }

  function logout(){
    localStorage.removeItem('currentUser');
    // keep or remove legacy key too:
    localStorage.removeItem('user');
  }

  function getCurrentUser(){
    migrateLegacyCurrentUser();
    try { return JSON.parse(localStorage.getItem('currentUser') || 'null'); }
    catch(e){ return null; }
  }

  // expose
  window.auth = {
    init: function(){ ensureDefaultAdmin(); migrateLegacyCurrentUser(); },
    getUsers,
    register,
    login,
    logout,
    getCurrentUser
  };

  // initialize right away
  window.auth.init();
})();