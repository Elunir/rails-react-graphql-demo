import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_VESTING_EVENTS, GET_OPTION_GRANTS, CREATE_VESTING_EVENT, DELETE_VESTING_EVENT } from '../../graphql';

function VestingEventList() {
  const { data, loading, error, refetch } = useQuery(GET_VESTING_EVENTS);
  const { data: optionGrantsData } = useQuery(GET_OPTION_GRANTS);
  const [createVestingEvent] = useMutation(CREATE_VESTING_EVENT, { onCompleted: () => refetch() });
  const [deleteVestingEvent] = useMutation(DELETE_VESTING_EVENT, { onCompleted: () => refetch() });
  const [newOptionGrantId, setNewOptionGrantId] = useState('');
  const [newVestedOn, setNewVestedOn] = useState('');
  const [newShares, setNewShares] = useState('');
  const [dateError, setDateError] = useState('');

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleSubmit = ev => {
    ev.preventDefault();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(newVestedOn)) {
      setDateError('Please select a valid date.');
      return;
    }
    setDateError('');
    createVestingEvent({ variables: { optionGrantId: newOptionGrantId, vestedOn: newVestedOn, shares: parseInt(newShares) } });
    setNewOptionGrantId(''); setNewVestedOn(''); setNewShares('');
  };

  return (
    <div>
      <ul>
        {data.vestingEvents.map(e => (
          <li key={e.id}>
            {e.shares} shares vested on {e.vestedOn} (OptionGrant: {e.optionGrant?.id})
            <button onClick={() => deleteVestingEvent({ variables: { id: e.id } })}>Delete</button>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input value={newShares} onChange={e => setNewShares(e.target.value)} placeholder="Shares" required />
        <input type="date" value={newVestedOn} onChange={e => setNewVestedOn(e.target.value)} required />
        <select value={newOptionGrantId} onChange={e => setNewOptionGrantId(e.target.value)} required>
          <option value="">Select Option Grant</option>
          {optionGrantsData?.optionGrants.map(g => (
            <option key={g.id} value={g.id}>{g.id}</option>
          ))}
        </select>
        <button type="submit">Add Vesting Event</button>
        {dateError && <span style={{ color: 'red', marginLeft: 8 }}>{dateError}</span>}
      </form>
    </div>
  );
}

export default VestingEventList; 