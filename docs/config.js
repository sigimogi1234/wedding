// 사진과 계좌는 이 파일만 고치면 된다.
// 사진은 photos/ 폴더에 넣고 파일 이름을 적는다. 빈 칸('')은 자리 표시로 보인다.
const PHOTOS = {
  main: 'cover.jpg',     // 첫 화면 이미지, 세로 9:16(문구가 들어간 완성본이라 잘리지 않게 통째로 보여 준다)
  middle: 'middle.jpg',  // 인사말 아래, 가로 4:3
  // 갤러리 6장. shape: 'tall' 세로 3:4(두 장씩 나란히), 'wide' 가로 4:3(한 줄에 한 장), 'solo' 세로 4:5(한 줄에 한 장)
  gallery: [
    { file: 'g1.jpg', shape: 'tall' }, { file: 'g2.jpg', shape: 'tall' },
    { file: 'g3.jpg', shape: 'wide' },
    { file: 'g4.jpg', shape: 'tall' }, { file: 'g5.jpg', shape: 'tall' },
    { file: 'g6.jpg', shape: 'wide' },
  ],
};

// 방명록: 서버를 연결하기 전까지는 false로 두어 화면에서 감춘다.
const GUESTBOOK = true;

// Firebase 웹 앱 설정(콘솔의 프로젝트 설정 > 내 앱). projectId를 채우면 방명록이 서버에 저장된다.
const FIREBASE = { apiKey: 'AIzaSyA1jvXcGF6fCcXST0AVar0ezBnIMehXefw', authDomain: 'wedding-gb-z3tln9.firebaseapp.com', projectId: 'wedding-gb-z3tln9', appId: '1:339859352473:web:f384f5e0749290dd5ac108' };

// 번호를 비워 두면 "계좌번호 입력 예정"으로 보인다. 채우면 복사 버튼이 생긴다.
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
