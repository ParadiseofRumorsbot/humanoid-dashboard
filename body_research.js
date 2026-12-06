/* 기술 셸과 별도로 로드하는 감각·구동 연구 페이지. */
'use strict';

const study = DASHBOARD_DATA.bodyResearch;
const viewer = document.getElementById('viewer');
const imageArea = document.getElementById('image-area');
const scaleButton = document.getElementById('scale');
const figures = {
  arch: ['T-Rex 구조 · 그림 3', '녹색은 시각·언어 계획, 보라색은 촉각 보정 경로다.'],
  table: ['12개 과제 비교 · 표 1', '맨 오른쪽 열은 과제 평균이다. 다단계 과제는 부분점수를 포함한다.'],
  data: ['데이터 효율 · 그림 5', '파란 선은 촉각 중간학습 적용, 초록 선은 생략이다.'],
  hound: ['HOUND 작동 범위 · 그림 3', '가로축은 회전속도, 세로축은 토크다. 위는 모터의 작동 범위이고 아래는 관절별 독립 제한이다.'],
};

function setImageScale(large) {
  imageArea.classList.toggle('large', large);
  scaleButton.setAttribute('aria-pressed', String(large));
  scaleButton.textContent = large ? '화면에 맞춤' : '더 크게';
  imageArea.scrollTo(0, 0);
}

function showFigure(image, title, caption) {
  const enlarged = document.getElementById('view-image');
  enlarged.src = image.src;
  enlarged.alt = image.alt;
  document.getElementById('viewer-title').textContent = title;
  document.getElementById('viewer-caption').textContent = caption;
  setImageScale(false);
  viewer.showModal();
  document.documentElement.style.overflow = 'hidden';
}

document.querySelectorAll('[data-figure]').forEach(button => {
  const key = button.dataset.figure;
  button.addEventListener('click', () => showFigure(document.getElementById('img-' + key), ...figures[key]));
});
scaleButton.addEventListener('click', () => setImageScale(!imageArea.classList.contains('large')));
document.getElementById('close-view').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const rect = viewer.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
    viewer.close();
  }
});

function selectButtonGroup(selector, onSelect) {
  const buttons = document.querySelectorAll(selector);
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    onSelect(button);
  }));
}

const photoNotes = [
  '① 접근 · 왼손을 테이블 위 컵 더미에 가져간다.',
  '② 들기 · 왼손으로 더미를 받친 채 들어 올린다.',
  '③ 잡기 · 오른손이 맨 위 컵을 잡고 왼손은 아래 컵을 지지한다.',
  '④ 분리 · 오른손이 위쪽 컵 한 개를 빼낸다.',
];
let selectedStage = 1;
selectButtonGroup('[data-stage]', button => {
  selectedStage = Number(button.dataset.stage);
  document.getElementById('photo-note').textContent = photoNotes[selectedStage - 1];
});
document.getElementById('zoom-photo').addEventListener('click', () => {
  showFigure(document.getElementById('photo-' + selectedStage), '컵 분리 실험 · 그림 12', photoNotes[selectedStage - 1]);
});

function showScores(mode) {
  const {comparison: c, ablation: a} = study;
  let cells, note;
  if (mode === 'methods') {
    const difference = c.trex - c.egoscale;
    cells = [
      ['T-Rex', c.trex + '%', '전체 모델'],
      ['EgoScale', c.egoscale + '%', '최고 비교 모델'],
      ['점수 차이', difference + '%p', c.taskCount + '개 과제 평균'],
    ];
    note = '과제당 ' + c.trialsPerTask + '회 평가에서 두 모델의 평균 격차는 ' + difference + '%p였다. 학습 데이터와 모델 구조의 차이가 함께 반영된 결과다.';
  } else {
    const touchGap = a.full - a.withoutTouch;
    const syncGap = a.full - a.synchronous;
    cells = [
      ['전체 모델', a.full + '%', '촉각·비동기 보정'],
      ['촉각 제거', a.withoutTouch + '%', '전체 대비 −' + touchGap + '%p'],
      ['동기식 보정', a.synchronous + '%', '전체 대비 −' + syncGap + '%p'],
    ];
    note = '대표 ' + a.taskCount + '개 과제에서 전체 모델보다 촉각 제거는 ' + touchGap + '%p, 동기식 보정은 ' + syncGap + '%p 낮았다.';
  }
  document.getElementById('scores').innerHTML = cells.map(([label, value, detail]) =>
    '<div class="num-box"><div class="num-label">' + label + '</div><div class="num-value">' + value +
    '</div><div class="num-sub">' + detail + '</div></div>'
  ).join('');
  document.getElementById('score-note').textContent = note;
}
selectButtonGroup('[data-mode]', button => showScores(button.dataset.mode));
showScores('methods');

function showDemonstrations(index) {
  document.getElementById('demo-rows').innerHTML = study.efficiency.map(row => {
    const withMid = row.withMidTraining[index];
    const withoutMid = row.withoutMidTraining[index];
    return '<tr><th scope="row">' + row.task + '</th><td class="value">' + withMid + '%</td><td class="value">' +
      withoutMid + '%</td><td class="value">+' + (withMid - withoutMid) + '%p</td></tr>';
  }).join('');
}
const initialCount = study.demonstrations.indexOf(100);
document.getElementById('demo-options').innerHTML = study.demonstrations.map((count, index) =>
  '<button type="button" data-count="' + index + '" aria-pressed="' + (index === initialCount) + '">' + count + '회</button>'
).join('');
selectButtonGroup('[data-count]', button => showDemonstrations(Number(button.dataset.count)));
showDemonstrations(initialCount);

const sections = Array.from(document.querySelectorAll('section[id]'));
const toc = document.querySelectorAll('[data-jump]');
function highlightSection(id) {
  toc.forEach(link => {
    const active = link.dataset.jump === id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
toc.forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  const id = link.dataset.jump;
  document.getElementById(id).scrollIntoView({block: 'start', behavior: 'auto'});
  highlightSection(id);
}));
window.addEventListener('scroll', () => {
  const visible = sections.filter(section => section.getBoundingClientRect().top <= 80);
  highlightSection((visible[visible.length - 1] || sections[0]).id);
}, {passive: true});
highlightSection(sections[0].id);
