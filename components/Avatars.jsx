import { memberPool, tints } from './data';

/** Rounded-square member avatars: shows up to `max`, then a "+N" tile. */
export default function Avatars({ count, offset = 0, max = 6, size = 's' }) {
  const shown = Math.min(max, count);
  return (
    <div className="stack">
      {Array.from({ length: shown }, (_, i) => {
        const k = (i + offset) % memberPool.length;
        return (
          <span key={k} className={`av ${size}`} style={{ background: tints[(i + offset) % tints.length] }}>
            {memberPool[k]}
          </span>
        );
      })}
      {count > max && <span className="plus">+{count - max}</span>}
    </div>
  );
}
