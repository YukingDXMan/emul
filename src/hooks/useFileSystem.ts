"use client";

import { useState, useCallback } from 'react';

/**
 * iPadのファイルシステム（Directory Picker）へのアクセスを管理するフック
 */
export function useFileSystem() {
  const [directoryHandle, setDirectoryHandle] = useState<FileSystemDirectoryHandle | null>(null);
  const [isSupported] = useState(() => typeof window !== 'undefined' && 'showDirectoryPicker' in window);

  const requestPermission = useCallback(async () => {
    if (!isSupported) {
      console.warn('File System Access API is not supported in this browser.');
      return null;
    }

    try {
      const handle = await window.showDirectoryPicker({
        mode: 'readwrite',
      });
      setDirectoryHandle(handle);
      return handle;
    } catch (err) {
      console.error('Directory selection failed:', err);
      return null;
    }
  }, [isSupported]);

  const saveFile = useCallback(async (fileName: string, content: Blob) => {
    if (!directoryHandle) return;

    try {
      const fileHandle = await directoryHandle.getFileHandle(fileName, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(content);
      await writable.close();
    } catch (err) {
      console.error('Failed to save file:', err);
    }
  }, [directoryHandle]);

  const readFile = useCallback(async (fileName: string) => {
    if (!directoryHandle) return null;

    try {
      const fileHandle = await directoryHandle.getFileHandle(fileName);
      const file = await fileHandle.getFile();
      return await file.arrayBuffer();
    } catch (err) {
      console.error('Failed to read file:', err);
      return null;
    }
  }, [directoryHandle]);

  return {
    isSupported,
    directoryHandle,
    requestPermission,
    saveFile,
    readFile,
    isConnected: !!directoryHandle
  };
}
