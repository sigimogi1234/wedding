// 사진과 계좌는 이 파일만 고치면 된다.
// 사진은 photos/ 폴더에 넣고 파일 이름을 적는다. 빈 칸('')은 자리 표시로 보인다.
const PHOTOS = {
  main: '',    // 표지, 세로 3:4
  middle: '',  // 인사말 아래, 가로 4:3
  last: '',    // 마지막, 세로 3:4
  // 갤러리. shape: 'tall' 세로 3:4(두 장씩 나란히), 'wide' 가로 4:3(한 줄에 한 장)
  gallery: [
    { file: '', shape: 'tall' }, { file: '', shape: 'tall' },
    { file: '', shape: 'wide' },
    { file: '', shape: 'tall' }, { file: '', shape: 'tall' },
    { file: '', shape: 'wide' },
    { file: '', shape: 'tall' }, { file: '', shape: 'tall' },
  ],
};

// bank와 number를 채우면 복사 버튼이 생긴다.
const ACCOUNTS = [
  { side: '신랑측', people: [
    { name: '이준하', bank: '', number: '' },
    { name: '이성훈', bank: '', number: '' },
    { name: '임완수', bank: '', number: '' },
  ] },
  { side: '신부측', people: [
    { name: '김진아', bank: '', number: '' },
    { name: '김정규', bank: '', number: '' },
    { name: '박선주', bank: '', number: '' },
  ] },
];
