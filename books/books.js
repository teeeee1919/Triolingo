/*
  교재 목록 설정 파일 — 교재를 추가하려면 아래 목록에 한 줄씩 적으세요.
    id    : 사진 폴더 이름 (영문·숫자, 예: 'ssen')  → books/ssen/ 폴더를 만들어 사진을 넣어요
    title : 화면에 보일 교재 이름
    desc  : (선택) 한 줄 설명
    ext   : (선택) 사진 확장자. 기본 'jpg' (png, webp 도 가능 — 모든 사진이 같은 확장자여야 해요)
    cover : (선택) 표지 파일 이름. 없으면 cover.jpg → 1.jpg 순서로 찾아요
    pages : (선택) 총 쪽수. 없으면 사진이 끊길 때까지 자동으로 보여줘요
  사진 이름은 1.jpg, 2.jpg, 3.jpg … 처럼 숫자만 쓰세요. (01.jpg 처럼 앞에 0을 붙이면 안 돼요)
  이 파일에서 중3은 'm3' 입니다. (중1 m1, 중2 m2, 공통수학 cm, 대수 alg, 미적분 Ⅰ cal1, 확률과 통계 prob)
*/
window.BOOKS = {
  m3: [
    // { id: 'ssen', title: '쎈 중3-1', desc: '유형 연습', ext: 'jpg' },
    // { id: 'rpm', title: 'RPM 중3', ext: 'jpg' },
  ],
};
