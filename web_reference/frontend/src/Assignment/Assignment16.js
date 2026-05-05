import React, { useState } from 'react';

const Assignment16 = () => {
  const [database, setDatabase] = useState({
    users: [
      { _id: '507f1f77bcf86cd799439011', name: 'John Doe', email: 'john@example.com', age: 30, city: 'New York' },
      { _id: '507f1f77bcf86cd799439012', name: 'Jane Smith', email: 'jane@example.com', age: 25, city: 'Los Angeles' },
      { _id: '507f1f77bcf86cd799439013', name: 'Bob Johnson', email: 'bob@example.com', age: 35, city: 'Chicago' }
    ],
    products: [
      { _id: '507f1f77bcf86cd799439021', name: 'Laptop', price: 999, category: 'Electronics', stock: 50 },
      { _id: '507f1f77bcf86cd799439022', name: 'Phone', price: 599, category: 'Electronics', stock: 100 },
      { _id: '507f1f77bcf86cd799439023', name: 'Book', price: 29, category: 'Education', stock: 200 }
    ]
  });
  
  const [selectedCollection, setSelectedCollection] = useState('users');
  const [query, setQuery] = useState('{}');
  const [queryResult, setQueryResult] = useState([]);
  const [operations, setOperations] = useState([]);
  const [newDocument, setNewDocument] = useState('{"name": "", "email": "", "age": 0}');

  const addOperation = (operation, collection, query, result) => {
    const op = {
      id: Date.now(),
      operation,
      collection,
      query,
      result: Array.isArray(result) ? result.length : result,
      timestamp: new Date().toLocaleTimeString()
    };
    setOperations(prev => [op, ...prev.slice(0, 9)]);
  };

  // MongoDB Operations
  const findDocuments = () => {
    try {
      const queryObj = JSON.parse(query);
      const collection = database[selectedCollection];
      
      let result = collection;
      
      // Simple query matching
      if (Object.keys(queryObj).length > 0) {
        result = collection.filter(doc => {
          return Object.entries(queryObj).every(([key, value]) => {
            if (typeof value === 'object' && value !== null) {
              // Handle operators like $gt, $lt, etc.
              if (value.$gt !== undefined) return doc[key] > value.$gt;
              if (value.$lt !== undefined) return doc[key] < value.$lt;
              if (value.$gte !== undefined) return doc[key] >= value.$gte;
              if (value.$lte !== undefined) return doc[key] <= value.$lte;
              if (value.$ne !== undefined) return doc[key] !== value.$ne;
              if (value.$in !== undefined) return value.$in.includes(doc[key]);
            }
            return doc[key] === value;
          });
        });
      }
      
      setQueryResult(result);
      addOperation('find', selectedCollection, query, result);
    } catch (error) {
      alert('Invalid JSON query');
    }
  };

  const insertDocument = () => {
    try {
      const doc = JSON.parse(newDocument);
      const newId = '507f1f77bcf86cd7994390' + Math.floor(Math.random() * 100);
      const newDoc = { _id: newId, ...doc };
      
      setDatabase(prev => ({
        ...prev,
        [selectedCollection]: [...prev[selectedCollection], newDoc]
      }));
      
      addOperation('insertOne', selectedCollection, newDocument, 1);
      setNewDocument(selectedCollection === 'users' ? '{"name": "", "email": "", "age": 0}' : '{"name": "", "price": 0, "category": "", "stock": 0}');
    } catch (error) {
      alert('Invalid JSON document');
    }
  };

  const updateDocument = () => {
    try {
      const queryObj = JSON.parse(query);
      const updateObj = JSON.parse(newDocument);
      
      setDatabase(prev => ({
        ...prev,
        [selectedCollection]: prev[selectedCollection].map(doc => {
          const matches = Object.entries(queryObj).every(([key, value]) => doc[key] === value);
          return matches ? { ...doc, ...updateObj } : doc;
        })
      }));
      
      addOperation('updateOne', selectedCollection, `Query: ${query}, Update: ${newDocument}`, 1);
    } catch (error) {
      alert('Invalid JSON');
    }
  };

  const deleteDocument = () => {
    try {
      const queryObj = JSON.parse(query);
      
      setDatabase(prev => ({
        ...prev,
        [selectedCollection]: prev[selectedCollection].filter(doc => {
          return !Object.entries(queryObj).every(([key, value]) => doc[key] === value);
        })
      }));
      
      addOperation('deleteOne', selectedCollection, query, 1);
    } catch (error) {
      alert('Invalid JSON query');
    }
  };

  const aggregateDocuments = () => {
    const collection = database[selectedCollection];
    let result = [];
    
    if (selectedCollection === 'users') {
      // Group by city
      const grouped = collection.reduce((acc, user) => {
        acc[user.city] = (acc[user.city] || 0) + 1;
        return acc;
      }, {});
      result = Object.entries(grouped).map(([city, count]) => ({ _id: city, count }));
    } else {
      // Group by category
      const grouped = collection.reduce((acc, product) => {
        acc[product.category] = (acc[product.category] || 0) + 1;
        return acc;
      }, {});
      result = Object.entries(grouped).map(([category, count]) => ({ _id: category, count }));
    }
    
    setQueryResult(result);
    addOperation('aggregate', selectedCollection, 'Group by ' + (selectedCollection === 'users' ? 'city' : 'category'), result);
  };

  const presetQueries = {
    users: [
      { name: 'Find All', query: '{}' },
      { name: 'Age > 25', query: '{"age": {"$gt": 25}}' },
      { name: 'City: New York', query: '{"city": "New York"}' },
      { name: 'Name: John', query: '{"name": "John Doe"}' }
    ],
    products: [
      { name: 'Find All', query: '{}' },
      { name: 'Price < 500', query: '{"price": {"$lt": 500}}' },
      { name: 'Electronics', query: '{"category": "Electronics"}' },
      { name: 'Stock > 50', query: '{"stock": {"$gt": 50}}' }
    ]
  };

  const loadPresetQuery = (presetQuery) => {
    setQuery(presetQuery);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Assignment 16 - MongoDB Demonstration</h1>
      
      {/* Database Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '20px' }}>
        <div style={{ padding: '15px', backgroundColor: '#e8f5e8', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 5px 0', color: '#28a745' }}>Users</h3>
          <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>{database.users.length}</p>
        </div>
        <div style={{ padding: '15px', backgroundColor: '#e3f2fd', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 5px 0', color: '#007bff' }}>Products</h3>
          <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>{database.products.length}</p>
        </div>
        <div style={{ padding: '15px', backgroundColor: '#f3e5f5', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 5px 0', color: '#6f42c1' }}>Operations</h3>
          <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>{operations.length}</p>
        </div>
      </div>

      {/* Collection Selector */}
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>Collection</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <button
            onClick={() => setSelectedCollection('users')}
            style={{
              padding: '10px 20px',
              backgroundColor: selectedCollection === 'users' ? '#007bff' : '#f8f9fa',
              color: selectedCollection === 'users' ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Users Collection
          </button>
          <button
            onClick={() => setSelectedCollection('products')}
            style={{
              padding: '10px 20px',
              backgroundColor: selectedCollection === 'products' ? '#007bff' : '#f8f9fa',
              color: selectedCollection === 'products' ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Products Collection
          </button>
        </div>
        
        {/* Preset Queries */}
        <div style={{ marginBottom: '15px' }}>
          <h4>Preset Queries:</h4>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {presetQueries[selectedCollection].map((preset, index) => (
              <button
                key={index}
                onClick={() => loadPresetQuery(preset.query)}
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#17a2b8',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MongoDB Operations */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        
        {/* Query Operations */}
        <div style={{ padding: '20px', border: '1px solid #28a745', borderRadius: '8px' }}>
          <h3 style={{ color: '#28a745' }}>Query Operations</h3>
          
          <div style={{ marginBottom: '15px' }}>
            <label>MongoDB Query (JSON):</label>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows="3"
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'monospace' }}
              placeholder='{"name": "John Doe"}'
            />
          </div>
          
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <button 
              onClick={findDocuments}
              style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Find
            </button>
            <button 
              onClick={aggregateDocuments}
              style={{ padding: '10px 15px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Aggregate
            </button>
          </div>
        </div>

        {/* CRUD Operations */}
        <div style={{ padding: '20px', border: '1px solid #007bff', borderRadius: '8px' }}>
          <h3 style={{ color: '#007bff' }}>CRUD Operations</h3>
          
          <div style={{ marginBottom: '15px' }}>
            <label>Document (JSON):</label>
            <textarea
              value={newDocument}
              onChange={(e) => setNewDocument(e.target.value)}
              rows="3"
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'monospace' }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button 
              onClick={insertDocument}
              style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Insert
            </button>
            <button 
              onClick={updateDocument}
              style={{ padding: '10px 15px', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Update
            </button>
            <button 
              onClick={deleteDocument}
              style={{ padding: '10px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        
        {/* Query Results */}
        <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
          <h3>Query Results ({queryResult.length})</h3>
          <div style={{ maxHeight: '300px', overflowY: 'auto', backgroundColor: '#f8f9fa', padding: '10px', borderRadius: '4px' }}>
            {queryResult.length === 0 ? (
              <p style={{ color: '#666', fontStyle: 'italic' }}>No results. Run a query above.</p>
            ) : (
              queryResult.map((doc, index) => (
                <div key={index} style={{ 
                  marginBottom: '10px', 
                  padding: '10px', 
                  backgroundColor: 'white', 
                  borderRadius: '4px',
                  border: '1px solid #eee'
                }}>
                  <pre style={{ margin: 0, fontSize: '12px', overflow: 'auto' }}>
                    {JSON.stringify(doc, null, 2)}
                  </pre>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Collection Data */}
        <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
          <h3>{selectedCollection.charAt(0).toUpperCase() + selectedCollection.slice(1)} Collection</h3>
          <div style={{ maxHeight: '300px', overflowY: 'auto', backgroundColor: '#f8f9fa', padding: '10px', borderRadius: '4px' }}>
            {database[selectedCollection].map((doc, index) => (
              <div key={index} style={{ 
                marginBottom: '10px', 
                padding: '10px', 
                backgroundColor: 'white', 
                borderRadius: '4px',
                border: '1px solid #eee'
              }}>
                <pre style={{ margin: 0, fontSize: '12px', overflow: 'auto' }}>
                  {JSON.stringify(doc, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Operations Log */}
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <h3>MongoDB Operations Log</h3>
        <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
          {operations.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>No operations yet. Try the MongoDB operations above.</p>
          ) : (
            operations.map(op => (
              <div key={op.id} style={{ 
                marginBottom: '10px', 
                padding: '10px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '4px',
                border: '1px solid #eee'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ 
                      backgroundColor: '#007bff',
                      color: 'white',
                      padding: '2px 6px',
                      borderRadius: '3px',
                      fontSize: '11px',
                      marginRight: '10px'
                    }}>
                      {op.operation}
                    </span>
                    <strong>{op.collection}</strong>
                  </div>
                  <span style={{ fontSize: '12px', color: '#666' }}>{op.timestamp}</span>
                </div>
                <div style={{ marginTop: '5px', fontSize: '12px' }}>
                  Query: <code>{op.query}</code>
                </div>
                <div style={{ fontSize: '12px', color: '#28a745' }}>
                  Result: {op.result} document(s) affected
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Assignment16;