// 2026-12-13 · humans watch things 「I accidentally figured out how to 10x impressions (on a dead video)」(tKu-4N72UXY) — 요즘 터진 영상
// 4.3 views/hour, 1.7x breakout, 5.2K 구독 (vidIQ 아웃라이어, 2026-12-03 수집). 근거 = source.md
export default {
  title: '죽은 영상을, 다른 터진 영상에 붙였어요',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: 'humans watch things', title: 'I accidentally figured out how to 10x impressions (on a dead video)' },
  credit: '© humans watch things',
  date: '2026-12-13', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'humans watch things', video: 'https://www.youtube.com/watch?v=tKu-4N72UXY' },
  post: `노출이 15만에서 멈춘 영상을, 460만까지 끌어올린 방법이 있어요.
humans watch things가 옆 분야에서 터진 영상에 올라타 죽은 영상을 살린 이야기를 정리했어요.
여러분 채널에도 묻혀 있는 영상이 있나요?

#유튜브노출 #유튜브썸네일 #유튜브알고리즘`,
  cards: [
    { type: 'noteCover', size: 62, title: '죽은 영상을, ==다른 터진 영상에 붙였어요==' },
    { type: 'noteMap', items: ['노출이 [[15만에서|pink]] 멈췄어요', '옆 분야의 [[터진 영상|blue]]에 올라탔어요', '노출이 [[460만|teal]]으로'] },
    { type: 'noteItem', no: '1', head: '노출 15만에서, [[멈췄어요|pink]]', size: 48,
      text: '"Z세대가 사는 대신 빌리는 것들"이라는 영상,\n비슷한 예전 영상(20만 회)만큼 될 줄 알았는데\n\n노출이 15만에서 더 안 늘고 멈췄어요.\n조회수는 1.8만 회 정도였고요.\n\n같은 소재의 영상이 이미 [[너무 많았거나|blue]]\n신선하지 않았던 거예요.' },
    { type: 'noteItem', no: '2', head: '옆 분야 터진 영상에, [[올라타기|blue]]', size: 48,
      text: '마침 구독자 3만 명도 안 되는 채널의\n"라즈베리파이로 구독 서비스 끊기" 영상이\n수백만 회 터진 걸 봤어요.\n\n분석 화면 "콘텐츠 추천" 탭을 보니\n정말 그 영상 바로 뒤에 추천되고 있었고요.\n\n그래서 제목·썸네일을 [[그 흐름|green]]에\n맞게 바꿔봤어요.' },
    { type: 'noteItem', no: '3', head: '노출이, [[460만|teal]]으로', size: 48,
      text: '"구독 호구짓에서 벗어나는 모든 방법"으로\n제목과 썸네일을 바꾼 뒤,\n\n노출이 15만에서 [[460만|pink]]으로 뛰고\n조회수는 100만 회를 넘겼어요.\n\n다만 영상 내용이 제목값을 못 하면 오히려 손해라서,\n바꾼 뒤엔 [[초반에 약속을 지켜야|blue]] 해요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
