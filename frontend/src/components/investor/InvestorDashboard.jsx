import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_STAKEHOLDERS } from '../../graphql';

function InvestorDashboard() {
  const { data, loading, error } = useQuery(GET_STAKEHOLDERS);
  if (loading) return <p>Loading investors...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <div style={{ border: '1px solid #ccc', padding: 16, borderRadius: 8, marginBottom: 16 }}>
      <h3>Investor Dashboard</h3>
      <ul>
        {data.stakeholders.map(s => (
          <li key={s.id}>
            <strong>{s.name}</strong> ({s.email}) - Company: {s.company.name}
            {/* You can add more details here, e.g., option grants, KYC, etc. */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InvestorDashboard; 