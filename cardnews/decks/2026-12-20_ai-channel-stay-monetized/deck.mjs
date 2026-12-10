// 2026-12-20 · Adam Del Duca 「Warning: YouTube Is DEMONETIZING Channels In 2027 That Do THIS」(G-midHLtAlA) — 유튜브 정책(2026-07 개정) 설명
// 4.8K 구독, 7.2K회·4.5x 배수(2026-12-03 업로드, 2026-12-14 수집). 근거 = source.md
export default {
  title: 'AI로 채널 만들어도, 수익화 안 끊기려면',
  brand: '흰지로의 트렌드 노트', theme: 'note', big: true, font: 'pretendard',
  src: { creator: 'Adam Del Duca', title: 'Warning: YouTube Is DEMONETIZING Channels In 2027 That Do THIS' },
  credit: '© Adam Del Duca',
  date: '2026-12-20', status: '초안',
  inkW: 900,
  blockW: 960,
  lh: 1.62,
  gapHead: 38,
  source: { channel: 'Adam Del Duca', video: 'https://www.youtube.com/watch?v=G-midHLtAlA' },
  post: `AI로 영상을 만든다고 무조건 수익화가 끊기는 건 아니에요. 다만 조심할 게 몇 가지 있어요.
유튜브의 2026년 정책 기준으로, AI 채널이 수익화를 잃는 흔한 이유를 정리했어요.
여러분 채널은 AI 목소리·AI 라벨 관리를 어떻게 하고 계신가요?

#유튜브수익화 #AI유튜브 #유튜브정책`,
  cards: [
    { type: 'noteCover', size: 54, title: 'AI로 채널 만들어도, ==수익화 안 끊기려면==' },
    { type: 'noteMap', items: ['AI 목소리가 [[포화|pink]]되면 위험해요', '민감 분야에서 [[전문가 행세|blue]] 금지', 'AI 흔적 [[숨기면|teal]] 더 위험해요', '라벨 붙여도 [[손해 없어요|orange]]'] },
    { type: 'noteItem', no: '1', head: 'AI 목소리가, [[포화|pink]]되면 위험해요', size: 48,
      text: '많이 쓰는 AI 목소리 하나가 100만 명\n넘게 쓰이면 "대량 생산 콘텐츠"로 \n[[찍히기 쉽다고|blue]] 해요.\n\n사용자 5만 명 이하인 목소리를 고르라고\n조언해요(ElevenLabs 등에서 확인 가능).\n\n목소리를 복제하거나 덜 쓰이는 걸 고르는\n식으로 [[관리하라고|teal]] 해요.' },
    { type: 'noteItem', no: '2', head: '민감 분야에서, [[전문가 행세|blue]] 금지', size: 48,
      text: '유튜브는 금융·건강·법률·의료 같은\n민감한 주제를 따로 지정해 뒀어요.\n\nAI 의사가 건강 비법을 알려주거나,\nAI 변호사가 법률 조언을 하는 식의\n["전문가 행세"는|pink] 안 된대요.\n\n이 분야에서 채널을 만드는 것 자체는\n[[괜찮다고|teal]] 해요.' },
    { type: 'noteItem', no: '3', head: 'AI 흔적, [[숨기면|teal]] 더 위험해요', size: 48,
      text: 'AI 영상엔 SynthID라는 보이지 않는\n워터마크가 화면 픽셀에 남는다고 해요.\n\n이건 압축·자르기·크기 조절을 해도\n[[안 지워진다고|pink]] 해요.\n\n숨기려다 들키면 AI임을 밝히지 않은\n걸로 보여, 오히려 [[계정 정지|orange]] 위험이 커져요.' },
    { type: 'noteItem', no: '4', head: '라벨 붙여도, [[손해 없어요|orange]]', size: 48,
      text: 'AI로 만들었다고 업로드할 때 체크해도\n노출·수익에는 [[영향이 없다고|pink]]\n유튜브가 밝혔어요.\n\n그러니 숨기려고 애쓸 이유가 없어요.\n\n솔직하게 라벨을 붙이는 쪽이 [[더 안전하다고|blue]]\nAdam은 말해요.' },
    { type: 'noteCta', head: '더 궁금한 건 [[커뮤니티|pink]]에 남겨 주세요',
      steps: [
        { img: 'assets/cta_step1_channel.png' },
        { img: 'assets/cta_step2_write.png' },
      ] },
  ],
};
