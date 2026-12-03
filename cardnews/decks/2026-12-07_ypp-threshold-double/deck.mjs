// 2026-12-07 · 유튜브 공식 블로그 "New Opportunities to Earn and Changes to the YouTube Partner Program"(2026-08-10 발표) — 유튜브 정책 변경 뉴스
// 2027-02-01부터 신규 YPP 신청 기준 시청시간 4,000→8,000시간, 쇼츠 조회수 1,000만→2,000만 회로 변경. 근거 = source.md
export default {
  title: '수익화 기준, 2027년 2월부터 2배로 올라요',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: 'YouTube 공식 블로그', title: 'New Opportunities to Earn and Changes to the YouTube Partner Program' },
  credit: '© YouTube',
  date: '2026-12-07', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'YouTube 공식 블로그', video: 'https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/' },
  post: `유튜브 수익화 기준이 2027년 2월부터 두 배로 올라요.
시청시간 4,000→8,000시간, 쇼츠 조회수 1,000만→2,000만 회로 바뀐다는 유튜브 공식 발표를 정리했어요.
아직 수익화 전이라면, 지금 어디까지 왔는지 댓글로 알려 주세요.

#유튜브수익화 #유튜브파트너프로그램 #유튜브정책`,
  cards: [
    { type: 'noteCover', size: 64, title: '수익화 기준, 2027년 2월부터 ==두 배==로 올라요' },
    { type: 'noteMap', items: ['시청시간 [[4천→8천 시간|pink]]', '쇼츠 조회수 [[1천만→2천만 회|blue]]', '[[이미 수익화된 채널|teal]]은 그대로'] },
    { type: 'noteItem', no: '1', head: '롱폼은 [[4,000→8,000시간|pink]]', size: 48,
      text: '지금까지는 최근 1년 시청시간 4,000시간이면\n유튜브 수익화(YPP)에 신청할 수 있었어요.\n\n유튜브는 쇼츠 하루 조회수가 2,000억 회를 넘었다며\n신청 기준을 두 배로 올린다고 밝혔어요(2026-08-10 발표).\n\n2027년 2월 1일부터 [[새로 신청하는 채널|blue]]은\n8,000시간을 채워야 해요.' },
    { type: 'noteItem', no: '2', head: '쇼츠는 [[1천만→2천만 회|blue]]', size: 48,
      text: '쇼츠로 수익화하려면 지금은 최근 90일 조회수\n1,000만 회를 넘기면 됐어요.\n\n2027년 2월 1일부터 이 기준도 [[2,000만 회|pink]]로 올라요.\n구독자 1,000명 기준은 바뀌지 않아요.\n\n90일 안에 다시 채워야 하는 기준이라\n[[꾸준히 올리는 채널|green]]이 더 유리해져요.' },
    { type: 'noteItem', no: '3', head: '이미 돈 벌고 있다면, [[영향 없음|teal]]', size: 48,
      text: '지금 이미 유튜브 파트너 프로그램(YPP)에\n들어가 있는 채널은 기준이 그대로예요.\n\n유튜브도 기존 파트너에게는 영향이 없다고\n공식 발표에서 안내했어요.\n\n다만 약관은 다시 동의해야 해서,\n[[2027년 1월 31일|orange]]까지 새 약관에 동의해야 해요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
