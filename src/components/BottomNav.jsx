import { useState } from 'react';
import { USERS } from '../data/chatData';

function formatTime(isoString) {
  const d = new Date(isoString);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function BottomNav({ rooms, selectedId, onSelect }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const selectedRoom = rooms.find(r => r.id === selectedId);
  const totalUnread = rooms.reduce((sum, r) => sum + r.unread, 0);

  const handleSelectRoom = (id) => {
    onSelect(id);
    setDrawerOpen(false);
  };

  return (
    <>
      {/* Drawer backdrop */}
      {drawerOpen && (
        <div className="bottom-nav__backdrop" onClick={() => setDrawerOpen(false)} />
      )}

      {/* Slide-up drawer */}
      <div className={`bottom-nav__drawer ${drawerOpen ? 'bottom-nav__drawer--open' : ''}`}>
        <div className="bottom-nav__drawer-header">
          <span className="bottom-nav__drawer-title">[ CHANNELS ]</span>
          <button className="bottom-nav__drawer-close" onClick={() => setDrawerOpen(false)}>✕</button>
        </div>
        <ul className="bottom-nav__drawer-rooms">
          {rooms.map(room => {
            const lastMsg = room.messages[room.messages.length - 1];
            const lastUser = lastMsg ? USERS[lastMsg.userId] : null;
            const isSelected = room.id === selectedId;
            return (
              <li
                key={room.id}
                className={`room-item ${isSelected ? 'room-item--active' : ''}`}
                style={{ '--room-color': room.color }}
                onClick={() => handleSelectRoom(room.id)}
              >
                <div className="room-item__icon">{room.icon}</div>
                <div className="room-item__body">
                  <div className="room-item__top">
                    <span className="room-item__name">#{room.name}</span>
                    {lastMsg && <span className="room-item__time">{formatTime(lastMsg.ts)}</span>}
                  </div>
                  <div className="room-item__preview">
                    {lastUser && <span className="preview-user">{lastUser.name}: </span>}
                    {lastMsg?.text.slice(0, 22)}{lastMsg?.text.length > 22 ? '…' : ''}
                  </div>
                </div>
                {room.unread > 0 && (
                  <span className="room-item__badge">{room.unread > 9 ? '9+' : room.unread}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Fixed bottom bar */}
      <nav className="bottom-nav__bar">
        {/* Current room tab */}
        <div
          className="bottom-nav__tab bottom-nav__tab--active"
          style={{ '--room-color': selectedRoom?.color || 'var(--green)' }}
        >
          <span className="bottom-nav__tab-icon">{selectedRoom?.icon || '💬'}</span>
          <span className="bottom-nav__tab-label">
            {selectedRoom ? selectedRoom.name.slice(0, 5) : '채널'}
          </span>
        </div>

        {/* Divider */}
        <div className="bottom-nav__divider" />

        {/* Channels toggle */}
        <button
          className={`bottom-nav__tab bottom-nav__tab--btn ${drawerOpen ? 'bottom-nav__tab--open' : ''}`}
          onClick={() => setDrawerOpen(o => !o)}
        >
          <span className="bottom-nav__tab-icon">{drawerOpen ? '▼' : '▲'}</span>
          <span className="bottom-nav__tab-label">채널목록</span>
          {totalUnread > 0 && !drawerOpen && (
            <span className="bottom-nav__total-badge">{totalUnread > 99 ? '99+' : totalUnread}</span>
          )}
        </button>
      </nav>
    </>
  );
}
