// 2026-12-25 · YouTube 공식 블로그(Waleed Diab) 「YouTube is done paying for AI slop music」 보도 — AI 생성 음악 구독 수익 정책 변경
// 2026-12-04 발표. 근거 = source.md
export default {
  title: 'AI가 다 만든 노래, 수익 배분이 끊겨요',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: 'YouTube 공식 블로그 (Waleed Diab)', title: 'YouTube is done paying for AI slop music' },
  credit: '© YouTube',
  date: '2026-12-25', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'YouTube 공식 블로그', video: 'https://www.tubefilter.com/newsletter/youtube-is-done-paying-for-ai-slop-music/' },
  post: `처음부터 끝까지 AI로 만든 노래, 이제 유튜브 구독 수익을 못 받는대요.
2026년 12월 유튜브가 밝힌 AI 음악 정책 변화를 정리했어요.
여러분 채널 배경음악, AI로 만든 건가요 사람이 만든 건가요?

#유튜브음악 #AI음악 #유튜브정책`,
  cards: [
    { type: 'noteCover', size: 54, title: 'AI가 다 만든 노래, ==수익 배분==이 끊겨요' },
    { type: 'noteMap', items: ['[[완전 AI 생성|pink]] 곡만 빠져요', '[[광고 수익|blue]]은 그대로 받을 수 있어요', '사람이 [[거든 곡|teal]]은 그대로예요', '목소리 [[복제 탐지|orange]]도 추가돼요'] },
    { type: 'noteItem', no: '1', head: '[[완전 AI 생성|pink]] 곡만, 빠져요', size: 48,
      text: '2026년 12월, 유튜브는 처음부터 끝까지\nAI로 만든 곡을 유튜브 뮤직·프리미엄\n[[구독료 배분 풀|blue]]에서 뺀다고 밝혔어요.\n\n이 풀은 유료 구독자 1억 5천만 명 이상이\n내는 돈으로 아티스트에게 나누는 돈이에요.' },
    { type: 'noteItem', no: '2', head: '[[광고 수익|blue]]은, 그대로 받을 수 있어요', size: 48,
      text: '완전 AI 생성곡이라도 영상에 붙는\n[[광고 수익|pink]]은 계속 받을 수\n있다고 해요.\n\n막히는 건 구독자가 낸 돈을 나누는\n[[그 풀 하나|teal]]예요.' },
    { type: 'noteItem', no: '3', head: '[[사람이 거든 곡|teal]]은, 그대로예요', size: 48,
      text: '작곡을 돕거나, 악기 하나를 AI로 만들거나\n제작을 거드는 정도로 AI를 쓴 곡은\n[[구독 수익 대상에서 안 빠진다고|blue]] 해요.\n\n다만 \'완전 AI\'와 \'거든 AI\'를 가르는\n정확한 기준은 아직 [[안 밝혀졌대요|orange]].' },
    { type: 'noteItem', no: '4', head: '목소리 [[복제 탐지|orange]]도, 추가돼요', size: 48,
      text: '유튜브는 저품질 AI 음악 추천을 줄이고\n사람이 만든 음악을 더 보여주는 쪽으로\n추천 시스템도 [[손본다고|blue]] 해요.\n\n가수 목소리를 AI로 흉내 낸 곡을\n잡아내는 탐지 기능도 [[새로 넣는다고|teal]] 해요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
