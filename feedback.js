const get = id => document.getElementById(id);
const cookiePath = location.pathname.replace(/[^/]*$/, '');
function read(name) {
  const entry = document.cookie.split('; ').find(item => item.startsWith(name + '='));
  return entry ? decodeURIComponent(entry.slice(name.length + 1)) : '';
}
function write(name, value, age = 2592000) {
  document.cookie = name + '=' + encodeURIComponent(value) + ';path=' + cookiePath + ';max-age=' + age + ';SameSite=Lax';
}
function render() {
  const vote = read('lab6vote');
  const comments = read('lab6comment') ? [read('lab6comment')] : [];
  for (const choice of ['like','dislike']) {
    get(choice).disabled = Boolean(vote);
    get(choice).querySelector('span').textContent = Number(choice === vote);
  }
  get('comments').replaceChildren(...comments.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  get('comment').disabled = document.querySelector('form button').disabled = comments.length > 0;
}
for (const choice of ['like','dislike']) {
  get(choice).onclick = () => { if (!read('lab6vote')) write('lab6vote', choice); render(); };
}
document.querySelector('form').onsubmit = event => {
  event.preventDefault();
  const text = get('comment').value.trim();
  if (!text || read('lab6comment')) return;
  write('lab6comment', text);
  event.target.reset();
  render();
};
get('reset').onclick = () => {
  write('lab6vote','',0);
  write('lab6comment','',0);
  render();
  document.querySelector('[role=status]').textContent = 'Feedback cleared.';
};
render();
