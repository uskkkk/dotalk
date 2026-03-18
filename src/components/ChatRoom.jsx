import { useState, useRef, useEffect, useMemo } from 'react';
import MessageBubble from './MessageBubble';
import SceneView from './SceneView';
import { USERS } from '../data/chatData';

const BOT_REPLIES = [
  '진짜요?? ㄷㄷ', 'ㅋㅋㅋㅋ 맞아', '오 나도 그럼', '개쩐다 👍',
  '아 진짜? 몰랐음', '저도요!!', 'ㄹㅇ 공감', 'ㅠㅠ 힘내봐',
  '갓벽해', '대박 ㄷ', '인정인정', '오늘도 화이팅!!',
  '헐 나도!!', 'ㅋㅋ 뭔소리야', '그거 나도 겪었는데', '맞맞맞',
];

export default function ChatRoom({ room, onSendMessage, showScene, onToggleScene }) {
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(null);
  const [newIds, setNewIds] = useState(new Set());
  const [freshMsgIds, setFreshMsgIds] = useState(new Set());

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const prevLenRef = useRef(room.messages.length);

  // Latest message per user (for scene speech bubbles)
  const latestPerUser = useMemo(() => {
    const map = {};
    room.messages.forEach(msg => { map[msg.userId] = msg; });
    return map;
  }, [room.messages]);

  // Track fresh (new) messages for animated bubbles
  useEffect(() => {
    if (room.messages.length <= prevLenRef.current) return;
    const newMsg = room.messages[room.messages.length - 1];
    prevLenRef.current = room.messages.length;

    setFreshMsgIds(prev => new Set(prev).add(newMsg.id));
    const t = setTimeout(() => {
      setFreshMsgIds(prev => { const s = new Set(prev); s.delete(newMsg.id); return s; });
    }, 4500);
    return () => clearTimeout(t);
  }, [room.messages.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [room.messages.length]);

  useEffect(() => {
    inputRef.current?.focus();
    prevLenRef.current = room.messages.length;
    setFreshMsgIds(new Set());
  }, [room.id]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;

    const newMsg = { id: Date.now(), userId: 'me', text, ts: new Date().toISOString() };
    onSendMessage(room.id, newMsg);
    setNewIds(prev => new Set(prev).add(newMsg.id));
    setInput('');

    const replyUserId = room.members.filter(m => m !== 'me')[
      Math.floor(Math.random() * (room.members.length - 1))
    ];
    const replyUser = USERS[replyUserId];
    if (replyUser) {
      setTyping(replyUser.name);
      const delay = 900 + Math.random() * 1200;
      setTimeout(() => {
        setTyping(null);
        const reply = {
          id: Date.now() + 1,
          userId: replyUserId,
          text: BOT_REPLIES[Math.floor(Math.random() * BOT_REPLIES.length)],
          ts: new Date().toISOString(),
        };
        onSendMessage(room.id, reply);
        setNewIds(prev => new Set(prev).add(reply.id));
      }, delay);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      sendMessage();
    }
  };

  const onlineMembers = room.members.filter(id => USERS[id]?.status === 'online');

  return (
    <div className="chatroom" style={{ '--room-color': room.color }}>
      <div className="scanline-overlay" />

      {/* ── Header ── */}
      <div className="chatroom__header">
        <div className="chatroom__header-left">
          <span className="chatroom__icon">{room.icon}</span>
          <div>
            <div className="chatroom__name">#{room.name}</div>
            <div className="chatroom__desc">{room.desc}</div>
          </div>
        </div>
        <div className="chatroom__header-right">
          <div className="chatroom__online-avatars">
            {onlineMembers.slice(0, 4).map(uid => (
              <div key={uid} className="online-avatar-chip">
                <span className="online-dot" />{USERS[uid]?.name}
              </div>
            ))}
            {onlineMembers.length > 4 && (
              <div className="online-avatar-chip">+{onlineMembers.length - 4}</div>
            )}
          </div>
          <div className="chatroom__member-count">■ {room.members.length}명</div>
        </div>
      </div>

      {/* ── Pixel Scene ── */}
      {showScene && (
        <SceneView
          room={room}
          latestPerUser={latestPerUser}
          freshMsgIds={freshMsgIds}
        />
      )}

      {/* ── Scene / Chat toggle bar ── */}
      <div className="scene-toggle-bar">
        <button
          className="scene-toggle-btn"
          onClick={onToggleScene}
        >
          {showScene ? '▲ 픽셀씬 닫기' : '▼ 픽셀씬 열기'}
        </button>
        <div className="scene-toggle-bar__divider" />
        <span className="scene-toggle-bar__label">
          {showScene ? 'SCENE MODE' : 'CHAT MODE'}
        </span>
      </div>

      {/* ── Chat messages ── */}
      <div className="chatroom__messages">
        <div className="room-entry-banner">
          <span className="room-banner-line" />
          <span className="room-banner-text">{room.icon} {room.name} 채널 입장</span>
          <span className="room-banner-line" />
        </div>

        {room.messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} isNew={newIds.has(msg.id)} />
        ))}

        {typing && (
          <div className="typing-indicator">
            <span className="typing-name">{typing}</span>
            <span className="typing-dots"><span>·</span><span>·</span><span>·</span></span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* ── Input ── */}
      <div className="chatroom__input-area">
        <div className="input-prefix">{'>'}</div>
        <input
          ref={inputRef}
          className="chatroom__input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`#${room.name} 에 메시지 보내기...`}
          maxLength={200}
        />
        <button
          className={`chatroom__send-btn ${input.trim() ? 'active' : ''}`}
          onClick={sendMessage}
        >
          SEND
        </button>
      </div>
    </div>
  );
}
