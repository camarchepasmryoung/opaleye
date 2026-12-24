// 2026-12-28 · 유튜브 고객센터 '재사용된 콘텐츠' 정책 + 2026-10-01 쇼츠 추천 알고리즘 변경 보도 — 유튜브 기능·정책 뉴스
// 보도(SEJ·PPC Land·Digital Trends 등): 재업로드·거의 안 바꾼 클립 위주 채널은 쇼츠 피드 추천이 줄어듦. 근거 = source.md
export default {
  title: '쇼츠, 퍼오기만 하면 이제 덜 보여줘요',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: '유튜브 고객센터·보도', title: '쇼츠 추천, 원본 콘텐츠 우대로 변경' },
  credit: '© YouTube',
  date: '2026-12-28', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'YouTube 고객센터', video: 'https://support.google.com/youtube/answer/1311392' },
  post: `남의 영상을 그대로 퍼 올리던 쇼츠, 이제 추천이 줄어들어요.
유튜브 고객센터 정책과 최근 보도를 바탕으로 뭐가 바뀌었는지 정리했어요.
여러분 쇼츠엔 내 해설이나 편집이 얼마나 들어가 있나요?

#유튜브쇼츠 #유튜브알고리즘 #쇼츠추천`,
  cards: [
    { type: 'noteCover', size: 56, title: '쇼츠, 퍼오기만 하면 ==이제 덜 보여줘요==' },
    { type: 'noteMap', items: ['[[재업로드|pink]]면 덜 보여줘요', '[[수익화|blue]]는 또 다른 얘기', '[[해설·편집|teal]] 더하면 괜찮아요', '[[기준 숫자|orange]]는 아직 없어요'] },
    { type: 'noteItem', no: '1', head: '뭐가 바뀌었나, [[쇼츠 추천|pink]] 기준', size: 48,
      text: '예전엔 남의 영상을 그대로 올려도\n쇼츠 피드에 비슷하게 섞여 나왔어요.\n\n그런데 2026년 10월 1일부터 유튜브가\n추천 방식을 바꿨어요. 해설·편집 없이\n[[그대로 퍼온|blue]] 채널은 쇼츠 피드에서\n덜 추천된다고 여러 매체가 보도했어요.\n\n그래서 이제는 [[내가 뭘 더했는지|teal]]가\n추천을 가르는 기준이 됐어요.' },
    { type: 'noteItem', no: '2', head: '수익화는, [[또 다른 얘기|blue]]', size: 48,
      text: '쇼츠 추천이 줄어드는 거랑\n돈을 버느냐는 서로 다른 문제예요.\n\n수익화 여부는 \'재사용된 콘텐츠\' 정책이\n채널 전체를 보고 따로 판단해요\n(유튜브 고객센터).\n\n그러니까 추천이 줄었다고 바로\n[[수익화가 끊기는|teal]] 건 아니에요.' },
    { type: 'noteItem', no: '3', head: '그럼 뭐가, [[괜찮은 거냐면|teal]]', size: 48,
      text: '비평을 하려고 클립을 쓰거나,\n자기 생각을 더한 해설·모음·리액션은\n지금도 수익화가 [[돼요|blue]]\n(고객센터가 드는 예시).\n\n반대로 화면에 나오는 걸 그냥\n설명만 하면 독창적으로 안 쳐줘요.' },
    { type: 'noteItem', no: '4', head: '아직, [[모호한 것들|orange]]', size: 48,
      text: '유튜브는 \'얼마나 바꿔야 충분한지\'\n숫자는 공개하지 않았다고 보도됐어요.\n\n원작자 허락을 받았어도 재사용된\n콘텐츠 정책은 [[그대로 적용된다고|pink]]\n알려져 있어요.\n\n기준이 분명해질 때까진 내 해설을\n넉넉히 넣는 쪽이 안전해요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
