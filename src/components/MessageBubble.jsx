import PixelAvatar from './PixelAvatar';
import { USERS, SPRITES } from '../data/chatData';

function formatTime(isoString) {
  const d = new Date(isoString);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function MessageBubble({ message, isNew }) {
  const user = USERS[message.userId];
  const isMe = message.userId === 'me';
  const sprite = SPRITES[user?.sprite] || SPRITES.coder;

  return (
    <div className={`msg-wrap ${isMe ? 'msg-wrap--me' : ''} ${isNew ? 'msg-wrap--new' : ''}`}>
      {!isMe && (
        <div className="msg-avatar">
          <PixelAvatar spriteKey={user?.sprite || 'coder'} size={4} glow />
        </div>
      )}

      <div className="msg-content">
        {!isMe && (
          <div className="msg-header">
            <span className="msg-name" style={{ color: sprite.palette[2] || '#00ff88' }}>
              {user?.name || '???'}
            </span>
            <span className="msg-level">Lv.{user?.level}</span>
            <span className="msg-time">{formatTime(message.ts)}</span>
          </div>
        )}

        <div className={`msg-bubble ${isMe ? 'msg-bubble--me' : 'msg-bubble--other'}`}
             style={isMe ? {} : { '--accent': sprite.palette[2] || '#00ff88' }}>
          <span className="msg-text">{message.text}</span>
        </div>

        {isMe && (
          <div className="msg-meta-me">
            <span className="msg-time">{formatTime(message.ts)}</span>
            <span className="msg-read">✓✓</span>
          </div>
        )}
      </div>

      {isMe && (
        <div className="msg-avatar">
          <PixelAvatar spriteKey="me" size={4} glow />
        </div>
      )}
    </div>
  );
}
