// 2026-12-31 · YouTube 공식 블로그 "Your YouTube Recap 2026 is here"(blog.youtube, 2026-12-01 전 세계 공개 보도) — 유튜브 기능 업데이트
// 연말 결산 기능. 근거 = source.md
export default {
  title: '유튜브에도, 연말 결산이 생겼어요',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: 'YouTube 공식 블로그', title: 'Your YouTube Recap 2026 is here' },
  credit: '© YouTube',
  date: '2026-12-31', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'YouTube 공식 블로그', video: 'https://blog.youtube/news-and-events/youtube-recap-2026/' },
  post: `유튜브에도 '연말 결산' 기능이 생겼어요.
공식 블로그에 올라온 YouTube Recap 2026 소식을 정리했어요.
올 한 해, 유튜브에서 어떤 걸 제일 많이 보셨나요?

#유튜브리캡 #연말결산 #유튜브업데이트`,
  cards: [
    { type: 'noteCover', size: 54, title: '유튜브에도, ==연말 결산이 생겼어요==' },
    { type: 'noteMap', items: ['최대 [[13장|pink]]의 카드', '하루 중 [[언제 봤는지|blue]]', '트리비아로 [[나를 맞혀봐요|teal]]', '최대 [[6년치|orange]] 스크랩북'] },
    { type: 'noteItem', no: '1', head: '최대 [[13장|pink]]의 카드로', size: 48,
      text: '2026년 12월 1일부터 전 세계에\n순차 공개됐다고 해요(유튜브\n공식 블로그).\n\n내가 많이 본 주제·가장 오래 본\n채널 같은 걸 카드 [[13장|blue]]까지\n넘겨보며 확인해요.\n\n유튜브 앱이나 [[youtube.com/recap|teal]]에서\n볼 수 있어요.' },
    { type: 'noteItem', no: '2', head: '하루 중, [[언제 많이 봤는지|blue]]', size: 48,
      text: '\'데일리 리듬\' 카드는 아침·오후·\n저녁 중 언제 제일 많이 봤는지를\n영화 [[티켓 조각 모양|pink]]으로 보여줘요.\n\n한 해 시청 습관을 시간대로\n나눠서 보여주는 카드예요.' },
    { type: 'noteItem', no: '3', head: '트리비아로, [[나를 맞혀봐요|teal]]', size: 48,
      text: '스크래치 카드를 긁는 방식으로,\n올해 본 영상에 관한 [[질문 3개|pink]]를\n맞혀보는 카드도 있대요.\n\n내가 뭘 봤는지 스스로도\n헷갈릴 때 재미있는 코너예요.' },
    { type: 'noteItem', no: '4', head: '최대 [[6년치|orange]], 스크랩북으로', size: 48,
      text: '올해는 처음으로 여러 해를\n묶어 보여주는 기능이 추가됐어요.\n\n최대 [[6년치|pink]] 시청 기록을 모아\n스크랩북처럼 보여주고, \'가장\n창의적인 해\' 같은 [[배지|blue]]도 받을 수\n있대요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
