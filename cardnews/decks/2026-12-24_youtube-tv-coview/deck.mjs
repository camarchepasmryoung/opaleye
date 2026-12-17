// 2026-12-24 · YouTube 고객센터 「How engagement metrics are counted」(answer/2991785) — 2026-11 조회수 집계 방식 변경 설명
// TV 같이 보기(co-views) 추정치가 공개 조회수에 반영됨. 근거 = source.md
export default {
  title: 'TV로 같이 보면, 조회수가 여러 명으로 잡혀요',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: 'YouTube 고객센터', title: 'How engagement metrics are counted' },
  credit: '© YouTube 고객센터',
  date: '2026-12-24', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'YouTube 고객센터', video: 'https://support.google.com/youtube/answer/2991785' },
  post: `TV로 같이 보면 조회수가 여러 명으로 잡힌다고 해요.
2026년 11월부터 바뀐 유튜브 공개 조회수 계산법을 정리했어요.
여러분 영상도 요즘 조회수가 갑자기 늘었다면, TV 시청 때문일 수 있어요.

#유튜브조회수 #유튜브업데이트 #유튜브정책`,
  cards: [
    { type: 'noteCover', size: 60, title: 'TV로 같이 보면, ==조회수==가 여러 명으로' },
    { type: 'noteMap', items: ['TV 같이 보기도 [[조회수|pink]]로 잡혀요', '모바일·PC는 [[그대로|blue]] 1회', '내 [[수익|teal]]에는 영향 없어요', '[[고유 시청자 수|orange]]는 따로 봐요'] },
    { type: 'noteItem', no: '1', head: 'TV [[같이 보기|pink]]도, 조회수로', size: 48,
      text: '2026년 11월부터 유튜브 공개 조회수에는\nTV 화면으로 같이 보는 사람 수\n추정치가 [[포함된다고|blue]] 해요.\n\n거실에서 셋이 한 TV로 봤다면\n공개 조회수에 그만큼 [[더 잡힐|teal]] 수 있어요.' },
    { type: 'noteItem', no: '2', head: '모바일·PC는, [[그대로|blue]] 1회', size: 48,
      text: '이 계산은 TV 재생에만 적용된대요.\n\n휴대폰·컴퓨터·태블릿으로 보는 건\n예전처럼 한 번 재생에 [[조회수 1|pink]]로만\n잡힌다고 해요.' },
    { type: 'noteItem', no: '3', head: '내 [[수익|teal]]에는, 영향 없어요', size: 48,
      text: '공개 조회수는 늘어 보여도\n광고 수익과 연결된 숫자는\n[[따로|blue]] 계산된대요.\n\n공개 조회수와 수익용 숫자가\n[[달라질 수 있다고|orange]] 해요.' },
    { type: 'noteItem', no: '4', head: '[[고유 시청자 수|orange]]는, 따로 확인', size: 48,
      text: '스튜디오 애널리틱스의 고유 시청자 수는\nTV·앱 등 기기별 [[같이 보기|pink]]를 반영해서\n따로 보여준다고 해요.\n\n내 영상 조회수가 갑자기 뛰었다면\n[[TV 같이 보기|teal]] 때문일 수도 있어요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
