import Phaser from 'phaser';

export class GameState {
  private static _scene: Phaser.Scene | null = null;

  static init(scene: Phaser.Scene): void {
    GameState._scene = scene;
    GameState.loadFromStorage();
  }

  private static registry(): Phaser.Data.DataManager {
    if (!GameState._scene) {
      throw new Error('GameState.init() must be called before accessing registry');
    }
    return GameState._scene.registry;
  }

  static get musicMuted(): boolean {
    return (GameState.registry().get('musicMuted') as boolean) ?? false;
  }

  static set musicMuted(val: boolean) {
    GameState.registry().set('musicMuted', val);
    try {
      localStorage.setItem('musicMuted', String(val));
    } catch {
      // localStorage may be unavailable (private browsing, iframe restrictions)
    }
  }

  static loadFromStorage(): void {
    try {
      const stored = localStorage.getItem('musicMuted');
      if (stored !== null) {
        GameState.registry().set('musicMuted', stored === 'true');
      }
    } catch {
      // localStorage may be unavailable
    }
  }
}
