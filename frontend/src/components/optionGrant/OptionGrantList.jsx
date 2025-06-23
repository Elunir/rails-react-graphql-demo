import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_OPTION_GRANTS, GET_STAKEHOLDERS, GET_COMPANIES, CREATE_OPTION_GRANT, UPDATE_OPTION_GRANT, DELETE_OPTION_GRANT } from '../../graphql';

function OptionGrantList() {
  const { data, loading, error, refetch } = useQuery(GET_OPTION_GRANTS);
  const { data: stakeholdersData } = useQuery(GET_STAKEHOLDERS);
  const { data: companiesData } = useQuery(GET_COMPANIES);
  const [createOptionGrant] = useMutation(CREATE_OPTION_GRANT, { onCompleted: () => refetch() });
  const [updateOptionGrant] = useMutation(UPDATE_OPTION_GRANT, { onCompleted: () => refetch() });
  const [deleteOptionGrant] = useMutation(DELETE_OPTION_GRANT, { onCompleted: () => refetch() });
  const [newShares, setNewShares] = useState('');
  const [newPriceCents, setNewPriceCents] = useState('');
  const [newVestedShares, setNewVestedShares] = useState('');
  const [newStakeholderId, setNewStakeholderId] = useState('');
  const [newCompanyId, setNewCompanyId] = useState('');
  const [editId, setEditId] = useState(null);
  const [editShares, setEditShares] = useState('');
  const [editPriceCents, setEditPriceCents] = useState('');
  const [editVestedShares, setEditVestedShares] = useState('');

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <ul>
        {data.optionGrants.map(g => (
          <li key={g.id}>
            {editId === g.id ? (
              <>
                <input value={editShares} onChange={e => setEditShares(e.target.value)} placeholder="Shares" />
                <input value={editPriceCents} onChange={e => setEditPriceCents(e.target.value)} placeholder="Price (cents)" />
                <input value={editVestedShares} onChange={e => setEditVestedShares(e.target.value)} placeholder="Vested Shares" />
                <button onClick={() => { updateOptionGrant({ variables: { id: g.id, shares: parseInt(editShares), priceCents: parseInt(editPriceCents), vestedShares: parseInt(editVestedShares) } }); setEditId(null); }}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {g.shares} shares @ {g.priceCents}c, vested: {g.vestedShares} - Stakeholder: {g.stakeholder?.name || 'N/A'}, Company: {g.company?.name || 'N/A'}
                <button onClick={() => { setEditId(g.id); setEditShares(g.shares); setEditPriceCents(g.priceCents); setEditVestedShares(g.vestedShares); }}>Edit</button>
                <button onClick={() => deleteOptionGrant({ variables: { id: g.id } })}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={e => { e.preventDefault(); createOptionGrant({ variables: { stakeholderId: newStakeholderId, companyId: newCompanyId, shares: parseInt(newShares), priceCents: parseInt(newPriceCents), vestedShares: parseInt(newVestedShares) } }); setNewShares(''); setNewPriceCents(''); setNewVestedShares(''); setNewStakeholderId(''); setNewCompanyId(''); }}>
        <input value={newShares} onChange={e => setNewShares(e.target.value)} placeholder="Shares" required />
        <input value={newPriceCents} onChange={e => setNewPriceCents(e.target.value)} placeholder="Price (cents)" required />
        <input value={newVestedShares} onChange={e => setNewVestedShares(e.target.value)} placeholder="Vested Shares" required />
        <select value={newStakeholderId} onChange={e => setNewStakeholderId(e.target.value)} required>
          <option value="">Select Stakeholder</option>
          {stakeholdersData?.stakeholders.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select value={newCompanyId} onChange={e => setNewCompanyId(e.target.value)} required>
          <option value="">Select Company</option>
          {companiesData?.companies.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <button type="submit">Add Option Grant</button>
      </form>
    </div>
  );
}

export default OptionGrantList; 