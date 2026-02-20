iPad Retro Hub 開発計画書

1. プロジェクト概要

目的: 学校のiPad（第9世代）の制限を回避し、ブラウザ上で動作する高性能マルチエミュレータポータル。

ターゲット: iPadOS Safari (PWA)

ハードウェア制限: RAM 3GB (A13 Bionic)

コア機能:

OneDriveからのストリーミング読み込み (Range Requests)

File System Access APIによるセーブデータとROMのローカル同期

PWAによるフルスクリーン動作

2. 技術スタック

Framework: Next.js (Static Export / output: 'export')

Styling: Tailwind CSS

Emulator: EmulatorJS / PPSSPP (WASM)

Storage: OneDrive (Public Direct Links)

3. 実装フェーズ

Phase 1: 基本構造とPWA化

Next.jsの静的書き出し設定。

manifest.json と Service Worker によるPWA化。

games.json を基にしたゲーム選択UI（カード形式）。

Phase 2: OneDrive ストリーミング読み込み

fetch を使用した HTTP Range Requests の実装。

巨大なISO/CHDファイルを一括ダウンロードせず、WASMの要求に応じてバイト範囲で取得するロジック。

Phase 3: ローカルファイルシステム同期

window.showDirectoryPicker を使用したフォルダ選択。

ゲーム内セーブ（.sav/.srm）の自動検知とフォルダへの永続化。

一度読み取ったROMブロックのローカルキャッシュ（ハイブリッド・ストリーミング）。

Phase 4: iPad第9世代向け最適化

メモリリークの徹底排除。

タッチ操作に最適化した仮想コントローラーのオーバーレイ。

低レイテンシなWebGL 2.0描画。

4. フォルダ構造（Tree形式）

.
├── src/
│   ├── app/
│   │   ├── page.tsx (ランチャー画面)
│   │   └── emulator/
│   │       └── page.tsx (エミュレータ実行画面)
│   ├── components/
│   │   ├── EmulatorContainer.tsx
│   │   ├── GameCard.tsx
│   │   └── VirtualController.tsx
│   ├── hooks/
│   │   ├── useFileSystem.ts
│   │   └── useOneDrive.ts
│   └── lib/
│       └── emulator-core.ts (WASMブリッジ)
├── public/
│   ├── lib/ (EmulatorJS本体)
│   ├── data/ (games.json)
│   └── manifest.json
└── next.config.js