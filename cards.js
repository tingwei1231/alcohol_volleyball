// 活動當天將 false 改成 true 並更新網站，即可開放兩頁的遊戲牌。
const SHOW_GAME_CARDS = true;

// 日後可在各筆資料的第三欄加入圖片相對路徑，例如 './images/dizzy.webp'。
const GAME_CARDS = [
  ['暈嗎', '下一球的發球員轉三圈後發球。', './images/1.jpg'],
  ['反轉', '雙方分數對調。', './images/2.jpg'],
  ['不准跳', '本回合中，抽牌隊伍的對手不得跳躍。', './images/3.jpg'],
  ['允許單手', '本回合中，抽牌隊伍的對手只能用單手接球。', './images/4.jpg'],
  ['給我喝！', '指定對方一球員喝一杯。', './images/5.jpg'],
  ['機哩瓜啦', '本回合中，抽牌隊伍的球員每次接球前都要出怪聲。', './images/6.jpg'],
  ['跳舞', '下一球的發球方全隊跳舞，直到球從對方場地回到己方，或該回合結束。', './images/7.jpg'],
  ['海豹', '本回合中，雙方都只能用頭接球。', './images/8.jpg'],
  ['坐下', '指定對方一球員坐下直到球落地。', './images/9.jpg'],
  ['喔咿喜', '本回合中，抽牌隊伍的球員每次接到球時都要喊一聲「喔咿喜」。', './images/10.jpg'],
  ['越練越強', '抽牌隊伍指定一項體能活動，對方全隊在下一球發球前一起完成。', './images/11.jpg'],
  ['復活', '本回合中，球第一次落在抽牌隊伍的場內時，該隊可繼續救球一次。對方場地的落地判定照常。', './images/12.jpg'],
  ['多打一次', '本回合中，抽牌隊伍每次將球送回對方場地前最多可觸球四下，對方照常最多三下。', './images/13.jpg'],
  ['六打三', '本回合中，抽牌隊伍的對手六人兩兩配成三組，各組牽手進行比賽。優先同性配對，若剩下兩人，就由這兩人配成一組。', './images/14.jpg'],
  ['罪惡感', '下一分的失分隊伍每人喝一杯，取代該分的個人一口。若該分同時結束該局，與單局敗隊處罰合計為敗隊每人兩杯。', './images/15.jpg'],
  ['English Talking', '從抽到這張牌開始，雙方都必須用英文溝通，直到本局結束。', './images/16.jpg']
];

// 每張牌依序列出要標紅的對象、要加粗的動作，文字須與規則一致。
const CARD_HIGHLIGHTS = [
  [['發球員'], ['轉三圈後發球']],
  [['雙方'], ['分數對調']],
  [['抽牌隊伍'], ['不得跳躍']],
  [['抽牌隊伍'], ['只能用單手接球']],
  [['對方一球員'], ['喝一杯']],
  [['抽牌隊伍'], ['每次接球前都要出怪聲']],
  [['發球方全隊'], ['跳舞']],
  [['雙方'], ['只能用頭接球']],
  [['對方一球員'], ['坐下直到球落地']],
  [['抽牌隊伍的球員'], ['喊一聲「喔咿喜」']],
  [['抽牌隊伍', '對方全隊'], ['指定一項體能活動', '一起完成']],
  [['抽牌隊伍', '該隊'], ['繼續救球一次']],
  [['抽牌隊伍'], ['最多可觸球四下']],
  [['抽牌隊伍的對手六人'], ['兩兩配成三組', '牽手進行比賽', '優先同性配對', '配成一組']],
  [['失分隊伍', '敗隊每人'], ['每人喝一杯', '取代該分的個人一口', '兩杯']],
  [['雙方'], ['用英文溝通', '直到本局結束']]
];

function createCard(index) {
  const [name, rule, image] = GAME_CARDS[index];
  const card = document.createElement('article');
  card.className = 'panel game-card';
  const art = document.createElement('div');
  art.className = 'card-art';
  art.textContent = '圖片預留區';
  if (image) {
    const picture = document.createElement('img');
    picture.alt = '';
    picture.addEventListener('error', () => { art.textContent = '圖片預留區'; });
    picture.src = image;
    art.replaceChildren(picture);
  }
  const title = document.createElement('h3');
  title.textContent = name;
  const description = document.createElement('p');
  const [targets, actions] = CARD_HIGHLIGHTS[index];
  const phrases = new Map([
    ...targets.map(text => [text, 'span']),
    ...actions.map(text => [text, 'strong'])
  ]);
  // 目前標記詞組皆為純文字，排序可優先匹配較長的詞組。
  const pattern = new RegExp(`(${[...phrases.keys()].sort((a, b) => b.length - a.length).join('|')})`, 'g');
  for (const part of rule.split(pattern)) {
    const tag = phrases.get(part);
    if (!tag) {
      description.append(part);
      continue;
    }
    const highlight = document.createElement(tag);
    if (tag === 'span') highlight.className = 'card-target';
    highlight.textContent = part;
    description.append(highlight);
  }
  card.append(art, title, description);
  return card;
}
