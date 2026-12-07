const drinks = [
  ['蘋果酒', '#D8B888', 1, 3, 'bottle'],
  ['柚香茉莉綠茶酒', '#A8B89A', 2, 2, 'bottle tall'],
  ['檸檬紅茶酒', '#B57C68', 2, 2, 'can'],
  ['成人舒跑', '#DCE2E6', 2, 2, 'can tall'],
  ['梅子綠茶', '#8F9E8B', 3, 1, 'bottle'],
  ['重口味梅酒', '#8C5E4A', 3, 2, 'bottle wide']
];

// 替換每組陣列中的單字，即可更新猜拳名單。
const teams = [
  ['第一組', ['葉', '姿', '簡']],
  ['第二組', ['憨', '瑜', '翹']],
  ['第三組', ['盧', '徐', '倪']],
  ['第四組', ['娸', '梓', '彤']],
  ['第五組', ['牛', '婕', '芊']],
  ['第六組', ['發', '霖', '羅']],
  ['第七組', ['廷', '方', 'K']],
  ['第八組', ['蒨', '豪', '瑋']],
  //------------2100來------------
   ['第九組', ['薰', '芸', 'B']],
  ['第十組', ['C', 'D', 'E']],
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
    <dl>${rating('酒感', strength)}${rating('甜度', sweetness)}</dl>`;
  item.querySelector('h3').textContent = name;
  document.querySelector('#drink-list').append(item);
}

for (const [name, members] of teams) {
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
  document.querySelector('#team-list').append(item);
}

if (SHOW_GAME_CARDS) {
  document.querySelector('#card-list').append(...GAME_CARDS.map((_, index) => createCard(index)));
  document.querySelector('#cards').hidden = false;
  document.querySelector('#cards-link').hidden = false;
}
