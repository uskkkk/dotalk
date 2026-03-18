import { useState } from 'react';
import { USERS } from '../data/chatData';
import PixelAvatar from './PixelAvatar';

function formatTime(isoString) {
  const d = new Date(isoString);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function RoomList({ rooms, selectedId, onSelect }) {
  const [hovered, setHovered] = useState(null);

  const onlineCount = Object.values(USERS).filter(u => u.status === 'online').length;

  return (
    <aside className="room-list">
      {/* Header */}
      <div className="room-list__header">
        <div className="room-list__logo">
          <span className="logo-dot">■</span>
          <span className="logo-text">DOTALK</span>
          <span className="logo-dot blink">█</span>
        </div>
        <div className="room-list__tagline">PIXEL CHAT v1.0</div>
      </div>

      {/* Online status bar */}
      <div className="room-list__status-bar">
        <span className="status-dot online-pulse" />
        <span className="status-text">ONLINE {onlineCount} / {Object.keys(USERS).length}</span>
      </div>

      {/* My Profile */}
      <div className="room-list__profile">
        <PixelAvatar spriteKey="me" size={5} glow />
        <div className="profile-info">
          <div className="profile-name">{USERS.me.name}</div>
          <div className="profile-level">
            <span className="level-bar-wrap">
              <span className="level-bar-fill" style={{ width: '12%' }} />
            </span>
            LV.{USERS.me.level}
          </div>
        </div>
      </div>

      {/* Rooms */}
      <div className="room-list__section-title">[ CHANNELS ]</div>
      <ul className="room-list__rooms">
        {rooms.map(room => {
          const lastMsg = room.messages[room.messages.length - 1];
          const lastUser = lastMsg ? USERS[lastMsg.userId] : null;
          const isSelected = room.id === selectedId;
          const isHovered = room.id === hovered;

          return (
            <li
              key={room.id}
              className={`room-item ${isSelected ? 'room-item--active' : ''} ${isHovered ? 'room-item--hovered' : ''}`}
              onClick={() => onSelect(room.id)}
              onMouseEnter={() => setHovered(room.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ '--room-color': room.color }}
            >
              <div className="room-item__icon">{room.icon}</div>
              <div className="room-item__body">
                <div className="room-item__top">
                  <span className="room-item__name">#{room.name}</span>
                  {lastMsg && (
                    <span className="room-item__time">{formatTime(lastMsg.ts)}</span>
                  )}
                </div>
                <div className="room-item__preview">
                  {lastUser && (
                    <span className="preview-user">{lastUser.name}: </span>
                  )}
                  {lastMsg?.text.slice(0, 20)}{lastMsg?.text.length > 20 ? '...' : ''}
                </div>
              </div>
              {room.unread > 0 && (
                <span className="room-item__badge">{room.unread > 9 ? '9+' : room.unread}</span>
              )}
            </li>
          );
        })}
      </ul>

      {/* Members Panel */}
      <div className="room-list__section-title">[ MEMBERS ]</div>
      <div className="room-list__members">
        {Object.values(USERS).filter(u => u.id !== 'me').map(user => (
          <div key={user.id} className="member-item">
            <div className="member-avatar-wrap">
              <PixelAvatar spriteKey={user.sprite} size={3} />
              <span className={`member-status member-status--${user.status}`} />
            </div>
            <span className="member-name">{user.name}</span>
            <span className="member-level">Lv{user.level}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
