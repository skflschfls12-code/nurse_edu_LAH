// 시험용: 병원 PC·휴대폰에서 이 사이트와 데이터를 주고받을 수 있는지 확인
// GET /api/ping  → 받기 시험
// POST /api/ping → 보내기 시험 (보낸 내용을 그대로 돌려줌, 저장은 안 함)
export async function onRequest({ request }) {
  let got = null;
  if (request.method === 'POST') {
    try { got = await request.json(); } catch (e) { got = '(내용을 읽지 못함)'; }
  }
  const body = { ok: true, method: request.method, time: new Date().toISOString(), got };
  return new Response(JSON.stringify(body), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
