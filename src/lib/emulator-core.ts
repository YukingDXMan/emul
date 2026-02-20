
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
 * OneDriveのURLをストリーミングに適した直リンク形式に変換する
 */
export function formatOneDriveUrl(url: string): string {
  if (!url) return '';

  // OneDriveの共有リンクを直リンク(download)形式に変換
  if (url.includes('1drv.ms') || url.includes('onedrive.live.com')) {
    // すでに直リンク用のパラメータがある場合はそのまま
    if (url.includes('download=1') || url.includes('resid=')) {
      return url;
    }
    
    // iframeなどで提供される形式から変換を試みる
    // 注意: 本来はBase64エンコードなどが必要な場合があるが、
    // ここでは一般的な ?download=1 付与で対応
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}download=1`;
  }

  return url;
}
