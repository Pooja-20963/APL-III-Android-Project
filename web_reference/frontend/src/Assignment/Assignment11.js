import React, { useState, useRef } from 'react';

const Assignment11 = () => {
  const [files, setFiles] = useState([]);
  const [logs, setLogs] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState('');
  const [newFileName, setNewFileName] = useState('');
  const [newFileContent, setNewFileContent] = useState('');
  const fileInputRef = useRef(null);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { message, type, timestamp, id: Date.now() }]);
  };

  // Simulate file reading
  const readFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setFileContent(e.target.result);
      setSelectedFile(file);
      addLog(`File read: ${file.name} (${file.size} bytes)`, 'success');
    };
    reader.onerror = () => {
      addLog(`Error reading file: ${file.name}`, 'error');
    };
    reader.readAsText(file);
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const uploadedFiles = Array.from(e.target.files);
    setFiles(prev => [...prev, ...uploadedFiles]);
    uploadedFiles.forEach(file => {
      addLog(`File uploaded: ${file.name} (${file.size} bytes, ${file.type})`, 'info');
    });
  };

  // Create new file
  const createFile = () => {
    if (newFileName && newFileContent) {
      const blob = new Blob([newFileContent], { type: 'text/plain' });
      const file = new File([blob], newFileName, { type: 'text/plain' });
      setFiles(prev => [...prev, file]);
      addLog(`File created: ${newFileName}`, 'success');
      setNewFileName('');
      setNewFileContent('');
    }
  };

  // Download file
  const downloadFile = (file) => {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    addLog(`File downloaded: ${file.name}`, 'success');
  };

  // Delete file
  const deleteFile = (index) => {
    const file = files[index];
    setFiles(prev => prev.filter((_, i) => i !== index));
    if (selectedFile === file) {
      setSelectedFile(null);
      setFileContent('');
    }
    addLog(`File deleted: ${file.name}`, 'warn');
  };

  // Get file stats
  const getFileStats = (file) => {
    return {
      name: file.name,
      size: file.size,
      type: file.type || 'unknown',
      lastModified: new Date(file.lastModified).toLocaleString()
    };
  };

  // Copy file content
  const copyFileContent = () => {
    if (fileContent) {
      navigator.clipboard.writeText(fileContent);
      addLog('File content copied to clipboard', 'info');
    }
  };

  // Clear all files
  const clearAllFiles = () => {
    setFiles([]);
    setSelectedFile(null);
    setFileContent('');
    addLog('All files cleared', 'warn');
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

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Assignment 11 - Node.js File System</h1>
      
      {/* File Operations */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        
        {/* File Upload */}
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>File Upload</h3>
          <input
            type="file"
            multiple
            onChange={handleFileUpload}
            ref={fileInputRef}
            style={{ marginBottom: '10px', width: '100%' }}
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
          >
            Select Files
          </button>
        </div>

        {/* Create File */}
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Create New File</h3>
          <input
            type="text"
            placeholder="File name (e.g., test.txt)"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <textarea
            placeholder="File content..."
            value={newFileContent}
            onChange={(e) => setNewFileContent(e.target.value)}
            rows="3"
            style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px', resize: 'vertical' }}
          />
          <button 
            onClick={createFile}
            disabled={!newFileName || !newFileContent}
            style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
          >
            Create File
          </button>
        </div>
      </div>

      {/* File List */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h3>Files ({files.length})</h3>
          <button 
            onClick={clearAllFiles}
            style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Clear All
          </button>
        </div>
        
        <div style={{ border: '1px solid #ccc', borderRadius: '8px', maxHeight: '300px', overflowY: 'auto' }}>
          {files.length === 0 ? (
            <p style={{ padding: '20px', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
              No files uploaded. Upload or create files above.
            </p>
          ) : (
            files.map((file, index) => {
              const stats = getFileStats(file);
              return (
                <div key={index} style={{ 
                  padding: '15px', 
                  borderBottom: index < files.length - 1 ? '1px solid #eee' : 'none',
                  backgroundColor: selectedFile === file ? '#f8f9fa' : 'white'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{stats.name}</strong>
                      <div style={{ fontSize: '12px', color: '#666' }}>
                        {formatFileSize(stats.size)} • {stats.type} • {stats.lastModified}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button 
                        onClick={() => readFile(file)}
                        style={{ padding: '5px 10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Read
                      </button>
                      <button 
                        onClick={() => downloadFile(file)}
                        style={{ padding: '5px 10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Download
                      </button>
                      <button 
                        onClick={() => deleteFile(index)}
                        style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* File Content Viewer */}
      {selectedFile && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h3>File Content: {selectedFile.name}</h3>
            <button 
              onClick={copyFileContent}
              style={{ padding: '8px 16px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Copy Content
            </button>
          </div>
          <textarea
            value={fileContent}
            readOnly
            rows="10"
            style={{ width: '100%', padding: '15px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f8f9fa', fontFamily: 'monospace', fontSize: '14px' }}
          />
        </div>
      )}

      {/* Operation Log */}
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <h3>File System Operations Log</h3>
        <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px', maxHeight: '300px', overflowY: 'auto' }}>
          {logs.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>No operations yet. Perform file operations above.</p>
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
    </div>
  );
};

export default Assignment11;