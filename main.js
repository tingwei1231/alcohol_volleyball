const drinks = [
  ['蘋果酒', '#D8B888', 1, 3, 'bottle tall'],
  ['柚香茉莉綠茶酒', '#A8B89A', 2, 2, 'bottle'],
  ['檸檬紅茶酒', '#B57C68', 2, 2, 'bottle'],
  ['成人舒跑', '#DCE2E6', 2, 2, 'bottle tall'],
  ['梅子綠茶', '#8F9E8B', 3, 1, 'bottle'],
  ['白葡萄酒', '#e3d4cf', 1, 2, 'bottle wide'],
  ['現場特調', '#C4A49E', 2, 1, 'glass'],
  ['現場特調', '#A8B89A', 1, 2, 'glass'],
  ['隱藏版', '#A99CB8', null, null, 'bottle mystery']
];

// 替換每組陣列中的單字，即可更新猜拳名單。
const teams = [
  ['第一組', ['葉', '姿', '簡', '憨']],
  ['第二組', ['瑜', '翹', '彤', '徐']],
  ['第三組', ['倪', '娸', '梓', '蒨']],
  ['第四組', ['牛', '婕', '芊', '盧']],
  ['第五組', ['K', '霖', '廷', '方']],
  ['第六組', ['羅', '發', '豪', '瑋']],
];
const lateTeams = [
  ['第七組', ['薰', '芸', 'B', 'C', 'D', 'E']],
];

function rating(label, value) {
  return `<div><dt>${label}</dt><dd><span class="sr-only">${value} / 3</span><span class="stars" aria-hidden="true">${'★'.repeat(value)}${'☆'.repeat(3 - value)}</span></dd></div>`;
}

for (const [name, color, strength, sweetness, shape] of drinks) {
  const item = document.createElement('article');
  item.className = 'panel drink';
  item.style.setProperty('--liquid', color);
  item.innerHTML = `
    <div class="drink-art" aria-hidden="true"><span class="${shape}"><i></i></span></div>
    <h3></h3>
    ${strength === null ? '' : `<dl>${rating('酒感', strength)}${rating('甜度', sweetness)}</dl>`}`;
  item.querySelector('h3').textContent = name;
  document.querySelector('#drink-list').append(item);
}

function createTeam([name, members]) {
  const item = document.createElement('article');
  item.className = 'panel team';
  const heading = document.createElement('h3');
  heading.textContent = name;
  const list = document.createElement('ul');
  for (const member of members) {
    const badge = document.createElement('li');
    badge.textContent = member;
    list.append(badge);
  }
  item.append(heading, list);
  return item;
}

document.querySelector('#team-list').append(...teams.map(createTeam));
document.querySelector('#late-team-list').append(...lateTeams.map(createTeam));

if (SHOW_GAME_CARDS) {
  document.querySelector('#card-list').append(...GAME_CARDS.map((_, index) => createCard(index)));
  document.querySelector('#cards').hidden = false;
  document.querySelector('#cards-link').hidden = false;
}
