import React, { useState, useEffect } from 'react';

const Assignment8 = () => {
  const [logs, setLogs] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [counter, setCounter] = useState(0);

  // Console logging examples
  useEffect(() => {
    console.log('Assignment8 component mounted');
    console.info('This is an info message');
    console.warn('This is a warning message');
    console.error('This is an error message');
    
    return () => {
      console.log('Assignment8 component unmounted');
    };
  }, []);

  const addLog = (message, type = 'log') => {
    const timestamp = new Date().toLocaleTimeString();
    const newLog = { message, type, timestamp, id: Date.now() };
    setLogs(prev => [newLog, ...prev.slice(0, 9)]);
    
    // Console logging based on type
    switch(type) {
      case 'info':
        console.info(`[${timestamp}] ${message}`);
        break;
      case 'warn':
        console.warn(`[${timestamp}] ${message}`);
        break;
      case 'error':
        console.error(`[${timestamp}] ${message}`);
        break;
      default:
        console.log(`[${timestamp}] ${message}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userInput.trim()) {
      addLog(`User input: ${userInput}`, 'info');
      setUserInput('');
    }
  };

  const incrementCounter = () => {
    setCounter(prev => {
      const newValue = prev + 1;
      console.log(`Counter incremented to: ${newValue}`);
      addLog(`Counter: ${newValue}`, 'log');
      return newValue;
    });
  };

  const simulateError = () => {
    try {
      throw new Error('Simulated error for testing');
    } catch (error) {
      console.error('Caught error:', error.message);
      addLog(`Error: ${error.message}`, 'error');
    }
  };

  const debugObject = () => {
    const sampleObject = {
      name: 'John Doe',
      age: 30,
      skills: ['React', 'JavaScript', 'CSS'],
      address: { city: 'Mumbai', state: 'Maharashtra' }
    };
    
    console.table(sampleObject);
    console.dir(sampleObject);
    addLog('Object logged to console (check console)', 'info');
  };

  const performanceTest = () => {
    console.time('Performance Test');
    
    // Simulate some work
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i;
    }
    
    console.timeEnd('Performance Test');
    addLog('Performance test completed (check console)', 'info');
  };

  const getLogColor = (type) => {
    switch(type) {
      case 'info': return '#007bff';
      case 'warn': return '#ffc107';
      case 'error': return '#dc3545';
      default: return '#28a745';
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Assignment 8 - Console & Web Application</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        
        {/* Console Actions */}
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Console Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button onClick={incrementCounter} style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
              Increment Counter ({counter})
            </button>
            <button onClick={simulateError} style={{ padding: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>
              Simulate Error
            </button>
            <button onClick={debugObject} style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
              Debug Object
            </button>
            <button onClick={performanceTest} style={{ padding: '10px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px' }}>
              Performance Test
            </button>
          </div>
        </div>

        {/* User Input */}
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>User Input Logger</h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Enter something to log..."
              style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px' }}>
              Log Input
            </button>
          </form>
        </div>
      </div>

      {/* Web Console */}
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <h3>Web Console (Last 10 logs)</h3>
        <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px', maxHeight: '300px', overflowY: 'auto' }}>
          {logs.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>No logs yet. Perform some actions above.</p>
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
        <h4>Instructions:</h4>
        <ul>
          <li>Open browser DevTools (F12) to see console output</li>
          <li>Click buttons to see different types of console logs</li>
          <li>Enter text and submit to log user input</li>
          <li>Web console above shows recent activity</li>
        </ul>
      </div>
    </div>
  );
};

export default Assignment8;