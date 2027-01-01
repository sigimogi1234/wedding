// 계좌 정보 (전체 버전). 두 번째 버전(/simple/)은 tools/build_simple.py 가 이 파일에서 신부측 부모님만 바꿔 docs/simple/accounts.js 로 만든다.
// 번호를 비워 두면 "계좌번호 입력 예정"으로 보인다. 채우면 그 줄 전체를 누르면 복사된다.
const ACCOUNTS = [
  { side: '신랑측', people: [
    { name: '이성훈', bank: '신한은행', number: '110-245-155110' },
    { name: '임완수', bank: '우리은행', number: '485-07-015581' },
    { name: '이준하', bank: '신한은행', number: '110-445-714540' },
  ] },
  { side: '신부측', people: [
    { name: '김정규', bank: '우리은행', number: '1002-650-162961' },
    { name: '박선주', bank: '농협은행', number: '302-0958-3089-31' },
    { name: '김진아', bank: '기업은행', number: '070-167602-02-015' },
  ] },
];
