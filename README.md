# Sếp Đang Tới

Game văn phòng kiểu **Ám sát nhà vua / Murder** — giữ chuột hoặc `SPACE` để lưới web, thả khi sếp quay lại.

## Cách chơi

- **Giữ** chuột / `SPACE` → lưới TikTok (khi sếp quay lưng)
- **Thả** khi sếp nhìn → giả vờ Excel
- Bị bắt nếu vẫn giữ lúc sếp nhìn
- Thắng sau **3 phiên** lưới web

## Chạy local

```bash
npm install
npm run dev
```

Mở `http://localhost:8080`

## Build

```bash
npm run build
npm run preview
```

## Cấu trúc

```
src/
├── game/
│   ├── slack/           # Logic boss, layout màn hình
│   ├── scenes/slack/    # Menu, Office, GameOver
│   ├── slackMain.js
│   └── EventBus.js
├── SlackGame.jsx
└── SlackPhaserGame.jsx
public/assets/office-bg.png       # nền văn phòng 1024×576 (không người) — thay file này nếu đổi nền
public/assets/employee-sheet.png  # spritesheet nhân viên 4×4 (256×192 mỗi ô); sau khi thay JPEG, chạy `npm run process:sprites`
```

## Stack

- Phaser 4
- React 19
- Vite 6
