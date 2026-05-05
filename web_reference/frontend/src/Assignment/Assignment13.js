import React, { useState } from 'react';

const Assignment13 = () => {
  const [requests, setRequests] = useState([]);
  const [responses, setResponses] = useState([]);
  const [requestData, setRequestData] = useState({
    method: 'GET',
    url: '/api/users',
    headers: '{"Content-Type": "application/json"}',
    body: '',
    params: '',
    query: ''
  });

  // Simulate Express request object
  const createRequest = (data) => ({
    method: data.method,
    url: data.url,
    headers: JSON.parse(data.headers || '{}'),
    body: data.body ? JSON.parse(data.body) : {},
    params: data.params ? JSON.parse(data.params) : {},
    query: data.query ? JSON.parse(data.query) : {},
    ip: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    timestamp: new Date().toISOString()
  });

  // Simulate Express response methods
  const createResponse = () => ({
    statusCode: 200,
    headers: {},
    body: null,
    
    status: function(code) {
      this.statusCode = code;
      return this;
    },
    
    json: function(data) {
      this.headers['Content-Type'] = 'application/json';
      this.body = JSON.stringify(data, null, 2);
      return this;
    },
    
    send: function(data) {
      this.body = typeof data === 'string' ? data : JSON.stringify(data);
      return this;
    },
    
    setHeader: function(name, value) {
      this.headers[name] = value;
      return this;
    },
    
    cookie: function(name, value, options = {}) {
      this.headers['Set-Cookie'] = `${name}=${value}; ${Object.entries(options).map(([k,v]) => `${k}=${v}`).join('; ')}`;
      return this;
    },
    
    redirect: function(url) {
      this.statusCode = 302;
      this.headers['Location'] = url;
      this.body = `Redirecting to ${url}`;
      return this;
    }
  });

  // Route handlers
  const routeHandlers = {
    'GET /api/users': (req, res) => {
      const users = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
      ];
      return res.status(200).json({ users, total: users.length });
    },
    
    'POST /api/users': (req, res) => {
      const newUser = { id: Date.now(), ...req.body, created: new Date().toISOString() };
      return res.status(201).json({ message: 'User created', user: newUser });
    },
    
    'GET /api/users/:id': (req, res) => {
      const userId = req.params.id;
      const user = { id: userId, name: 'John Doe', email: 'john@example.com' };
      return res.status(200).json(user);
    },
    
    'PUT /api/users/:id': (req, res) => {
      const userId = req.params.id;
      const updatedUser = { id: userId, ...req.body, updated: new Date().toISOString() };
      return res.status(200).json({ message: 'User updated', user: updatedUser });
    },
    
    'DELETE /api/users/:id': (req, res) => {
      const userId = req.params.id;
      return res.status(200).json({ message: `User ${userId} deleted` });
    },
    
    'GET /api/search': (req, res) => {
      const { q, limit = 10 } = req.query;
      return res.status(200).json({ 
        query: q, 
        results: [`Result 1 for ${q}`, `Result 2 for ${q}`],
        limit: parseInt(limit)
      });
    },
    
    'POST /api/login': (req, res) => {
      const { username, password } = req.body;
      if (username === 'admin' && password === 'password') {
        return res.status(200)
          .cookie('token', 'abc123', { httpOnly: true, maxAge: 3600000 })
          .json({ message: 'Login successful', user: { username } });
      }
      return res.status(401).json({ error: 'Invalid credentials' });
    },
    
    'GET /redirect': (req, res) => {
      return res.redirect('/api/users');
    },
    
    'GET /error': (req, res) => {
      return res.status(500).json({ error: 'Internal server error', timestamp: new Date().toISOString() });
    }
  };

  const processRequest = () => {
    const req = createRequest(requestData);
    const res = createResponse();
    
    // Find matching route
    const routeKey = `${req.method} ${req.url}`;
    const handler = routeHandlers[routeKey] || routeHandlers[`${req.method} ${req.url.split('?')[0]}`];
    
    if (!handler) {
      res.status(404).json({ error: 'Route not found', path: req.url });
    } else {
      try {
        handler(req, res);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    }
    
    const requestLog = {
      id: Date.now(),
      request: req,
      response: {
        statusCode: res.statusCode,
        headers: res.headers,
        body: res.body
      },
      timestamp: new Date().toLocaleTimeString()
    };
    
    setRequests(prev => [requestLog, ...prev.slice(0, 9)]);
    setResponses(prev => [requestLog, ...prev.slice(0, 9)]);
  };

  const presetRequests = [
    { name: 'Get Users', method: 'GET', url: '/api/users', headers: '{}', body: '', params: '{}', query: '{}' },
    { name: 'Create User', method: 'POST', url: '/api/users', headers: '{"Content-Type": "application/json"}', body: '{"name": "Alice", "email": "alice@example.com"}', params: '{}', query: '{}' },
    { name: 'Get User by ID', method: 'GET', url: '/api/users/:id', headers: '{}', body: '', params: '{"id": "123"}', query: '{}' },
    { name: 'Search', method: 'GET', url: '/api/search', headers: '{}', body: '', params: '{}', query: '{"q": "javascript", "limit": "5"}' },
    { name: 'Login', method: 'POST', url: '/api/login', headers: '{"Content-Type": "application/json"}', body: '{"username": "admin", "password": "password"}', params: '{}', query: '{}' },
    { name: 'Redirect', method: 'GET', url: '/redirect', headers: '{}', body: '', params: '{}', query: '{}' },
    { name: 'Error', method: 'GET', url: '/error', headers: '{}', body: '', params: '{}', query: '{}' }
  ];

  const loadPreset = (preset) => {
    setRequestData(preset);
  };

  const getStatusColor = (status) => {
    if (status < 300) return '#28a745';
    if (status < 400) return '#17a2b8';
    if (status < 500) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Assignment 13 - Express Request & Response</h1>
      
      {/* Preset Requests */}
      <div style={{ marginBottom: '20px' }}>
        <h3>Quick Test Requests</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {presetRequests.map((preset, index) => (
            <button
              key={index}
              onClick={() => loadPreset(preset)}
              style={{ padding: '8px 12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Request Builder */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Request Builder</h3>
          
          <div style={{ marginBottom: '10px' }}>
            <label>Method: </label>
            <select 
              value={requestData.method} 
              onChange={(e) => setRequestData({...requestData, method: e.target.value})}
              style={{ padding: '5px', marginLeft: '10px' }}
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>URL: </label>
            <input
              type="text"
              value={requestData.url}
              onChange={(e) => setRequestData({...requestData, url: e.target.value})}
              style={{ width: '200px', padding: '5px', marginLeft: '10px' }}
            />
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>Headers (JSON): </label>
            <textarea
              value={requestData.headers}
              onChange={(e) => setRequestData({...requestData, headers: e.target.value})}
              rows="2"
              style={{ width: '100%', padding: '5px' }}
            />
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>Body (JSON): </label>
            <textarea
              value={requestData.body}
              onChange={(e) => setRequestData({...requestData, body: e.target.value})}
              rows="3"
              style={{ width: '100%', padding: '5px' }}
            />
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>Params (JSON): </label>
            <input
              type="text"
              value={requestData.params}
              onChange={(e) => setRequestData({...requestData, params: e.target.value})}
              style={{ width: '100%', padding: '5px' }}
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label>Query (JSON): </label>
            <input
              type="text"
              value={requestData.query}
              onChange={(e) => setRequestData({...requestData, query: e.target.value})}
              style={{ width: '100%', padding: '5px' }}
            />
          </div>
          
          <button 
            onClick={processRequest}
            style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
          >
            Send Request
          </button>
        </div>

        {/* Available Routes */}
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Available Routes</h3>
          <div style={{ fontSize: '14px' }}>
            {Object.keys(routeHandlers).map((route, index) => (
              <div key={index} style={{ 
                padding: '8px', 
                marginBottom: '5px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '4px',
                fontFamily: 'monospace'
              }}>
                <span style={{ 
                  backgroundColor: route.startsWith('GET') ? '#28a745' : 
                                 route.startsWith('POST') ? '#007bff' : 
                                 route.startsWith('PUT') ? '#ffc107' : '#dc3545',
                  color: 'white',
                  padding: '2px 6px',
                  borderRadius: '3px',
                  fontSize: '11px',
                  marginRight: '10px'
                }}>
                  {route.split(' ')[0]}
                </span>
                {route.split(' ')[1]}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Request/Response Log */}
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <h3>Request/Response Log</h3>
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          {requests.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>No requests yet. Send a request above.</p>
          ) : (
            requests.map(log => (
              <div key={log.id} style={{ 
                marginBottom: '20px', 
                padding: '15px', 
                border: '1px solid #eee', 
                borderRadius: '8px',
                backgroundColor: '#f8f9fa'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <strong>{log.request.method} {log.request.url}</strong>
                  <span style={{ 
                    color: getStatusColor(log.response.statusCode),
                    fontWeight: 'bold'
                  }}>
                    {log.response.statusCode}
                  </span>
                </div>
                
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
                  {log.timestamp} • IP: {log.request.ip}
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div>
                    <strong>Request:</strong>
                    <pre style={{ 
                      backgroundColor: 'white', 
                      padding: '10px', 
                      borderRadius: '4px', 
                      fontSize: '11px',
                      overflow: 'auto',
                      margin: '5px 0'
                    }}>
                      {JSON.stringify({
                        headers: log.request.headers,
                        body: log.request.body,
                        params: log.request.params,
                        query: log.request.query
                      }, null, 2)}
                    </pre>
                  </div>
                  
                  <div>
                    <strong>Response:</strong>
                    <pre style={{ 
                      backgroundColor: 'white', 
                      padding: '10px', 
                      borderRadius: '4px', 
                      fontSize: '11px',
                      overflow: 'auto',
                      margin: '5px 0'
                    }}>
                      Headers: {JSON.stringify(log.response.headers, null, 2)}
                      
                      Body: {log.response.body}
                    </pre>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Assignment13;