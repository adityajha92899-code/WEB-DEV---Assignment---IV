const appEvents = require('../events/appEvents');

const setupChatSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('joinRoom', ({ room = 'general', username }) => {
      const displayName = username || socket.id;
      socket.join(room);
      socket.data.username = displayName;
      socket.data.room = room;

      console.log(`${socket.id} joined room ${room}`);

      socket.to(room).emit('systemMessage', {
        room,
        message: `${displayName} joined room ${room}`,
        timestamp: new Date().toISOString(),
      });
    });

    socket.on('sendMessage', ({ room = 'general', username, message }) => {
      if (!message || !message.trim()) return;

      const sender = username || socket.data.username || socket.id;
      const targetRoom = room || socket.data.room || 'general';

      console.log(`[${targetRoom}] ${sender}: ${message}`);

      appEvents.emit('chat:message', {
        room: targetRoom,
        username: sender,
        message,
      });

      io.to(targetRoom).emit('chatMessage', {
        room: targetRoom,
        username: sender,
        message,
        timestamp: new Date().toISOString(),
      });
    });

    socket.on('disconnect', () => {
      const room = socket.data.room;
      const username = socket.data.username || socket.id;
      console.log(`User disconnected: ${socket.id}`);

      if (room) {
        socket.to(room).emit('systemMessage', {
          room,
          message: `${username} left room ${room}`,
          timestamp: new Date().toISOString(),
        });
      }
    });
  });
};

module.exports = setupChatSocket;
