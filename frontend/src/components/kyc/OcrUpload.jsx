import React, { useState } from 'react';

const ALLOWED_FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

function OcrUpload({ onExtracted, docType }) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rawText, setRawText] = useState('');
  const [data, setData] = useState(null);

  const handleFile = async e => {
    const f = e.target.files[0];
    if (!f) return;
    if (!ALLOWED_FILE_TYPES.includes(f.type)) {
      setError('File must be a PDF, JPG, or PNG');
      return;
    }
    if (f.size > MAX_FILE_SIZE) {
      setError('File must be less than 5MB');
      return;
    }
    setError('');
    setLoading(true);
    const form = new FormData();
    form.append('file', f);
    if (docType) form.append('doc_type', docType);
    try {
      const res = await fetch('/ocr/extract', { method: 'POST', body: form });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'OCR failed');
      setRawText(json.raw_text);
      setData(json.data);
      onExtracted && onExtracted(json.data ? JSON.stringify(json.data) : json.raw_text);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: 8 }}>
      <input type="file" onChange={handleFile} accept=".pdf,image/jpeg,image/png" />
      {loading && <span>Extracting...</span>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {rawText && (
        <div style={{ marginTop: 8 }}>
          <strong>Extracted Text:</strong>
          <pre style={{ background: '#f8f8f8', padding: 8, borderRadius: 4, maxHeight: 120, overflow: 'auto' }}>{rawText}</pre>
        </div>
      )}
      {data && (
        <div style={{ marginTop: 8 }}>
          <strong>Structured Data:</strong>
          <pre style={{ background: '#f0f0f0', padding: 8, borderRadius: 4, maxHeight: 120, overflow: 'auto' }}>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default OcrUpload; 