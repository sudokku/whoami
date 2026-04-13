import Phaser from 'phaser';

interface TiledProperty {
  name: string;
  type: string;
  value: string | number | boolean;
}

export function getTiledProp<T>(
  obj: Phaser.Types.Tilemaps.TiledObject,
  key: string
): T | undefined {
  const props = obj.properties as TiledProperty[] | undefined;
  if (!Array.isArray(props)) return undefined;
  return props.find(p => p.name === key)?.value as T | undefined;
}
