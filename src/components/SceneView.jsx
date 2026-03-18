import { useMemo } from 'react';
import PixelAvatar from './PixelAvatar';
import { USERS, SPRITES } from '../data/chatData';

// ── Pixel art SVG decorations ────────────────────────────────────────────
function Monitor() {
  return (
    <svg width="56" height="50" viewBox="0 0 56 50" style={{ imageRendering: 'pixelated', display: 'block' }}>
      <rect x="1" y="1" width="54" height="36" fill="#0d1117" stroke="#00ff88" strokeWidth="2"/>
      <rect x="5" y="5" width="46" height="28" fill="#06090f"/>
      {/* Code lines on screen */}
      <rect x="7" y="9"  width="24" height="2" fill="#00ff88" opacity="0.9"/>
      <rect x="7" y="13" width="36" height="2" fill="#7f5af0" opacity="0.9"/>
      <rect x="7" y="17" width="18" height="2" fill="#ff6b35" opacity="0.8"/>
      <rect x="7" y="21" width="30" height="2" fill="#00ccff" opacity="0.8"/>
      <rect x="7" y="25" width="12" height="2" fill="#00ff88" opacity="0.5"/>
      {/* Cursor blink - static for now */}
      <rect x="7" y="29" width="6" height="2" fill="#00ff88" opacity="0.9"/>
      {/* Stand */}
      <rect x="24" y="37" width="8" height="7" fill="#2a2a3a"/>
      <rect x="18" y="44" width="20" height="4" fill="#1e1e2e"/>
    </svg>
  );
}

function Plant() {
  return (
    <svg width="32" height="42" viewBox="0 0 32 42" style={{ imageRendering: 'pixelated', display: 'block' }}>
      <rect x="8"  y="28" width="16" height="14" fill="#5c2d0e"/>
      <rect x="6"  y="26" width="20" height="4"  fill="#7a3d14"/>
      <rect x="8"  y="28" width="16" height="3"  fill="#2d1a0a"/>
      <rect x="15" y="16" width="2"  height="12" fill="#1a7a22"/>
      {/* Left leaf */}
      <rect x="4"  y="10" width="12" height="10" fill="#00aa44"/>
      <rect x="6"  y="8"  width="8"  height="4"  fill="#00cc55"/>
      {/* Right leaf */}
      <rect x="16" y="8"  width="12" height="10" fill="#00bb44"/>
      <rect x="18" y="6"  width="8"  height="4"  fill="#00dd55"/>
      {/* Top leaf */}
      <rect x="10" y="4"  width="12" height="8"  fill="#33ee66"/>
    </svg>
  );
}

function Bookshelf() {
  return (
    <svg width="44" height="54" viewBox="0 0 44 54" style={{ imageRendering: 'pixelated', display: 'block' }}>
      <rect x="0" y="0" width="44" height="54" fill="#4a2e10"/>
      {/* Shelves */}
      <rect x="0" y="0"  width="44" height="3"  fill="#6b421a"/>
      <rect x="0" y="20" width="44" height="3"  fill="#6b421a"/>
      <rect x="0" y="40" width="44" height="3"  fill="#6b421a"/>
      <rect x="0" y="51" width="44" height="3"  fill="#6b421a"/>
      {/* Row 1 books */}
      <rect x="2"  y="3"  width="7"  height="17" fill="#cc2200"/>
      <rect x="10" y="3"  width="5"  height="17" fill="#2233cc"/>
      <rect x="16" y="3"  width="8"  height="17" fill="#ddcc00"/>
      <rect x="25" y="3"  width="5"  height="17" fill="#00aa44"/>
      <rect x="31" y="3"  width="11" height="17" fill="#cc5500"/>
      {/* Row 2 books */}
      <rect x="2"  y="23" width="9"  height="17" fill="#7f5af0"/>
      <rect x="12" y="23" width="6"  height="17" fill="#00aacc"/>
      <rect x="19" y="23" width="7"  height="17" fill="#ff44aa"/>
      <rect x="27" y="23" width="15" height="17" fill="#eecc00"/>
      {/* Row 3 books */}
      <rect x="2"  y="43" width="6"  height="8"  fill="#cc3300"/>
      <rect x="9"  y="43" width="10" height="8"  fill="#334499"/>
      <rect x="20" y="43" width="6"  height="8"  fill="#22aa44"/>
      <rect x="27" y="43" width="15" height="8"  fill="#996600"/>
    </svg>
  );
}

