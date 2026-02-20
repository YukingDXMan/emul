"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { OneDriveAccount } from '@/app/lib/types';
import { Cloud, Plus, Trash2, HardDrive, ShieldCheck, Database, FolderSync, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useFileSystem } from '@/hooks/useFileSystem';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  accounts: OneDriveAccount[];
  onAddAccount: () => void;
  onRemoveAccount: (id: string) => void;
}

export function SettingsDrawer({ isOpen, onClose, accounts, onAddAccount, onRemoveAccount }: SettingsDrawerProps) {
  const { isSupported, isConnected, requestPermission, directoryHandle } = useFileSystem();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="bg-card border-l-white/5 w-full sm:max-w-md p-6 overflow-y-auto">
        <SheetHeader className="mb-8">
          <SheetTitle className="text-2xl font-headline font-bold text-white flex items-center gap-2">
            <Cloud className="w-6 h-6 text-primary" />
            Cloud & Storage Nodes
          </SheetTitle>
          <SheetDescription className="text-white/40">
            Connect multiple OneDrive accounts and local folders for high-speed sync.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-8">
          {/* Local Directory Sync Section */}
          <section className="space-y-4">
            <h3 className="text-xs font-semibold text-primary uppercase tracking-widest flex items-center gap-2">
              <FolderSync className="w-3.5 h-3.5" />
              Local Save Sync
            </h3>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-4">
              {!isSupported ? (
                <div className="flex items-start gap-3 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p className="text-xs leading-relaxed">
                    Your browser does not support Local File Access. Save data will be kept in browser storage.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">
                        {isConnected ? 'Folder Linked' : 'No Folder Linked'}
                      </p>
                      <p className="text-[10px] text-white/40">
                        {isConnected ? `Current: ${directoryHandle?.name}` : 'Link a folder to auto-sync .sav files'}
                      </p>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={requestPermission}
                      className={`h-9 rounded-full px-4 ${isConnected ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'bg-primary text-primary-foreground'}`}
                    >
                      {isConnected ? 'Change Folder' : 'Link Folder'}
                    </Button>
                  </div>
                  {isConnected && (
                    <div className="flex items-center gap-2 text-[10px] text-primary/60">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Direct writing to local storage enabled.
                    </div>
                  )}
                </>
              )}
            </div>
          </section>

          {/* Connected Accounts Section */}
          <section className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-semibold text-primary uppercase tracking-widest">Connected Accounts</h3>
              <Button size="sm" onClick={onAddAccount} className="h-8 rounded-full bg-white/5 border border-white/10 hover:bg-primary hover:text-primary-foreground">
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
            
            <div className="space-y-3">
              {accounts.length === 0 ? (
                <div className="p-8 rounded-2xl border-2 border-dashed border-white/5 flex flex-col items-center text-center">
                  <Cloud className="w-12 h-12 text-white/10 mb-2" />
                  <p className="text-sm text-white/40">No storage connected</p>
                </div>
              ) : (
                accounts.map((acc) => (
                  <div key={acc.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                        <Cloud className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{acc.displayName}</p>
                        <p className="text-xs text-white/40">{acc.email}</p>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onRemoveAccount(acc.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xs font-semibold text-primary uppercase tracking-widest">iPad Performance</h3>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2 text-white/60">
                    <HardDrive className="w-4 h-4" />
                    Segment Cache
                  </span>
                  <span className="text-white">1.2 GB / 5 GB</span>
                </div>
                <Progress value={24} className="h-2 bg-white/5" />
              </div>
              
              <div className="pt-2 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[11px] text-white/40">
                  <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
                  Optimized for iPad 9th Gen (3GB RAM)
                </div>
                <div className="flex items-center gap-2 text-[11px] text-white/40">
                  <Database className="w-3.5 h-3.5 text-secondary" />
                  Streaming Buffer: High Performance
                </div>
              </div>

              <Button variant="outline" className="w-full h-10 rounded-xl border-white/10 hover:bg-destructive hover:text-destructive-foreground hover:border-transparent transition-all">
                Clear Local Cache
              </Button>
            </div>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}
