import React, { useState } from 'react';

const Assignment15 = () => {
  const [selectedTemplate, setSelectedTemplate] = useState('ejs');
  const [templateData, setTemplateData] = useState({
    title: 'My Website',
    user: { name: 'John Doe', email: 'john@example.com' },
    products: [
      { id: 1, name: 'Laptop', price: 999 },
      { id: 2, name: 'Phone', price: 599 },
      { id: 3, name: 'Tablet', price: 399 }
    ],
    isLoggedIn: true
  });
  const [renderedOutput, setRenderedOutput] = useState('');

  // Template engines simulation
  const templates = {
    ejs: {
      name: 'EJS (Embedded JavaScript)',
      syntax: `<!DOCTYPE html>
<html>
<head>
    <title><%= title %></title>
</head>
<body>
    <h1>Welcome to <%= title %></h1>
    
    <% if (isLoggedIn) { %>
        <p>Hello, <%= user.name %>!</p>
        <p>Email: <%= user.email %></p>
    <% } else { %>
        <p>Please log in</p>
    <% } %>
    
    <h2>Products</h2>
    <ul>
    <% products.forEach(product => { %>
        <li><%= product.name %> - $<%= product.price %></li>
    <% }); %>
    </ul>
</body>
</html>`,
      render: (data) => {
        return `<!DOCTYPE html>
<html>
<head>
    <title>${data.title}</title>
</head>
<body>
    <h1>Welcome to ${data.title}</h1>
    
    ${data.isLoggedIn ? 
      `<p>Hello, ${data.user.name}!</p>
       <p>Email: ${data.user.email}</p>` : 
      '<p>Please log in</p>'
    }
    
    <h2>Products</h2>
    <ul>
    ${data.products.map(product => 
      `<li>${product.name} - $${product.price}</li>`
    ).join('')}
    </ul>
</body>
</html>`;
      }
    },
    
    handlebars: {
      name: 'Handlebars',
      syntax: `<!DOCTYPE html>
<html>
<head>
    <title>{{title}}</title>
</head>
<body>
    <h1>Welcome to {{title}}</h1>
    
    {{#if isLoggedIn}}
        <p>Hello, {{user.name}}!</p>
        <p>Email: {{user.email}}</p>
    {{else}}
        <p>Please log in</p>
    {{/if}}
    
    <h2>Products</h2>
    <ul>
    {{#each products}}
        <li>{{name}} - ${{price}}</li>
    {{/each}}
    </ul>
</body>
</html>`,
      render: (data) => {
        return `<!DOCTYPE html>
<html>
<head>
    <title>${data.title}</title>
</head>
<body>
    <h1>Welcome to ${data.title}</h1>
    
    ${data.isLoggedIn ? 
      `<p>Hello, ${data.user.name}!</p>
       <p>Email: ${data.user.email}</p>` : 
      '<p>Please log in</p>'
    }
    
    <h2>Products</h2>
    <ul>
    ${data.products.map(product => 
      `<li>${product.name} - $${product.price}</li>`
    ).join('')}
    </ul>
</body>
</html>`;
      }
    },
    
    pug: {
      name: 'Pug (formerly Jade)',
      syntax: `doctype html
html
  head
    title= title
  body
    h1 Welcome to #{title}
    
    if isLoggedIn
      p Hello, #{user.name}!
      p Email: #{user.email}
    else
      p Please log in
    
    h2 Products
    ul
      each product in products
        li #{product.name} - $#{product.price}`,
      render: (data) => {
        return `<!DOCTYPE html>
<html>
<head>
    <title>${data.title}</title>
</head>
<body>
    <h1>Welcome to ${data.title}</h1>
    
    ${data.isLoggedIn ? 
      `<p>Hello, ${data.user.name}!</p>
       <p>Email: ${data.user.email}</p>` : 
      '<p>Please log in</p>'
    }
    
    <h2>Products</h2>
    <ul>
    ${data.products.map(product => 
      `<li>${product.name} - $${product.price}</li>`
    ).join('')}
    </ul>
</body>
</html>`;
      }
    }
  };

  const renderTemplate = () => {
    const template = templates[selectedTemplate];
    const output = template.render(templateData);
    setRenderedOutput(output);
  };

  const updateTemplateData = (key, value) => {
    if (key.includes('.')) {
      const [parent, child] = key.split('.');
      setTemplateData(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setTemplateData(prev => ({ ...prev, [key]: value }));
    }
  };

  const addProduct = () => {
    const newProduct = {
      id: templateData.products.length + 1,
      name: 'New Product',
      price: 100
    };
    setTemplateData(prev => ({
      ...prev,
      products: [...prev.products, newProduct]
    }));
  };

  const removeProduct = (id) => {
    setTemplateData(prev => ({
      ...prev,
      products: prev.products.filter(p => p.id !== id)
    }));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Assignment 15 - Express Templates</h1>
      
      {/* Template Engine Selector */}
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>Template Engine</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          {Object.entries(templates).map(([key, template]) => (
            <button
              key={key}
              onClick={() => setSelectedTemplate(key)}
              style={{
                padding: '10px 15px',
                backgroundColor: selectedTemplate === key ? '#007bff' : '#f8f9fa',
                color: selectedTemplate === key ? 'white' : 'black',
                border: '1px solid #ccc',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              {template.name}
            </button>
          ))}
        </div>
        <button
          onClick={renderTemplate}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Render Template
        </button>
      </div>

      {/* Template Data Editor */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Template Data</h3>
          
          <div style={{ marginBottom: '15px' }}>
            <label>Title: </label>
            <input
              type="text"
              value={templateData.title}
              onChange={(e) => updateTemplateData('title', e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>User Name: </label>
            <input
              type="text"
              value={templateData.user.name}
              onChange={(e) => updateTemplateData('user.name', e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>User Email: </label>
            <input
              type="email"
              value={templateData.user.email}
              onChange={(e) => updateTemplateData('user.email', e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>
              <input
                type="checkbox"
                checked={templateData.isLoggedIn}
                onChange={(e) => updateTemplateData('isLoggedIn', e.target.checked)}
                style={{ marginRight: '8px' }}
              />
              User is logged in
            </label>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h4>Products</h4>
              <button
                onClick={addProduct}
                style={{ padding: '5px 10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
              >
                Add Product
              </button>
            </div>
            {templateData.products.map(product => (
              <div key={product.id} style={{ display: 'flex', gap: '10px', marginBottom: '8px', alignItems: 'center' }}>
                <input
                  type="text"
                  value={product.name}
                  onChange={(e) => {
                    const newProducts = templateData.products.map(p => 
                      p.id === product.id ? { ...p, name: e.target.value } : p
                    );
                    setTemplateData(prev => ({ ...prev, products: newProducts }));
                  }}
                  style={{ flex: 1, padding: '5px', border: '1px solid #ccc', borderRadius: '3px' }}
                />
                <input
                  type="number"
                  value={product.price}
                  onChange={(e) => {
                    const newProducts = templateData.products.map(p => 
                      p.id === product.id ? { ...p, price: parseInt(e.target.value) } : p
                    );
                    setTemplateData(prev => ({ ...prev, products: newProducts }));
                  }}
                  style={{ width: '80px', padding: '5px', border: '1px solid #ccc', borderRadius: '3px' }}
                />
                <button
                  onClick={() => removeProduct(product.id)}
                  style={{ padding: '5px 8px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Template Syntax */}
        <div style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>{templates[selectedTemplate].name} Syntax</h3>
          <pre style={{
            backgroundColor: '#f8f9fa',
            padding: '15px',
            borderRadius: '4px',
            fontSize: '12px',
            overflow: 'auto',
            maxHeight: '400px',
            border: '1px solid #eee'
          }}>
            {templates[selectedTemplate].syntax}
          </pre>
        </div>
      </div>

      {/* Rendered Output */}
      {renderedOutput && (
        <div style={{ marginBottom: '20px' }}>
          <h3>Rendered HTML Output</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <h4>HTML Source</h4>
              <pre style={{
                backgroundColor: '#f8f9fa',
                padding: '15px',
                borderRadius: '4px',
                fontSize: '12px',
                overflow: 'auto',
                maxHeight: '400px',
                border: '1px solid #eee'
              }}>
                {renderedOutput}
              </pre>
            </div>
            <div>
              <h4>Browser Preview</h4>
              <div
                style={{
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  padding: '15px',
                  backgroundColor: 'white',
                  maxHeight: '400px',
                  overflow: 'auto'
                }}
                dangerouslySetInnerHTML={{ __html: renderedOutput }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Template Engine Comparison */}
      <div style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f8f9fa' }}>
        <h3>Template Engine Features</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
          <div>
            <h4>EJS</h4>
            <ul style={{ fontSize: '14px' }}>
              <li>JavaScript syntax</li>
              <li>&lt;%= %&gt; for output</li>
              <li>&lt;% %&gt; for logic</li>
              <li>Easy to learn</li>
            </ul>
          </div>
          <div>
            <h4>Handlebars</h4>
            <ul style={{ fontSize: '14px' }}>
              <li>Logic-less templates</li>
              <li>{{}} for variables</li>
              <li>Built-in helpers</li>
              <li>Clean syntax</li>
            </ul>
          </div>
          <div>
            <h4>Pug</h4>
            <ul style={{ fontSize: '14px' }}>
              <li>Indentation-based</li>
              <li>No closing tags</li>
              <li>Concise syntax</li>
              <li>Powerful features</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assignment15;