# Portfolio — Lê Bá Khánh

React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · Motion · Lenis · React Compiler

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # ra thư mục dist/
```

## Sửa nội dung

Toàn bộ text, dự án, kỹ năng, kinh nghiệm nằm ở `src/data/profile.ts`.
Tìm `TODO` để điền email, GitHub/LinkedIn, link CV, thời gian làm việc.

## Cấu trúc

- `src/components/` — mỗi section một file (Hero, About, Stack, Projects, Experience, Contact)
- `CommandPalette.tsx` — menu ⌘K / Ctrl+K
- `EventStream.tsx` — luồng log mô phỏng ở hero
- Màu và font: khối `@theme` trong `src/index.css`

## Deploy

Vercel/Netlify: build command `pnpm build`, output `dist`.

## CV

- File tải về: `public/LeBaKhanh-CV.pdf` (nút "CV" ở hero và "Tải CV" ở mục Liên hệ).
- Nguồn: `cv/cv.html`. Sửa xong mở bằng Chrome → In (⌘P) → Lưu thành PDF, khổ A4, lề "Mặc định", bật "Đồ họa nền", rồi ghi đè `public/LeBaKhanh-CV.pdf`.
