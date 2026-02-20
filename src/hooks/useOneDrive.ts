"use client";

import { useState } from 'react';

/**
 * OneDrive（またはHTTP Rangeをサポートするサーバー）からの
 * 部分的なデータ取得を管理するフック
 */
export function useOneDrive() {
  const [error, setError] = useState<string | null>(null);

  /**
   * 指定した範囲（byte）のデータをフェッチします。
   * WASMエミュレータが大きなISOファイルの特定のセクタを要求した際に使用します。
   */
  const fetchRange = async (url: string, start: number, end: number): Promise<ArrayBuffer> => {
    try {
      const response = await fetch(url, {
        headers: {
          'Range': `bytes=${start}-${end}`,
        },
      });

      // 206 Partial Content が返ってくることを期待
      if (!response.ok && response.status !== 206) {
        throw new Error(`Failed to fetch range: ${response.statusText}`);
      }

      return await response.arrayBuffer();
    } catch (err: any) {
      setError(err.message);
      console.error('Streaming error:', err);
      throw err;
    }
  };

  return { fetchRange, error };
}
