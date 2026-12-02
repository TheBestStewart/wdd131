//localStorage.setItem(key, value);
//localStorage.getitem(key);
//localStorage.removeItem(key);
//localStorage.clear();

const user = {name: 'John Doe', age: 30};
localStorage.setItem('user', JSON.stringify(user));
const getUser = JSON.parse(localStorage.getItem('user'));
console.log(getUser.name);