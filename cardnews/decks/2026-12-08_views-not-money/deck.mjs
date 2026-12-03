// 2026-12-08 · PetaPixel(Jaron Schneider) "YouTube Is Suddenly Obsessed With Views"(2026-11-25) — 최근 1~2주 유튜브 이슈 뉴스
// 유튜브가 2026년에 조회수 집계 방식을 두 번 바꾼 이야기(8월 참여 조회수 구분, 11월 TV 동시시청 추정치 추가). 근거 = source.md
export default {
  title: '조회수는 늘었는데, 내 수익은 그대로인 이유',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: 'PetaPixel · Jaron Schneider', title: 'YouTube Is Suddenly Obsessed With Views' },
  credit: '© PetaPixel',
  date: '2026-12-08', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'PetaPixel', video: 'https://petapixel.com/2026/11/25/youtube-is-suddenly-obsessed-with-views/' },
  post: `유튜브 조회수가 요즘 이상하게 잘 나온다고 느꼈다면 이유가 있어요.
PetaPixel이 짚은, 유튜브가 2026년에 조회수 집계 방식을 두 번 바꾼 이야기를 정리했어요.
여러분 채널도 조회수만 늘고 수익은 그대로였나요?

#유튜브조회수 #유튜브수익 #유튜브알고리즘`,
  cards: [
    { type: 'noteCover', size: 62, title: '조회수는 늘었는데, ==내 수익은 그대로==예요' },
    { type: 'noteMap', items: ['8월엔 [[조회수를 둘로|pink]] 나눔', '11월엔 [[동시시청|blue]]까지 더함', '그래도 돈은 [[그대로|teal]]'] },
    { type: 'noteItem', no: '1', head: '8월엔 [[조회수 종류|pink]]를 나눴어요', size: 48,
      text: '유튜브는 2026년 8월부터 조회수를 "일반 조회수"와\n"참여 조회수"로 나눠서 집계하기 시작했어요.\n\n자동재생으로 첫 프레임만 스쳐도 조회수로 잡히다 보니,\n진짜로 본 사람 수와 차이가 생겨서예요.\n\n수익과 이어지는 건 [[참여 조회수|blue]] 쪽이라,\n일반 조회수만 늘었다고 돈이 늘진 않아요.' },
    { type: 'noteItem', no: '2', head: 'TV는 [[같이 본 사람|blue]]까지 더해요', size: 48,
      text: '11월부터는 TV로 볼 때 "동시시청" 추정치까지\n조회수에 포함하기 시작했어요.\n\n유튜브가 든 예시로는 비율이 1.10이면,\nTV 조회수 1,100회 중 100회가 추정 동시시청치래요.\n\nTV 한 대 앞에 [[여러 명|green]]이 같이 보는 걸\n숫자로 추정해 조회수에 더하는 방식이에요.' },
    { type: 'noteItem', no: '3', head: '숫자는 커졌지만, [[돈은 그대로|orange]]', size: 48,
      text: '유튜브는 광고 수익 배분이나 수익화(YPP) 가입 기준은\n바뀌지 않았다고 밝혔어요.\n\n그래서 조회수 그래프는 올라가 보여도,\n크리에이터에게 들어오는 돈은 똑같아요.\n\nPetaPixel은 이걸 "플랫폼을 더 커 보이게 만드는\n[[숫자 늘리기|pink]]"라고 짚었어요(2026-11-25).' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
