import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_STAKEHOLDERS, GET_COMPANIES, CREATE_STAKEHOLDER, UPDATE_STAKEHOLDER, DELETE_STAKEHOLDER } from '../../graphql';

function StakeholderList() {
  const { data, loading, error, refetch } = useQuery(GET_STAKEHOLDERS);
  const { data: companiesData } = useQuery(GET_COMPANIES);
  const [createStakeholder] = useMutation(CREATE_STAKEHOLDER, { onCompleted: () => refetch() });
  const [updateStakeholder] = useMutation(UPDATE_STAKEHOLDER, { onCompleted: () => refetch() });
  const [deleteStakeholder] = useMutation(DELETE_STAKEHOLDER, { onCompleted: () => refetch() });
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newCompanyId, setNewCompanyId] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <ul>
        {data.stakeholders.map(s => (
          <li key={s.id}>
            {editId === s.id ? (
              <>
                <input value={editName} onChange={e => setEditName(e.target.value)} />
                <input value={editEmail} onChange={e => setEditEmail(e.target.value)} />
                <button onClick={() => { updateStakeholder({ variables: { id: s.id, name: editName, email: editEmail } }); setEditId(null); }}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {s.name} ({s.email}) - Company: {s.company?.name || 'N/A'}
                <button onClick={() => { setEditId(s.id); setEditName(s.name); setEditEmail(s.email); }}>Edit</button>
                <button onClick={() => deleteStakeholder({ variables: { id: s.id } })}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={e => { e.preventDefault(); createStakeholder({ variables: { companyId: newCompanyId, name: newName, email: newEmail } }); setNewName(''); setNewEmail(''); setNewCompanyId(''); }}>
        <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Name" required />
        <input value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="Email" required />
        <select value={newCompanyId} onChange={e => setNewCompanyId(e.target.value)} required>
          <option value="">Select Company</option>
          {companiesData?.companies.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <button type="submit">Add Stakeholder</button>
      </form>
    </div>
  );
}

export default StakeholderList; 