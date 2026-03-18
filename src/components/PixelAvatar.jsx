import { SPRITES } from '../data/chatData';

export default function PixelAvatar({ spriteKey = 'coder', size = 4, glow }) {
  const sprite = SPRITES[spriteKey] || SPRITES.coder;
  const { palette, grid } = sprite;
  const total = grid.length * grid[0].length;
  const px = size;

  return (
    <div
      style={{
        display: 'inline-block',
        imageRendering: 'pixelated',
        flexShrink: 0,
        filter: glow ? `drop-shadow(0 0 4px ${palette[2] || '#00ff88'})` : 'none',
      }}
    >
      <svg
        width={grid[0].length * px}
        height={grid.length * px}
        style={{ display: 'block', imageRendering: 'pixelated' }}
      >
        {grid.map((row, rowIdx) =>
          row.map((colorIdx, colIdx) => {
            const color = palette[colorIdx];
            if (!color || color === 'transparent') return null;
            return (
              <rect
                key={rowIdx * 100 + colIdx}
                x={colIdx * px}
                y={rowIdx * px}
                width={px}
                height={px}
                fill={color}
              />
            );
          })
        )}
      </svg>
    </div>
  );
}
