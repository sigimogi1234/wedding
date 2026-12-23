// 계좌 정보: 전체 버전(주소 끝에 아무것도 없는 것)에서만 불러온다.
// 간단 버전(/simple/)은 이 파일을 불러오지 않으므로 부모님 성함이 어디에도 나오지 않는다.
// 번호를 비워 두면 "계좌번호 입력 예정"으로 보인다. 채우면 복사 버튼이 생긴다.
const ACCOUNTS = [
  { side: '신랑측', people: [
    { name: '이성훈', bank: '', number: '' },
    { name: '임완수', bank: '', number: '' },
    { name: '이준하', bank: '', number: '' },
  ] },
  { side: '신부측', people: [
    { name: '김정규', bank: '', number: '' },
    { name: '박선주', bank: '', number: '' },
    { name: '김진아', bank: '', number: '' },
  ] },
];
