import { useState } from 'react';
import { INITIAL_ROOMS } from './data/chatData';
import MatrixBg from './components/MatrixBg';
import RoomList from './components/RoomList';
import ChatRoom from './components/ChatRoom';
import BottomNav from './components/BottomNav';

export default function App() {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [selectedId, setSelectedId] = useState('sparta');
  const [showScene, setShowScene] = useState(true);

  const selectedRoom = rooms.find(r => r.id === selectedId);

  const handleSelectRoom = (id) => {
    setSelectedId(id);
    setRooms(prev =>
      prev.map(r => r.id === id ? { ...r, unread: 0 } : r)
    );
  };

  const handleSendMessage = (roomId, message) => {
    setRooms(prev =>
      prev.map(r =>
        r.id === roomId
          ? { ...r, messages: [...r.messages, message] }
          : r
      )
    );
  };

  return (
    <div className="app">
      <MatrixBg />
      <div className="app__layout">
        <RoomList
          rooms={rooms}
          selectedId={selectedId}
          onSelect={handleSelectRoom}
        />
        {selectedRoom ? (
          <ChatRoom
            key={selectedRoom.id}
            room={selectedRoom}
            onSendMessage={handleSendMessage}
            showScene={showScene}
            onToggleScene={() => setShowScene(s => !s)}
          />
        ) : (
          <div className="no-room">
            <div className="no-room__text">채널을 선택하세요</div>
          </div>
        )}
      </div>
      <BottomNav
        rooms={rooms}
        selectedId={selectedId}
        onSelect={handleSelectRoom}
      />
    </div>
  );
}
