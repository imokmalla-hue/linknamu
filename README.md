# 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스입니다.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 내용 수정

- 이름·소개·링크: `src/data/profile.ts`
- 프로필 사진: `public/`에 파일을 넣고 `profile.ts`의 `image` 경로를 변경

## 클릭 수 집계

`.env.example`을 `.env.local`로 복사하고 MongoDB Atlas 연결 문자열을 `MONGODB_URI`에 넣습니다.
값이 없어도 링크는 동작하며, 클릭 수만 기록되지 않습니다.

카드를 누르면 `/go/[id]`를 거쳐 이동하고, `clicks` 컬렉션에 `{ _id: 링크 id, count, lastClickedAt }`로 쌓입니다.

## 배포 (Vercel)

프로젝트 환경 변수에 `MONGODB_URI`를 등록합니다.
