import React from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  GET_COMPANIES, CREATE_COMPANY, UPDATE_COMPANY, DELETE_COMPANY,
  GET_STAKEHOLDERS, CREATE_STAKEHOLDER, UPDATE_STAKEHOLDER, DELETE_STAKEHOLDER,
  GET_OPTION_GRANTS, CREATE_OPTION_GRANT, UPDATE_OPTION_GRANT, DELETE_OPTION_GRANT,
  GET_VESTING_EVENTS, CREATE_VESTING_EVENT, DELETE_VESTING_EVENT,
  GET_KYC_DOCUMENTS, CREATE_KYC_DOCUMENT, UPDATE_KYC_DOCUMENT, DELETE_KYC_DOCUMENT
} from './graphql';
import KycDocumentWizard from './components/kyc/KycDocumentWizard';
import CompanyList from './components/company/CompanyList';
import StakeholderList from './components/stakeholder/StakeholderList';
import OptionGrantList from './components/optionGrant/OptionGrantList';
import VestingEventList from './components/vestingEvent/VestingEventList';
import InvestorDashboard from './components/investor/InvestorDashboard';

function Section({ title, children }) {
  return (
    <section style={{ marginBottom: 32 }}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function KycDocumentList() {
  const { data, loading, error, refetch } = useQuery(GET_KYC_DOCUMENTS);
  const [deleteKycDocument] = useMutation(DELETE_KYC_DOCUMENT, { onCompleted: () => refetch() });
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <div>
      <KycDocumentWizard onCreated={refetch} />
      <ul>
        {data.kycDocuments.map(d => (
          <li key={d.id}>
            Status: {d.status}, Data: {JSON.stringify(d.data)}, Company: {d.company?.name || 'N/A'}, Stakeholder: {d.stakeholder?.name || 'N/A'}
            {d.fileUrl && (<a href={d.fileUrl} target="_blank" rel="noopener noreferrer">Download File</a>)}
            <button onClick={() => deleteKycDocument({ variables: { id: d.id } })}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 32 }}>
      <h1>GraphQL Demo Dashboard</h1>
      <InvestorDashboard />
      <Section title="Companies">
        <CompanyList />
      </Section>
      <Section title="Stakeholders">
        <StakeholderList />
      </Section>
      <Section title="Option Grants">
        <OptionGrantList />
      </Section>
      <Section title="Vesting Events">
        <VestingEventList />
      </Section>
      <Section title="KYC Documents">
        <KycDocumentList />
      </Section>
      <p style={{ marginTop: 40, color: '#888' }}>Full CRUD for all models. Add, edit, and delete records. Extend UI for more features!</p>
    </div>
  );
}

export default App;