function Lamp() {
  return (
    <svg width="20" height="52" viewBox="0 0 20 52" style={{ imageRendering: 'pixelated', display: 'block' }}>
      {/* Lamp shade */}
      <rect x="2"  y="0"  width="16" height="3"  fill="#ffcc00"/>
      <rect x="1"  y="3"  width="18" height="10" fill="#ffdd44"/>
      <rect x="0"  y="13" width="20" height="3"  fill="#ffcc00"/>
      {/* Pole */}
      <rect x="9"  y="16" width="2"  height="30" fill="#555"/>
      {/* Base */}
      <rect x="4"  y="46" width="12" height="3"  fill="#444"/>
      <rect x="2"  y="49" width="16" height="3"  fill="#333"/>
    </svg>
  );
}

// ── Character X positions (%) ────────────────────────────────────────────
const X_SLOTS = [12, 21, 31, 42, 53, 63, 74];

export default function SceneView({ room, latestPerUser, freshMsgIds }) {
  const members = room.members;

  return (
    <div className="scene" style={{ '--room-color': room.color }}>
      {/* Ceiling spotlight cone */}
      <div className="scene__spotlight" />

      {/* Wall */}
      <div className="scene__wall" />

      {/* Floor */}
      <div className="scene__floor">
        <div className="scene__floor-line" />
      </div>

      {/* Decorations */}
      <div className="scene__decoration" style={{ position: 'absolute', left: '1%', bottom: 'calc(38% + 0px)', zIndex: 1 }}>
        <Bookshelf />
      </div>
      <div className="scene__decoration" style={{ position: 'absolute', left: '7%', bottom: 'calc(38% + 0px)', zIndex: 1 }}>
        <Lamp />
      </div>
      <div className="scene__decoration" style={{ position: 'absolute', right: '3%', bottom: 'calc(38% + 0px)', zIndex: 1 }}>
        <Monitor />
      </div>
      <div className="scene__decoration" style={{ position: 'absolute', right: '10%', bottom: 'calc(38% + 0px)', zIndex: 1 }}>
        <Plant />
      </div>

      {/* Room tag */}
      <div className="scene__room-tag">
        {room.icon} <span>#{room.name}</span>
      </div>

      {/* Characters */}
      {members.map((userId, idx) => {
        const user = USERS[userId];
        const sprite = SPRITES[user?.sprite];
        const accentColor = sprite?.palette[2] || '#00ff88';
        const latestMsg = latestPerUser[userId];
        const isFresh = latestMsg ? freshMsgIds.has(latestMsg.id) : false;
        const isOnline = user?.status === 'online';
        const isMe = userId === 'me';
        const xPos = X_SLOTS[idx % X_SLOTS.length];

        return (
          <div
            key={userId}
            className={[
              'scene__char',
              isOnline ? 'scene__char--online' : 'scene__char--offline',
              isMe ? 'scene__char--me' : '',
              isFresh ? 'scene__char--speaking' : '',
            ].filter(Boolean).join(' ')}
            style={{ left: `${xPos}%` }}
          >
            {/* Speech bubble */}
            {latestMsg && (
              <div
                className={`scene__bubble ${isFresh ? 'scene__bubble--fresh' : 'scene__bubble--stale'}`}
                style={{ '--char-color': accentColor }}
              >
                {latestMsg.text.length > 28 ? latestMsg.text.slice(0, 26) + '…' : latestMsg.text}
                <div className="scene__bubble-tail" />
              </div>
            )}

            {/* Avatar */}
            <div className="scene__char-avatar" style={{ position: 'relative' }}>
              <PixelAvatar spriteKey={user?.sprite || 'coder'} size={5} glow={isOnline && isFresh} />
              {isMe && <div className="scene__char-youbadge">YOU</div>}
            </div>

            {/* Name tag */}
            <div className="scene__char-name" style={{ color: isMe ? 'var(--yellow)' : accentColor }}>
              {isMe ? '★ 나' : user?.name}
            </div>

            {/* Shadow */}
            <div className="scene__char-shadow" />
          </div>
        );
      })}
    </div>
  );
}
