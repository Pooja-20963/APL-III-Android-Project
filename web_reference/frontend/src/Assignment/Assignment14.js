import React, { useState } from 'react';

const Assignment14 = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 }
  ]);
  const [requests, setRequests] = useState([]);
  const [getParams, setGetParams] = useState({ id: '', search: '' });
  const [postData, setPostData] = useState({ name: '', email: '', age: '' });

  const addLog = (method, url, data, response) => {
    const log = {
      id: Date.now(),
      method,
      url,
      data,
      response,
      timestamp: new Date().toLocaleTimeString()
    };
    setRequests(prev => [log, ...prev.slice(0, 9)]);
  };

  // GET Routes
  const handleGetAllUsers = () => {
    const response = { status: 200, data: users };
    addLog('GET', '/api/users', null, response);
  };

  const handleGetUserById = () => {
    if (!getParams.id) {
      const response = { status: 400, error: 'ID parameter required' };
      addLog('GET', `/api/users/${getParams.id}`, null, response);
      return;
    }
    
    const user = users.find(u => u.id === parseInt(getParams.id));
    const response = user 
      ? { status: 200, data: user }
      : { status: 404, error: 'User not found' };
    
    addLog('GET', `/api/users/${getParams.id}`, null, response);
  };

  const handleSearchUsers = () => {
    if (!getParams.search) {
      const response = { status: 400, error: 'Search query required' };
      addLog('GET', `/api/users/search?q=${getParams.search}`, null, response);
      return;
    }
    
    const filteredUsers = users.filter(user => 
      user.name.toLowerCase().includes(getParams.search.toLowerCase()) ||
      user.email.toLowerCase().includes(getParams.search.toLowerCase())
    );
    
    const response = { status: 200, data: filteredUsers, count: filteredUsers.length };
    addLog('GET', `/api/users/search?q=${getParams.search}`, null, response);
  };

  // POST Routes
  const handleCreateUser = () => {
    if (!postData.name || !postData.email) {
      const response = { status: 400, error: 'Name and email are required' };
      addLog('POST', '/api/users', postData, response);
      return;
    }

    const newUser = {
      id: Math.max(...users.map(u => u.id)) + 1,
      name: postData.name,
      email: postData.email,
      age: parseInt(postData.age) || 0
    };

    setUsers(prev => [...prev, newUser]);
    const response = { status: 201, data: newUser, message: 'User created successfully' };
    addLog('POST', '/api/users', postData, response);
    
    // Clear form
    setPostData({ name: '', email: '', age: '' });
  };

  const handleLogin = () => {
    const { email, password } = postData;
    
    if (!email || !password) {
      const response = { status: 400, error: 'Email and password required' };
      addLog('POST', '/api/login', { email, password: '***' }, response);
      return;
    }

    const user = users.find(u => u.email === email);
    if (user && password === 'password123') {
      const response = { 
        status: 200, 
        data: { token: 'jwt-token-123', user: { id: user.id, name: user.name, email: user.email } },
        message: 'Login successful'
      };
      addLog('POST', '/api/login', { email, password: '***' }, response);
    } else {
      const response = { status: 401, error: 'Invalid credentials' };
      addLog('POST', '/api/login', { email, password: '***' }, response);
    }
  };

  const handleUpdateUser = () => {
    if (!getParams.id || !postData.name) {
      const response = { status: 400, error: 'ID and name are required' };
      addLog('POST', `/api/users/${getParams.id}/update`, postData, response);
      return;
    }

    const userIndex = users.findIndex(u => u.id === parseInt(getParams.id));
    if (userIndex === -1) {
      const response = { status: 404, error: 'User not found' };
      addLog('POST', `/api/users/${getParams.id}/update`, postData, response);
      return;
    }

    const updatedUser = {
      ...users[userIndex],
      name: postData.name,
      email: postData.email || users[userIndex].email,
      age: parseInt(postData.age) || users[userIndex].age
    };

    const newUsers = [...users];
    newUsers[userIndex] = updatedUser;
    setUsers(newUsers);

    const response = { status: 200, data: updatedUser, message: 'User updated successfully' };
    addLog('POST', `/api/users/${getParams.id}/update`, postData, response);
  };

  const getStatusColor = (status) => {
    if (status < 300) return '#28a745';
    if (status < 400) return '#17a2b8';
    if (status < 500) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Assignment 14 - Express GET & POST</h1>
      
      {/* Current Users */}
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>Current Users ({users.length})</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '10px' }}>
          {users.map(user => (
            <div key={user.id} style={{ padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
              <strong>{user.name}</strong><br />
              <small>{user.email} • Age: {user.age}</small>
            </div>
          ))}
        </div>
      </div>

      {/* GET Requests */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div style={{ padding: '20px', border: '1px solid #28a745', borderRadius: '8px' }}>
          <h3 style={{ color: '#28a745' }}>GET Requests</h3>
          
          <div style={{ marginBottom: '15px' }}>
            <button 
              onClick={handleGetAllUsers}
              style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%', marginBottom: '10px' }}
            >
              GET /api/users (Get All Users)
            </button>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              placeholder="User ID"
              value={getParams.id}
              onChange={(e) => setGetParams({...getParams, id: e.target.value})}
              style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <button 
              onClick={handleGetUserById}
              style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
            >
              GET /api/users/:id (Get User by ID)
            </button>
          </div>

          <div>
            <input
              type="text"
              placeholder="Search query"
              value={getParams.search}
              onChange={(e) => setGetParams({...getParams, search: e.target.value})}
              style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <button 
              onClick={handleSearchUsers}
              style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
            >
              GET /api/users/search (Search Users)
            </button>
          </div>
        </div>

        {/* POST Requests */}
        <div style={{ padding: '20px', border: '1px solid #007bff', borderRadius: '8px' }}>
          <h3 style={{ color: '#007bff' }}>POST Requests</h3>
          
          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              placeholder="Name"
              value={postData.name}
              onChange={(e) => setPostData({...postData, name: e.target.value})}
              style={{ width: '100%', padding: '8px', marginBottom: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <input
              type="email"
              placeholder="Email"
              value={postData.email}
              onChange={(e) => setPostData({...postData, email: e.target.value})}
              style={{ width: '100%', padding: '8px', marginBottom: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <input
              type="number"
              placeholder="Age"
              value={postData.age}
              onChange={(e) => setPostData({...postData, age: e.target.value})}
              style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <button 
              onClick={handleCreateUser}
              style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
            >
              POST /api/users (Create User)
            </button>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <input
              type="password"
              placeholder="Password (use: password123)"
              value={postData.password}
              onChange={(e) => setPostData({...postData, password: e.target.value})}
              style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <button 
              onClick={handleLogin}
              style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
            >
              POST /api/login (Login)
            </button>
          </div>

          <div>
            <button 
              onClick={handleUpdateUser}
              style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
            >
              POST /api/users/:id/update (Update User)
            </button>
            <small style={{ color: '#666' }}>Uses ID from GET section and form data above</small>
          </div>
        </div>
      </div>

      {/* Request Log */}
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <h3>Request/Response Log</h3>
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          {requests.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>No requests yet. Try the GET and POST buttons above.</p>
          ) : (
            requests.map(req => (
              <div key={req.id} style={{ 
                marginBottom: '15px', 
                padding: '15px', 
                border: '1px solid #eee', 
                borderRadius: '8px',
                backgroundColor: '#f8f9fa'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <div>
                    <span style={{ 
                      backgroundColor: req.method === 'GET' ? '#28a745' : '#007bff',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '3px',
                      fontSize: '12px',
                      marginRight: '10px'
                    }}>
                      {req.method}
                    </span>
                    <strong>{req.url}</strong>
                  </div>
                  <span style={{ 
                    color: getStatusColor(req.response.status),
                    fontWeight: 'bold'
                  }}>
                    {req.response.status}
                  </span>
                </div>
                
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
                  {req.timestamp}
                </div>
                
                {req.data && (
                  <div style={{ marginBottom: '10px' }}>
                    <strong>Request Data:</strong>
                    <pre style={{ 
                      backgroundColor: 'white', 
                      padding: '8px', 
                      borderRadius: '4px', 
                      fontSize: '11px',
                      margin: '5px 0'
                    }}>
                      {JSON.stringify(req.data, null, 2)}
                    </pre>
                  </div>
                )}
                
                <div>
                  <strong>Response:</strong>
                  <pre style={{ 
                    backgroundColor: 'white', 
                    padding: '8px', 
                    borderRadius: '4px', 
                    fontSize: '11px',
                    margin: '5px 0'
                  }}>
                    {JSON.stringify(req.response, null, 2)}
                  </pre>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Assignment14;