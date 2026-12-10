// 2026-12-17 · vidIQ 아웃라이어 데이터 — "미국 가게·마을이 사라진다" 니치의 소형 채널 교차 확인 — 요즘 반응 좋은 주제
// The Rich Atlas 937명·6x, FADING ILLINOIS 1.4K명·14x, Last Census 2K명·1.8x, Elders Guide 4.2K명·8.7x (vidIQ 아웃라이어, 2026-12-14 수집). 근거 = source.md
export default {
  title: '구독자 1,000명도 안 되는 채널, 조회수가 몇 배씩',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: 'vidIQ 아웃라이어(여러 소형 채널)', title: '"미국 가게·마을이 사라진다" 니치 소형 채널들' },
  credit: '© The Rich Atlas · FADING ILLINOIS · Last Census · Elders Guide',
  date: '2026-12-17', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'vidIQ 아웃라이어', video: 'https://www.youtube.com/watch?v=S84nTa3ks5g' },
  post: `구독자 1,000명도 안 되는 채널인데, 조회수가 평소의 6배, 14배씩 나온 영상들이 있어요.
"미국 가게·마을이 사라진다"는 한 니치에서 동시에 터진 소형 채널 네 곳을 vidIQ로 교차 확인했어요.
여러분 채널에도, 좁지만 몰입도 높은 주제가 있나요?

#유튜브니치 #유튜브소형채널 #유튜브알고리즘`,
  cards: [
    { type: 'noteCover', size: 48, title: '구독자 1,000명도 안 되는 채널, ==조회수가 몇 배씩==' },
    { type: 'noteMap', items: ['937명 채널, [[6배|pink]]', '1.4천 명 채널, [[14배|blue]]', '2천 명 채널, [[1.8배|teal]]', '4.2천 명 채널, [[8.7배|orange]]'] },
    { type: 'noteItem', no: '1', head: '구독 937명 채널도, [[6배|pink]]', size: 48,
      text: '구독자 937명인 The Rich Atlas가 "미국 마지막\nSears 매장" 영상을 올렸어요.\n\n조회수 7만 5,800회, 이 채널 평소보다\n[[6배|blue]] 많이 나왔어요.\n\n구독자가 적어도, 한 가게 하나의 이야기만으로\n[[이만큼|teal]] 보는 사람이 모였어요.' },
    { type: 'noteItem', no: '2', head: '구독 1.4천 명 채널, [[14배|blue]]', size: 48,
      text: 'FADING ILLINOIS는 "아무도 말 안 하는\n일리노이 쇠락 마을 13곳" 영상으로\n\n이 채널 평소의 [[14배|pink]]인 4,300회를\n받았어요. 이 영상엔 AI 라벨도 붙어 있어요.\n\n비슷한 시기에 Last Census의 "공장이 닫아\n죽은 마을" 영상도 [[1.8배|teal]]가 나왔고요.' },
    { type: 'noteItem', no: '3', head: '좁은 주제라도, [[틈이 있으면|orange]] 터져요', size: 48,
      text: 'Elders Guide는 "지금 문 닫는 미국 유명\n매장들" 영상으로 3만 6,400회,\n\n이 채널 평소의 [[8.7배|pink]]를 받았어요.\n\n네 채널 다 구독자는 1,000~4,200명\n수준인데, [[같은 니치|blue]]에서 비슷한 시기에\n나란히 터진 거예요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
