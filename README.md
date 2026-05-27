# START-UP Game Studio

## Sếp Đang Tới (game chính)

Game kiểu **[Ám sát nhà vua](https://en.wikipedia.org/wiki/Murder_(game)) / Murder** — phiên bản văn phòng:

- **Giữ** chuột hoặc `SPACE` → lưới TikTok (tiến độ tăng khi sếp quay lưng)
- **Thả** khi sếp quay lại → giả vờ Excel
- Bị bắt khi vẫn giữ lúc sếp nhìn → Game Over
- Thắng sau **3 phiên** lưới web an toàn

Logic boss: `src/game/slack/BossController.js` (SAFE → WARNING → WATCHING, timing ngẫu nhiên như reaction-game).

## Tham chiếu gộp từ repo khác

| Thành phần | Vai trò | Nguồn |
|------------|---------|--------|
| **Reaction Timer** | Timing / false start | [JacintoDesign/reaction-game](https://github.com/JacintoDesign/reaction-game) |
| **Shadow Maze** | AI, vision, stealth | [DeiTsukiii/shadow-maze](https://github.com/DeiTsukiii/shadow-maze) |
| **Phaser template** | Demo EventBus + React | [phaserjs/template-react](https://github.com/phaserjs/template-react) |

## Cấu trúc

```
START-UP/
├── src/
│   ├── App.jsx              # Hub chọn game
│   ├── GameHub.jsx
│   ├── PhaserDemo.jsx       # Template Phaser + React
│   ├── game/                # Scenes Phaser 4 (main)
│   ├── shared/reaction/     # GameState dùng chung
│   └── references/          # Bản sao mã để đọc / port
├── public/
│   ├── assets/              # Assets template
│   └── references/          # Reaction + Shadow chạy qua iframe
└── vite/
```

## Chạy

```bash
npm install
npm run dev
```

Mở `http://localhost:8080` → Hub → **Sếp Đang Tới**.

- **Sếp Đang Tới**: game chính (Phaser 4).
- **Reaction / Shadow**: iframe tham chiếu trong `public/references/`.

Không gửi telemetry: `npm run dev-nolog`

## Phát triển tiếp

- Logic hold/release (game “Sếp đang tới”): port từ `ReactionGameState` trong `src/shared/reaction/gameState.js`.
- AI / tầm nhìn: tham khảo `src/references/shadow-maze/`.
- Scene mới: thêm trong `src/game/scenes/` và đăng ký trong `src/game/main.js`.

## License

Template Phaser: MIT (xem `LICENSE`). Các reference giữ license repo gốc.
