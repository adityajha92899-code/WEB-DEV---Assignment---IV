const EventEmitter = require('events');

class AppEmitter extends EventEmitter {}

const appEvents = new AppEmitter();

appEvents.on('user:registered', ({ id, username, email }) => {
  console.log(`[event] user:registered -> ${username} (${email}) [${id}]`);
});

appEvents.on('user:logged_in', ({ id, username, role }) => {
  console.log(`[event] user:logged_in -> ${username} (role: ${role}) [${id}]`);
});

appEvents.on('note:created', ({ noteId, owner }) => {
  console.log(`[event] note:created -> note ${noteId} by user ${owner}`);
});

appEvents.on('note:updated', ({ noteId, owner }) => {
  console.log(`[event] note:updated -> note ${noteId} by user ${owner}`);
});

appEvents.on('note:deleted', ({ noteId, owner }) => {
  console.log(`[event] note:deleted -> note ${noteId} by user ${owner}`);
});

appEvents.on('chat:message', ({ room, username, message }) => {
  console.log(`[event] chat:message -> [${room}] ${username}: ${message}`);
});

module.exports = appEvents;
