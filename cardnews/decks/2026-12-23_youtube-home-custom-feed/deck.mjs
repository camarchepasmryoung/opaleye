// 2026-12-23 · YouTube 고객센터 「Create & manage your custom feeds on YouTube Home」(answer/17081258) — 유튜브 기능 업데이트 설명
// 2026-10-22 미국 로그인 영어 사용자부터 순차 적용. 근거 = source.md
export default {
  title: '유튜브 홈 화면, 이제 내 말로 다시 짭니다',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: 'YouTube 고객센터', title: 'Create & manage your custom feeds on YouTube Home' },
  credit: '© YouTube 고객센터',
  date: '2026-12-23', status: '초안',
  inkW: 880,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'YouTube 고객센터', video: 'https://support.google.com/youtube/answer/17081258' },
  post: `유튜브 홈 화면을 내가 적은 문장으로 다시 짤 수 있게 됐대요.
무료는 3개, 프리미엄은 8개까지 맞춤 피드를 만들 수 있다고 해요.
여러분이라면 어떤 문장으로 내 피드를 만들고 싶으세요?

#유튜브업데이트 #유튜브홈 #유튜브기능`,
  cards: [
    { type: 'noteCover', size: 60, title: '유튜브 홈, 이제 ==내 말로== 다시 짭니다' },
    { type: 'noteMap', items: ['문장 하나로 [[내 피드|pink]]를 만들어요', '무료는 [[3개|blue]], 프리미엄은 [[8개|teal]]', '30일 안 쓰면 [[사라져요|orange]]', '아직은 [[미국·영어|purple]]만'] },
    { type: 'noteItem', no: '1', head: '문장 하나로, [[내 피드|pink]] 만들기', size: 48,
      text: '유튜브 홈 위쪽에서 맞춤 피드를 고르고\n원하는 주제를 문장으로 적으면\n그 주제만 모은 피드가 생긴대요.\n\n나중에 [[프롬프트를 고쳐|blue]] 다시 만들 수도 있고,\n모바일에서 만들면 같은 계정 데스크톱에도\n[[똑같이|teal]] 뜬다고 해요.' },
    { type: 'noteItem', no: '2', head: '무료는 [[3개|blue]], 프리미엄은 [[8개|teal]]', size: 48,
      text: '유튜브 프리미엄이 없으면 맞춤 피드를\n한 번에 [[3개|pink]]까지 만들어 둘 수 있고,\n프리미엄 회원은 [[8개|teal]]까지 된대요.\n\n다만 태블릿에서는 아직\n이 기능을 못 쓴다고 해요.' },
    { type: 'noteItem', no: '3', head: '30일 안 쓰면, [[사라져요|orange]]', size: 48,
      text: '만들어 둔 피드를 한동안 안 열어 보면\n[[30일|pink]] 뒤 자동으로 없어진다고 해요.\n\n이것저것 만들어만 두고 안 쓰면\n저절로 [[정리되는|blue]] 구조인 거죠.' },
    { type: 'noteItem', no: '4', head: '아직은, [[미국·영어|purple]]만', size: 48,
      text: '2026년 10월 22일부터 미국에서\n로그인한 영어 사용자에게 순차 적용\n중이라고 해요.\n\n한국 계정엔 아직 안 뜨지만, 유튜브가\n홈 화면을 시청자 [[말 한마디로|blue]] 바꾸는\n방향으로 가고 있다는 신호예요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
