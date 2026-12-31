const seed = [
  { id: 1, title: 'Map the new onboarding journey', owner: 'Olivia', priority: 'High', status: 'todo' },
  { id: 2, title: 'Prepare product launch checklist', owner: 'Noah', priority: 'Medium', status: 'doing' },
  { id: 3, title: 'Review mobile navigation states', owner: 'Ava', priority: 'Low', status: 'done' },
  { id: 4, title: 'Write homepage feature copy', owner: 'Liam', priority: 'Medium', status: 'todo' },
  { id: 5, title: 'QA checkout experience', owner: 'Mia', priority: 'High', status: 'doing' },
  { id: 6, title: 'Publish updated design tokens', owner: 'Ethan', priority: 'Low', status: 'done' }
];
const stages = [['todo', 'To do'], ['doing', 'In progress'], ['done', 'Completed']];
let tasks;
const validTask = task => task && Number.isFinite(task.id) && typeof task.title === 'string' && task.title.trim() && typeof task.owner === 'string' && task.owner.trim() && ['Low', 'Medium', 'High'].includes(task.priority) && ['todo', 'doing', 'done'].includes(task.status);
try { const stored = JSON.parse(localStorage.getItem('flowboard-tasks')); tasks = Array.isArray(stored) ? stored.filter(validTask) : seed; }
catch { tasks = seed; }
const board = document.querySelector('#board');
function save() {
  localStorage.setItem('flowboard-tasks', JSON.stringify(tasks));
  render();
}
function render() {
  const query = document.querySelector('#search').value.toLowerCase();
  board.replaceChildren();
  stages.forEach(([key, label]) => {
    const items = tasks.filter(task => task.status === key && (task.title + ' ' + task.owner).toLowerCase().includes(query));
    const column = document.createElement('section');
    column.className = 'column';
    const heading = document.createElement('div');
    heading.className = 'column-head';
    const headingText = document.createElement('span');
    headingText.textContent = label;
    const count = document.createElement('span');
    count.className = 'count';
    count.textContent = String(items.length);
    heading.append(headingText, count);
    column.append(heading);
    if (items.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = 'No tasks here';
      column.append(empty);
    }
    items.forEach(task => {
      const card = document.createElement('article');
      card.className = 'task';
      const title = document.createElement('h3');
      title.textContent = task.title;
      const meta = document.createElement('div');
      meta.className = 'task-meta';
      const owner = document.createElement('span');
      owner.textContent = '◉ ' + task.owner;
      const priority = document.createElement('span');
      priority.className = 'priority ' + task.priority;
      priority.textContent = task.priority;
      meta.append(owner, priority);
      const select = document.createElement('select');
      select.setAttribute('aria-label', 'Change task status');
      stages.forEach(([value, stageLabel]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = stageLabel;
        option.selected = value === task.status;
        select.append(option);
      });
      select.addEventListener('change', () => { task.status = select.value; save(); });
      card.append(title, meta, select);
      column.append(card);
    });
    board.append(column);
  });
  document.querySelector('#doing-count').textContent = String(tasks.filter(task => task.status === 'doing').length);
  document.querySelector('#done-count').textContent = String(tasks.filter(task => task.status === 'done').length);
  const open = tasks.filter(task => task.status !== 'done').length;
  document.querySelector('#workload').textContent = tasks.length ? Math.round(open / tasks.length * 100) + '%' : '0%';
}
document.querySelector('#search').addEventListener('input', render);
const dialog = document.querySelector('#task-dialog');
document.querySelector('#new-task').addEventListener('click', () => dialog.showModal());
document.querySelector('#task-form').addEventListener('submit', event => {
  event.preventDefault();
  const title = document.querySelector('#task-title').value.trim();
  const owner = document.querySelector('#task-owner').value.trim();
  if (!title || title.length > 120 || !owner || owner.length > 60) return;
  tasks.unshift({
    id: Date.now(),
    title,
    owner,
    priority: document.querySelector('#task-priority').value,
    status: document.querySelector('#task-status').value
  });
  dialog.close();
  event.target.reset();
  save();
});
render();
