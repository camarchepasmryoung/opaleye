// 2026-12-15 · 1of10 Podcast 「YouTube Employee Explains How To Grow On YouTube in 2027」(FrK7-uft7Rg) — 요즘 터진 영상
// 1of10 Podcast 29.9K 구독, 35.8K회·10x 배수(2026-11-30 업로드, 2026-12-14 수집). 게스트 Rene는 영상 제목에 "YouTube Employee"로 소개됨. 근거 = source.md
export default {
  title: '조회수 뚝 떨어져도, 알고리즘 탓 아니래요',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: '1of10 Podcast (유튜브 직원 Rene 출연)', title: 'YouTube Employee Explains How To Grow On YouTube in 2027' },
  credit: '© 1of10 Podcast',
  date: '2026-12-15', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: '1of10 Podcast', video: 'https://www.youtube.com/watch?v=FrK7-uft7Rg' },
  post: `영상 하나 조회수가 떨어졌을 때, 유튜브 직원이 알려준 체크리스트가 있어요.
1of10 팟캐스트에 나온 유튜브 직원 Rene의 말을 정리했어요. "영상 하나 나빴다고 다음 영상이 벌 받는 일은 없다"고 해요.
여러분은 조회수 떨어지면 제일 먼저 뭘 보시나요?

#유튜브조회수 #유튜브알고리즘 #유튜브애널리틱스`,
  cards: [
    { type: 'noteCover', size: 58, title: '조회수 뚝 떨어져도, ==알고리즘 탓== 아니래요' },
    { type: 'noteMap', items: ['영상 하나 떨어져도 [[다음엔 영향 없어요|pink]]', '진짜 반응은 [[구독 피드|blue]]에서', '먼저 [[계절 탓|teal]]인지 봐요', '쉬었다 와도 [[빵 터지면|orange]] 돼요'] },
    { type: 'noteItem', no: '1', head: '영상 하나 떨어져도, [[다음엔 영향 없어요|pink]]', size: 48,
      text: '유튜브 직원 Rene는 "영상 하나가 안 좋았다고\n다음 영상이 벌을 받는 일은 없다"고 해요.\n\n반대로 영상이 터져도 다음 영상은\n[[그냥 똑같이|blue]] 평가받는대요.\n\n주제를 벗어난 영상을 올려도 "엉뚱한 주제라서\n[[묻힌다|green]]"는 것도 사실이 아니래요.' },
    { type: 'noteItem', no: '2', head: '진짜 반응은, [[구독 피드|blue]]에서', size: 48,
      text: '홈 화면 추천은 알고리즘이 끼지만,\n구독 피드엔 알고리즘이 [[안 끼어요|pink]].\n\n구독 피드의 클릭률·시청시간을 보면\n나를 구독한 사람들의 [[진짜 반응|teal]]을 알 수 있대요.\n\n거기서도 클릭률이 반 토막이면, 팬들도\n이 영상엔 [[끌리지 않은 거|orange]]예요.' },
    { type: 'noteItem', no: '3', head: '먼저, [[계절 탓|teal]]인지 봐요', size: 48,
      text: 'Rene는 본인 테크 채널도 매년 1월이면\n조회수가 떨어진다고 해요. 다들 12월에\n이미 지르고 나서라고요.\n\n조회수가 떨어지면 분석을 [[3년 전까지|pink]]\n돌려 보고, 해마다 비슷한 때 떨어졌는지\n확인해 보래요.\n\n내 탓이 아니라 [[반복되는 패턴|blue]]일 수 있어요.' },
    { type: 'noteItem', no: '4', head: '쉬었다 와도, [[빵 터지면|orange]] 돼요', size: 48,
      text: 'Rene 본인도 개인 채널을 6~8개월씩\n쉰 적이 여러 번 있다고 해요.\n\n중요한 건 돌아올 때 "미안해요"가 아니라\n[[빵 터지는 영상|pink]]으로 돌아오는 거래요.\n\n한 유튜버는 매년 6개월씩 쉬는데도\n돌아올 때마다 인기 급상승에 [[올랐다고|green]] 해요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
