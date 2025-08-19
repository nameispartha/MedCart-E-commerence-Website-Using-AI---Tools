import React, { useState, useRef } from 'react';

const PrescriptionUpload = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [aiResponse, setAiResponse] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = async (files) => {
    const validFiles = files.filter(file => {
      const isValidType = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'].includes(file.type);
      const isValidSize = file.size <= 10 * 1024 * 1024; // 10MB
      return isValidType && isValidSize;
    });

    if (validFiles.length === 0) {
      alert('Please select valid files (JPEG, PNG, PDF) under 10MB');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate API call
    setTimeout(async () => {
      const newFiles = validFiles.map(file => ({
        id: Date.now() + Math.random(),
        name: file.name,
        size: file.size,
        type: file.type,
        url: URL.createObjectURL(file),
        uploadedAt: new Date().toISOString()
      }));

      setUploadedFiles(prev => [...prev, ...newFiles]);
      setUploading(false);
      setUploadProgress(0);
      clearInterval(progressInterval);

      // --- AI Integration ---
      if (validFiles.length > 0) {
        const aiResult = await getAiPrescriptionResponse(validFiles[0]);
        setAiResponse(aiResult);
      }
      // --- End AI Integration ---
    }, 2000);
  };

  // Simulated AI API call (replace with real API integration)
  const getAiPrescriptionResponse = async (file) => {
    // Convert file to base64
    const toBase64 = (file) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });

    const base64 = await toBase64(file);

    // Prepare OpenAI API request
    const apiKey = 'YOUR_OPENAI_API_KEY'; // Replace with your key
    const endpoint = 'https://api.openai.com/v1/chat/completions';

    // Vision prompt for GPT-4o
    const messages = [
      {
        role: 'system',
        content: 'You are a medical assistant. Analyze the prescription image and, based on the provided guidelines, suggest medicine names and guidance.'
      },
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: `Guidelines: Doctor's signature and stamp, patient name and details, medicine names and dosages, date of prescription. Avoid blurry images, expired prescriptions, handwritten notes only, multiple pages as separate files.`
          },
          {
            type: 'image_url',
            image_url: base64
          }
        ]
      }
    ];

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages,
          max_tokens: 500
        })
      });
      if (!response.ok) throw new Error('AI service error');
      const data = await response.json();
      // Parse medicine names and guidance from response
      const text = data.choices?.[0]?.message?.content || '';
      // Simple parsing: split by lines
      const medicines = text.match(/\d+\.\s.*|•\s.*|\-\s.*/g) || [];
      return {
        medicines,
        guidance: text
      };
    } catch (error) {
      return {
        medicines: [],
        guidance: 'Could not analyze prescription. Please try again later.'
      };
    }
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 24 }}>
      <h2>Upload Prescription</h2>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{
          border: isDragOver ? '2px solid #007bff' : '2px dashed #ccc',
          borderRadius: 8,
          padding: 32,
          textAlign: 'center',
          marginBottom: 16,
          background: isDragOver ? '#f0f8ff' : '#fafafa',
          cursor: 'pointer'
        }}
        onClick={() => fileInputRef.current.click()}
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/jpg,application/pdf"
          multiple
          style={{ display: 'none' }}
          ref={fileInputRef}
          onChange={handleFileSelect}
        />
        {uploading
          ? <div>Uploading... {uploadProgress}%</div>
          : <div>Drag & drop prescription here, or <span style={{ color: '#007bff', textDecoration: 'underline' }}>browse</span></div>
        }
      </div>

      {uploadedFiles.length > 0 && (
        <div>
          <h4>Uploaded Files</h4>
          <ul>
            {uploadedFiles.map(file => (
              <li key={file.id}>
                {file.name} ({formatFileSize(file.size)})
                <button style={{ marginLeft: 8 }} onClick={() => removeFile(file.id)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {aiResponse && (
        <div style={{ marginTop: 24, background: '#f6f6f6', padding: 16, borderRadius: 8 }}>
          <h4>AI Prescription Analysis</h4>
          {aiResponse.medicines.length > 0 && (
            <div>
              <strong>Medicines:</strong>
              <ul>
                {aiResponse.medicines.map((med, idx) => (
                  <li key={idx}>{med}</li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <strong>Guidance:</strong>
            <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{aiResponse.guidance}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrescriptionUpload;
