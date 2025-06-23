import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_COMPANIES, CREATE_COMPANY, UPDATE_COMPANY, DELETE_COMPANY } from '../../graphql';

function CompanyList() {
  const { data, loading, error, refetch } = useQuery(GET_COMPANIES);
  const [createCompany] = useMutation(CREATE_COMPANY, { onCompleted: () => refetch() });
  const [updateCompany] = useMutation(UPDATE_COMPANY, { onCompleted: () => refetch() });
  const [deleteCompany] = useMutation(DELETE_COMPANY, { onCompleted: () => refetch() });
  const [newName, setNewName] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <ul>
        {data.companies.map(c => (
          <li key={c.id}>
            {editId === c.id ? (
              <>
                <input value={editName} onChange={e => setEditName(e.target.value)} />
                <button onClick={() => { updateCompany({ variables: { id: c.id, name: editName } }); setEditId(null); }}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {c.name} (ID: {c.id})
                <button onClick={() => { setEditId(c.id); setEditName(c.name); }}>Edit</button>
                <button onClick={() => deleteCompany({ variables: { id: c.id } })}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={e => { e.preventDefault(); createCompany({ variables: { name: newName } }); setNewName(''); }}>
        <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="New company name" required />
        <button type="submit">Add Company</button>
      </form>
    </div>
  );
}

export default CompanyList; 