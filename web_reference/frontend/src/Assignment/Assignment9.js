import React, { useState } from 'react';

const Assignment9 = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Simulate async file operation with callback
  const readFile = (filename, callback) => {
    setTimeout(() => {
      if (filename === 'error.txt') {
        callback(new Error('File not found'), null);
      } else {
        callback(null, `Content of ${filename}: Lorem ipsum dolor sit amet.`);
      }
    }, 1000);
  };

  // Simulate database operation with callback
  const fetchUser = (userId, callback) => {
    setTimeout(() => {
      if (userId === '404') {
        callback(new Error('User not found'), null);
      } else {
        callback(null, { id: userId, name: `User ${userId}`, email: `user${userId}@example.com` });
      }
    }, 800);
  };

  // Simulate API call with callback
  const apiCall = (endpoint, callback) => {
    setTimeout(() => {
      if (endpoint === '/error') {
        callback(new Error('API Error: 500 Internal Server Error'), null);
      } else {
        callback(null, { status: 'success', data: `Data from ${endpoint}` });
      }
    }, 1200);
  };

  const addResult = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setResults(prev => [...prev, { message, type, timestamp, id: Date.now() }]);
  };

  // Basic callback example
  const handleBasicCallback = () => {
    setLoading(true);
    addResult('Starting file read operation...', 'info');
    
    readFile('sample.txt', (error, data) => {
      setLoading(false);
      if (error) {
        addResult(`Error: ${error.message}`, 'error');
      } else {
        addResult(`Success: ${data}`, 'success');
      }
    });
  };

  // Error handling callback
  const handleErrorCallback = () => {
    setLoading(true);
    addResult('Attempting to read non-existent file...', 'info');
    
    readFile('error.txt', (error, data) => {
      setLoading(false);
      if (error) {
        addResult(`Caught Error: ${error.message}`, 'error');
      } else {
        addResult(`Success: ${data}`, 'success');
      }
    });
  };

  // Nested callbacks (callback hell)
  const handleNestedCallbacks = () => {
    setLoading(true);
    addResult('Starting nested callback operations...', 'info');
    
    fetchUser('123', (error1, user) => {
      if (error1) {
        setLoading(false);
        addResult(`User fetch error: ${error1.message}`, 'error');
        return;
      }
      
      addResult(`User fetched: ${user.name}`, 'success');
      
      readFile('profile.txt', (error2, profile) => {
        if (error2) {
          setLoading(false);
          addResult(`Profile read error: ${error2.message}`, 'error');
          return;
        }
        
        addResult(`Profile loaded: ${profile}`, 'success');
        
        apiCall('/user/settings', (error3, settings) => {
          setLoading(false);
          if (error3) {
            addResult(`Settings API error: ${error3.message}`, 'error');
          } else {
            addResult(`Settings loaded: ${settings.data}`, 'success');
            addResult('All nested operations completed!', 'info');
          }
        });
      });
    });
  };

  // Multiple parallel callbacks
  const handleParallelCallbacks = () => {
    setLoading(true);
    addResult('Starting parallel callback operations...', 'info');
    
    let completed = 0;
    const total = 3;
    
    const checkComplete = () => {
      completed++;
      if (completed === total) {
        setLoading(false);
        addResult('All parallel operations completed!', 'info');
      }
    };
    
    fetchUser('456', (error, user) => {
      if (error) {
        addResult(`Parallel User Error: ${error.message}`, 'error');
      } else {
        addResult(`Parallel User: ${user.name}`, 'success');
      }
      checkComplete();
    });
    
    readFile('data.txt', (error, data) => {
      if (error) {
        addResult(`Parallel File Error: ${error.message}`, 'error');
      } else {
        addResult(`Parallel File: ${data}`, 'success');
      }
      checkComplete();
    });
    
    apiCall('/status', (error, response) => {
      if (error) {
        addResult(`Parallel API Error: ${error.message}`, 'error');
      } else {
        addResult(`Parallel API: ${response.data}`, 'success');
      }
      checkComplete();
    });
  };

  const clearResults = () => {
    setResults([]);
  };

  const getResultColor = (type) => {
    switch(type) {
      case 'success': return '#28a745';
      case 'error': return '#dc3545';
      case 'info': return '#007bff';
      default: return '#6c757d';
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Assignment 9 - Node.js Callbacks</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginBottom: '20px' }}>
        <button 
          onClick={handleBasicCallback}
          disabled={loading}
          style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          Basic Callback
        </button>
        
        <button 
          onClick={handleErrorCallback}
          disabled={loading}
          style={{ padding: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          Error Callback
        </button>
        
        <button 
          onClick={handleNestedCallbacks}
          disabled={loading}
          style={{ padding: '10px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          Nested Callbacks
        </button>
        
        <button 
          onClick={handleParallelCallbacks}
          disabled={loading}
          style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          Parallel Callbacks
        </button>
        
        <button 
          onClick={clearResults}
          style={{ padding: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Clear Results
        </button>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <div style={{ display: 'inline-block', width: '20px', height: '20px', border: '3px solid #f3f3f3', borderTop: '3px solid #007bff', borderRadius: '50%', animation: 'spin 1s linear infinite' }}>
          </div>
          <p>Processing callbacks...</p>
        </div>
      )}

      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <h3>Callback Results</h3>
        <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px', maxHeight: '400px', overflowY: 'auto' }}>
          {results.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>No results yet. Click buttons above to test callbacks.</p>
          ) : (
            results.map(result => (
              <div key={result.id} style={{ 
                marginBottom: '8px', 
                padding: '8px', 
                backgroundColor: 'white', 
                borderLeft: `4px solid ${getResultColor(result.type)}`,
                borderRadius: '4px',
                fontSize: '14px'
              }}>
                <span style={{ color: '#666', fontSize: '12px' }}>[{result.timestamp}]</span>
                <span style={{ color: getResultColor(result.type), fontWeight: 'bold', marginLeft: '8px' }}>
                  {result.type.toUpperCase()}:
                </span>
                <span style={{ marginLeft: '8px' }}>{result.message}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Assignment9;