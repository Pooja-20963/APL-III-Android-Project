import React, { useState, useEffect } from 'react';

const Assignment12 = () => {
  const [requests, setRequests] = useState([]);
  const [responses, setResponses] = useState([]);
  const [serverStatus, setServerStatus] = useState('stopped');
  const [port, setPort] = useState(3000);
  const [requestUrl, setRequestUrl] = useState('/api/users');
  const [requestMethod, setRequestMethod] = useState('GET');
  const [requestBody, setRequestBody] = useState('');
  const [routes, setRoutes] = useState([
    { path: '/api/users', method: 'GET', handler: 'getUsersHandler' },
    { path: '/api/users', method: 'POST', handler: 'createUserHandler' },
    { path: '/api/health', method: 'GET', handler: 'healthCheckHandler' },
    { path: '/api/data', method: 'GET', handler: 'getDataHandler' }
  ]);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    const log = { message, type, timestamp, id: Date.now() };
    setRequests(prev => [log, ...prev.slice(0, 19)]);
  };

  // Simulate server handlers
  const handlers = {
    getUsersHandler: (req) => ({
      status: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
      ])
    }),
    
    createUserHandler: (req) => {
      try {
        const userData = JSON.parse(req.body || '{}');
        return {
          status: 201,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: Date.now(), ...userData, created: true })
        };
      } catch (error) {
        return {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ error: 'Invalid JSON' })
        };
      }
    },
    
    healthCheckHandler: (req) => ({
      status: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'OK', uptime: Date.now(), server: 'Node.js' })
    }),
    
    getDataHandler: (req) => ({
      status: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: 'Sample data', timestamp: new Date().toISOString() })
    })
  };

  // Simulate HTTP request processing
  const processRequest = (url, method, body = '') => {
    const route = routes.find(r => r.path === url && r.method === method);
    
    if (!route) {
      return {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Route not found' })
      };
    }

    const handler = handlers[route.handler];
    if (!handler) {
      return {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Handler not implemented' })
      };
    }

    return handler({ url, method, body, headers: {} });
  };

  // Start server simulation
  const startServer = () => {
    setServerStatus('running');
    addLog(`Server started on port ${port}`, 'success');
    addLog('Listening for incoming requests...', 'info');
  };

  // Stop server simulation
  const stopServer = () => {
    setServerStatus('stopped');
    addLog('Server stopped', 'warn');
  };

  // Send HTTP request
  const sendRequest = () => {
    if (serverStatus !== 'running') {
      addLog('Error: Server is not running', 'error');
      return;
    }

    const requestId = Date.now();
    addLog(`${requestMethod} ${requestUrl} - Processing...`, 'info');

    // Simulate network delay
    setTimeout(() => {
      const response = processRequest(requestUrl, requestMethod, requestBody);
      
      const responseLog = {
        id: requestId,
        request: { method: requestMethod, url: requestUrl, body: requestBody },
        response: response,
        timestamp: new Date().toLocaleTimeString()
      };
      
      setResponses(prev => [responseLog, ...prev.slice(0, 9)]);
      
      const statusColor = response.status < 300 ? 'success' : response.status < 500 ? 'warn' : 'error';
      addLog(`${requestMethod} ${requestUrl} - ${response.status}`, statusColor);
    }, 500);
  };

  // Add new route
  const addRoute = () => {
    const newRoute = {
      path: '/api/new',
      method: 'GET',
      handler: 'healthCheckHandler'
    };
    setRoutes(prev => [...prev, newRoute]);
    addLog(`Route added: ${newRoute.method} ${newRoute.path}`, 'success');
  };

  const getStatusColor = (status) => {
    if (status < 300) return '#28a745';
    if (status < 500) return '#ffc107';
    return '#dc3545';
  };

  const getLogColor = (type) => {
    switch(type) {
      case 'success': return '#28a745';
      case 'warn': return '#ffc107';
      case 'error': return '#dc3545';
      case 'info': return '#007bff';
      default: return '#6c757d';
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Assignment 12 - Node.js Web Module</h1>
      
      {/* Server Control */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Server Control</h3>
          <div style={{ marginBottom: '15px' }}>
            <label>Port: </label>
            <input
              type="number"
              value={port}
              onChange={(e) => setPort(e.target.value)}
              disabled={serverStatus === 'running'}
              style={{ padding: '5px', marginLeft: '10px', width: '80px' }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <span>Status: </span>
            <span style={{ 
              color: serverStatus === 'running' ? '#28a745' : '#dc3545',
              fontWeight: 'bold',
              textTransform: 'uppercase'
            }}>
              {serverStatus}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={startServer}
              disabled={serverStatus === 'running'}
              style={{ 
                padding: '10px 20px', 
                backgroundColor: serverStatus === 'running' ? '#ccc' : '#28a745', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: serverStatus === 'running' ? 'not-allowed' : 'pointer' 
              }}
            >
              Start Server
            </button>
            <button 
              onClick={stopServer}
              disabled={serverStatus === 'stopped'}
              style={{ 
                padding: '10px 20px', 
                backgroundColor: serverStatus === 'stopped' ? '#ccc' : '#dc3545', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: serverStatus === 'stopped' ? 'not-allowed' : 'pointer' 
              }}
            >
              Stop Server
            </button>
          </div>
        </div>

        {/* Request Builder */}
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>HTTP Request</h3>
          <div style={{ marginBottom: '10px' }}>
            <select 
              value={requestMethod} 
              onChange={(e) => setRequestMethod(e.target.value)}
              style={{ padding: '8px', marginRight: '10px' }}
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
            <input
              type="text"
              value={requestUrl}
              onChange={(e) => setRequestUrl(e.target.value)}
              placeholder="/api/endpoint"
              style={{ padding: '8px', width: '200px' }}
            />
          </div>
          {(requestMethod === 'POST' || requestMethod === 'PUT') && (
            <textarea
              value={requestBody}
              onChange={(e) => setRequestBody(e.target.value)}
              placeholder='{"name": "John", "email": "john@example.com"}'
              rows="3"
              style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          )}
          <button 
            onClick={sendRequest}
            style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
          >
            Send Request
          </button>
        </div>
      </div>

      {/* Routes */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h3>Available Routes</h3>
          <button 
            onClick={addRoute}
            style={{ padding: '8px 16px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Add Route
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '10px' }}>
          {routes.map((route, index) => (
            <div key={index} style={{ 
              padding: '10px', 
              border: '1px solid #eee', 
              borderRadius: '4px', 
              backgroundColor: '#f8f9fa' 
            }}>
              <span style={{ 
                backgroundColor: route.method === 'GET' ? '#28a745' : route.method === 'POST' ? '#007bff' : '#ffc107',
                color: 'white',
                padding: '2px 8px',
                borderRadius: '3px',
                fontSize: '12px',
                marginRight: '10px'
              }}>
                {route.method}
              </span>
              <span>{route.path}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Responses */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
          <h3>Server Logs</h3>
          <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px', maxHeight: '300px', overflowY: 'auto' }}>
            {requests.length === 0 ? (
              <p style={{ color: '#666', fontStyle: 'italic' }}>No server activity yet.</p>
            ) : (
              requests.map(log => (
                <div key={log.id} style={{ 
                  marginBottom: '8px', 
                  padding: '8px', 
                  backgroundColor: 'white', 
                  borderLeft: `4px solid ${getLogColor(log.type)}`,
                  borderRadius: '4px',
                  fontSize: '14px'
                }}>
                  <span style={{ color: '#666', fontSize: '12px' }}>[{log.timestamp}]</span>
                  <span style={{ marginLeft: '8px' }}>{log.message}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
          <h3>HTTP Responses</h3>
          <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px', maxHeight: '300px', overflowY: 'auto' }}>
            {responses.length === 0 ? (
              <p style={{ color: '#666', fontStyle: 'italic' }}>No responses yet. Send a request above.</p>
            ) : (
              responses.map(resp => (
                <div key={resp.id} style={{ 
                  marginBottom: '15px', 
                  padding: '10px', 
                  backgroundColor: 'white', 
                  borderRadius: '4px',
                  fontSize: '14px',
                  border: '1px solid #eee'
                }}>
                  <div style={{ marginBottom: '5px' }}>
                    <strong>{resp.request.method} {resp.request.url}</strong>
                    <span style={{ 
                      float: 'right', 
                      color: getStatusColor(resp.response.status),
                      fontWeight: 'bold'
                    }}>
                      {resp.response.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                    {resp.timestamp}
                  </div>
                  <pre style={{ 
                    backgroundColor: '#f1f1f1', 
                    padding: '8px', 
                    borderRadius: '3px', 
                    fontSize: '12px',
                    margin: 0,
                    overflow: 'auto'
                  }}>
                    {resp.response.body}
                  </pre>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assignment12;