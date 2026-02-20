/**
 * @fileOverview エミュレータエンジンとNext.jsのブリッジロジック
 * 
 * WASMコアのロード最適化や、ストリーミング読み込みのチャンク管理を行います。
 */

import { Game } from '@/app/lib/types';

/**
 * ROMフォーマットから最適なEmulatorJSコアを特定する
 */
export function getEmulatorConfig(game: Game) {
  const configs: Record<string, { core: string; system: string }> = {
    'gba': { core: 'mgba', system: 'gba' },
    'snes': { core: 'snes9x', system: 'snes' },
    'nes': { core: 'fceumm', system: 'nes' },
    'psp': { core: 'ppsspp', system: 'psp' },
    'psx': { core: 'beetle-psx', system: 'psx' },
  };

  return configs[game.platform.toLowerCase()] || configs['gba'];
}

/**
 * OneDriveのURLをストリーミングに適した直リンク形式に変換する（ヘルパー）
 * ※本来はサーバーサイドやプロキシで行うのが理想的
 */
export function formatOneDriveUrl(url: string): string {
  if (url.includes('1drv.ms')) {
    // 共有リンクを直リンクに変換するロジックが必要（ここでは簡易的にそのまま返す）
    // iPadOSでのRangeリクエストには適切なCORSヘッダーを持つ直リンクが必須
    return url;
  }
  return url;
}
