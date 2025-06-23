import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_COMPANIES, GET_STAKEHOLDERS, CREATE_KYC_DOCUMENT } from '../../graphql';
import OcrUpload from './OcrUpload';

const KYC_DOCUMENT_TYPES = [
  { value: 'pan_card', label: 'PAN Card' },
  { value: 'aadhaar_front', label: 'Aadhaar Card (Front)' },
  { value: 'aadhaar_back', label: 'Aadhaar Card (Back)' },
  { value: 'passport', label: 'Passport' },
  { value: 'drivers_license', label: 'Driver\'s License' },
  { value: 'voter_id', label: 'Voter ID' },
  { value: 'address_proof', label: 'Address Proof' },
  { value: 'incorporation_certificate', label: 'Certificate of Incorporation' },
  { value: 'company_pan', label: 'Company PAN' },
  { value: 'board_resolution', label: 'Board Resolution' },
  { value: 'directors_list', label: 'Directors List' },
  { value: 'gst_certificate', label: 'GST Certificate' },
  { value: 'moa_aoa', label: 'MOA/AOA' },
];

const ALLOWED_FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

function KycDocumentWizard({ onCreated }) {
  const { data: companiesData } = useQuery(GET_COMPANIES);
  const { data: stakeholdersData } = useQuery(GET_STAKEHOLDERS);
  const [createKycDocument] = useMutation(CREATE_KYC_DOCUMENT, { onCompleted: () => { onCreated && onCreated(); reset(); } });
  const [step, setStep] = useState(1);
  const [companyId, setCompanyId] = useState('');
  const [stakeholderId, setStakeholderId] = useState('');
  const [docType, setDocType] = useState('');
  const [data, setData] = useState('');
  const [status, setStatus] = useState('pending');
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');

  function reset() {
    setStep(1); setCompanyId(''); setStakeholderId(''); setDocType(''); setData(''); setStatus('pending'); setFile(null); setError('');
  }

  const handleNext = () => {
    if (step === 1 && !companyId) return setError('Select a company.');
    if (step === 2 && !stakeholderId) return setError('Select a stakeholder.');
    if (step === 3 && !docType) return setError('Select document type.');
    if (step === 4 && !data) return setError('Enter KYC data.');
    setError('');
    setStep(step + 1);
  };
  const handlePrev = () => setStep(step - 1);

  const handleFile = e => {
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
    setFile(f);
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!docType) return setError('Select document type.');
    if (!file) return setError('Attach a file.');
    try {
      const parsedData = JSON.parse(data);
      createKycDocument({ variables: { companyId, stakeholderId, docType, data: parsedData, status, file } });
    } catch {
      setError('KYC data must be valid JSON.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: 16, borderRadius: 8, marginBottom: 16 }}>
      <h3>KYC Document Wizard</h3>
      {step === 1 && (
        <div>
          <label>Company:</label>
          <select value={companyId} onChange={e => setCompanyId(e.target.value)} required>
            <option value="">Select Company</option>
            {companiesData?.companies.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <button type="button" onClick={handleNext}>Next</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <label>Stakeholder:</label>
          <select value={stakeholderId} onChange={e => setStakeholderId(e.target.value)} required>
            <option value="">Select Stakeholder</option>
            {stakeholdersData?.stakeholders.filter(s => s.company.id === companyId).map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <button type="button" onClick={handlePrev}>Back</button>
          <button type="button" onClick={handleNext}>Next</button>
        </div>
      )}
      {step === 3 && (
        <div>
          <label>Document Type:</label>
          <select value={docType} onChange={e => setDocType(e.target.value)} required>
            <option value="">Select Document Type</option>
            {KYC_DOCUMENT_TYPES.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <button type="button" onClick={handlePrev}>Back</button>
          <button type="button" onClick={handleNext}>Next</button>
        </div>
      )}
      {step === 4 && (
        <div>
          <label>KYC Data (JSON):</label>
          <OcrUpload onExtracted={text => setData(JSON.stringify({ raw_ocr: text }))} docType={docType} />
          <textarea value={data} onChange={e => setData(e.target.value)} placeholder='{"field":"value"}' required rows={3} style={{ width: '100%' }} />
          <button type="button" onClick={handlePrev}>Back</button>
          <button type="button" onClick={handleNext}>Next</button>
        </div>
      )}
      {step === 5 && (
        <div>
          <label>Status:</label>
          <input value={status} onChange={e => setStatus(e.target.value)} placeholder='Status' />
          <label>File:</label>
          <input type="file" onChange={handleFile} />
          {file && <span style={{ marginLeft: 8 }}>{file.name}</span>}
          <button type="button" onClick={handlePrev}>Back</button>
          <button type="submit">Submit</button>
        </div>
      )}
      {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
    </form>
  );
}

export default KycDocumentWizard; 