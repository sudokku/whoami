import Phaser from 'phaser';
import { SceneKeys } from '../SceneKeys';
import { GameState } from '../GameState';
import { getTiledProp } from '../utils/tiledUtils';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: SceneKeys.Boot });
  }

  preload(): void {
    this.load.image('tileset-field', 'assets/ninja-adventure/Backgrounds/Tilesets/TilesetField.png');
  }

  create(): void {
    GameState.init(this);

    // Compile-time proof that SceneKeys, GameState, getTiledProp work under strict TS
    const _key: SceneKeys = SceneKeys.Boot;
    const _prop = getTiledProp<string>(
      { properties: [] } as unknown as Phaser.Types.Tilemaps.TiledObject,
      'test'
    );

    this.add.image(192, 108, 'tileset-field');

    this.add.text(4, 4, `Phase 1 Boot — ${_key}${_prop !== undefined ? ` (${_prop})` : ''}`, {
      fontSize: '8px',
      color: '#ffffff',
    });
  }
}
