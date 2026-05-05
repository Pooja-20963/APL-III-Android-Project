import React, { useState, useEffect, useRef } from 'react';

// Simple EventEmitter implementation
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  emit(event, ...args) {
    if (this.events[event]) {
      this.events[event].forEach(listener => listener(...args));
    }
  }

  off(event, listenerToRemove) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter(listener => listener !== listenerToRemove);
    }
  }

  removeAllListeners(event) {
    if (event) {
      delete this.events[event];
    } else {
      this.events = {};
    }
  }
}

const Assignment10 = () => {
  const [logs, setLogs] = useState([]);
  const [userCount, setUserCount] = useState(0);
  const [messageCount, setMessageCount] = useState(0);
  const [customMessage, setCustomMessage] = useState('');
  const emitterRef = useRef(new EventEmitter());

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { message, type, timestamp, id: Date.now() }]);
  };

  useEffect(() => {
    const emitter = emitterRef.current;

    // Event listeners
    const userJoinedHandler = (username) => {
      setUserCount(prev => prev + 1);
      addLog(`User joined: ${username}`, 'success');
    };

    const userLeftHandler = (username) => {
      setUserCount(prev => Math.max(0, prev - 1));
      addLog(`User left: ${username}`, 'warn');
    };

    const messageHandler = (user, message) => {
      setMessageCount(prev => prev + 1);
      addLog(`Message from ${user}: ${message}`, 'info');
    };

    const errorHandler = (error) => {
      addLog(`Error occurred: ${error}`, 'error');
    };

    const systemHandler = (message) => {
      addLog(`System: ${message}`, 'system');
    };

    // Register event listeners
    emitter.on('userJoined', userJoinedHandler);
    emitter.on('userLeft', userLeftHandler);
    emitter.on('message', messageHandler);
    emitter.on('error', errorHandler);
    emitter.on('system', systemHandler);

    // Initial system message
    emitter.emit('system', 'Event system initialized');

    // Cleanup
    return () => {
      emitter.removeAllListeners();
    };
  }, []);

  const simulateUserJoin = () => {
    const users = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve'];
    const randomUser = users[Math.floor(Math.random() * users.length)];
    emitterRef.current.emit('userJoined', randomUser);
  };

  const simulateUserLeave = () => {
    const users = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve'];
    const randomUser = users[Math.floor(Math.random() * users.length)];
    emitterRef.current.emit('userLeft', randomUser);
  };

  const simulateMessage = () => {
    const users = ['Alice', 'Bob', 'Charlie'];
    const messages = ['Hello everyone!', 'How are you?', 'Great weather today!', 'Anyone online?'];
    const randomUser = users[Math.floor(Math.random() * users.length)];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    emitterRef.current.emit('message', randomUser, randomMessage);
  };

  const simulateError = () => {
    const errors = ['Connection timeout', 'Database error', 'Invalid request', 'Server overload'];
    const randomError = errors[Math.floor(Math.random() * errors.length)];
    emitterRef.current.emit('error', randomError);
  };

  const sendCustomMessage = (e) => {
    e.preventDefault();
    if (customMessage.trim()) {
      emitterRef.current.emit('message', 'You', customMessage);
      setCustomMessage('');
    }
  };

  const clearLogs = () => {
    setLogs([]);
    setUserCount(0);
    setMessageCount(0);
    emitterRef.current.emit('system', 'Logs cleared');
  };

  const getLogColor = (type) => {
    switch(type) {
      case 'success': return '#28a745';
      case 'warn': return '#ffc107';
      case 'error': return '#dc3545';
      case 'info': return '#007bff';
      case 'system': return '#6f42c1';
      default: return '#6c757d';
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Assignment 10 - Node.js Events</h1>
      
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '20px' }}>
        <div style={{ padding: '15px', backgroundColor: '#e8f5e8', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 5px 0', color: '#28a745' }}>Users Online</h3>
          <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>{userCount}</p>
        </div>
        <div style={{ padding: '15px', backgroundColor: '#e3f2fd', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 5px 0', color: '#007bff' }}>Messages</h3>
          <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>{messageCount}</p>
        </div>
        <div style={{ padding: '15px', backgroundColor: '#f3e5f5', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 5px 0', color: '#6f42c1' }}>Total Events</h3>
          <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>{logs.length}</p>
        </div>
      </div>

      {/* Event Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', marginBottom: '20px' }}>
        <button 
          onClick={simulateUserJoin}
          style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          User Join
        </button>
        <button 
          onClick={simulateUserLeave}
          style={{ padding: '10px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          User Leave
        </button>
        <button 
          onClick={simulateMessage}
          style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Send Message
        </button>
        <button 
          onClick={simulateError}
          style={{ padding: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Trigger Error
        </button>
        <button 
          onClick={clearLogs}
          style={{ padding: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Clear Logs
        </button>
      </div>

      {/* Custom Message */}
      <form onSubmit={sendCustomMessage} style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder="Type your message..."
            style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <button 
            type="submit"
            style={{ padding: '10px 20px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Send
          </button>
        </div>
      </form>

      {/* Event Log */}
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <h3>Event Log</h3>
        <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px', maxHeight: '400px', overflowY: 'auto' }}>
          {logs.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>No events yet. Trigger some events above.</p>
          ) : (
            logs.map(log => (
              <div key={log.id} style={{ 
                marginBottom: '8px', 
                padding: '8px', 
                backgroundColor: 'white', 
                borderLeft: `4px solid ${getLogColor(log.type)}`,
                borderRadius: '4px',
                fontSize: '14px'
              }}>
                <span style={{ color: '#666', fontSize: '12px' }}>[{log.timestamp}]</span>
                <span style={{ color: getLogColor(log.type), fontWeight: 'bold', marginLeft: '8px' }}>
                  {log.type.toUpperCase()}:
                </span>
                <span style={{ marginLeft: '8px' }}>{log.message}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e9ecef', borderRadius: '8px' }}>
        <h4>Event System Features:</h4>
        <ul>
          <li>Custom EventEmitter implementation</li>
          <li>Event listeners with automatic cleanup</li>
          <li>Multiple event types (userJoined, userLeft, message, error, system)</li>
          <li>Real-time event logging and statistics</li>
          <li>Custom message broadcasting</li>
        </ul>
      </div>
    </div>
  );
};

export default Assignment10;