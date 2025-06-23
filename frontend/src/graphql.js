import { gql } from '@apollo/client';

// --- Company ---
export const GET_COMPANIES = gql`
  query {
    companies {
      id
      name
    }
  }
`;

export const GET_COMPANY = gql`
  query($id: ID!) {
    company(id: $id) {
      id
      name
      stakeholders { id name email }
      optionGrants { id shares priceCents vestedShares }
    }
  }
`;

export const CREATE_COMPANY = gql`
  mutation($name: String!) {
    createCompany(input: { name: $name }) {
      company { id name }
      errors
    }
  }
`;

export const UPDATE_COMPANY = gql`
  mutation($id: ID!, $name: String) {
    updateCompany(input: { id: $id, name: $name }) {
      company { id name }
      errors
    }
  }
`;

export const DELETE_COMPANY = gql`
  mutation($id: ID!) {
    deleteCompany(input: { id: $id }) {
      success
      errors
    }
  }
`;

// --- Stakeholder ---
export const GET_STAKEHOLDERS = gql`
  query {
    stakeholders {
      id
      name
      email
      company { id name }
    }
  }
`;

export const CREATE_STAKEHOLDER = gql`
  mutation($companyId: ID!, $name: String!, $email: String!) {
    createStakeholder(input: { companyId: $companyId, name: $name, email: $email }) {
      stakeholder { id name email }
      errors
    }
  }
`;

export const UPDATE_STAKEHOLDER = gql`
  mutation($id: ID!, $name: String, $email: String) {
    updateStakeholder(input: { id: $id, name: $name, email: $email }) {
      stakeholder { id name email }
      errors
    }
  }
`;

export const DELETE_STAKEHOLDER = gql`
  mutation($id: ID!) {
    deleteStakeholder(input: { id: $id }) {
      success
      errors
    }
  }
`;

// --- OptionGrant ---
export const GET_OPTION_GRANTS = gql`
  query {
    optionGrants {
      id
      shares
      priceCents
      vestedShares
      stakeholder { id name }
      company { id name }
    }
  }
`;

export const CREATE_OPTION_GRANT = gql`
  mutation($stakeholderId: ID!, $companyId: ID!, $shares: Int!, $priceCents: Int!, $vestedShares: Int) {
    createOptionGrant(input: { stakeholderId: $stakeholderId, companyId: $companyId, shares: $shares, priceCents: $priceCents, vestedShares: $vestedShares }) {
      optionGrant { id shares priceCents vestedShares }
      errors
    }
  }
`;

export const UPDATE_OPTION_GRANT = gql`
  mutation($id: ID!, $shares: Int, $priceCents: Int, $vestedShares: Int) {
    updateOptionGrant(input: { id: $id, shares: $shares, priceCents: $priceCents, vestedShares: $vestedShares }) {
      optionGrant { id shares priceCents vestedShares }
      errors
    }
  }
`;

export const DELETE_OPTION_GRANT = gql`
  mutation($id: ID!) {
    deleteOptionGrant(input: { id: $id }) {
      success
      errors
    }
  }
`;

// --- VestingEvent ---
export const GET_VESTING_EVENTS = gql`
  query {
    vestingEvents {
      id
      vestedOn
      shares
      optionGrant { id }
    }
  }
`;

export const CREATE_VESTING_EVENT = gql`
  mutation($optionGrantId: ID!, $vestedOn: ISO8601Date!, $shares: Int!) {
    createVestingEvent(input: { optionGrantId: $optionGrantId, vestedOn: $vestedOn, shares: $shares }) {
      vestingEvent { id vestedOn shares }
      errors
    }
  }
`;

export const DELETE_VESTING_EVENT = gql`
  mutation($id: ID!) {
    deleteVestingEvent(input: { id: $id }) {
      success
      errors
    }
  }
`;

// --- KycDocument ---
export const GET_KYC_DOCUMENTS = gql`
  query {
    kycDocuments {
      id
      status
      data
      company { id name }
      stakeholder { id name }
    }
  }
`;

export const CREATE_KYC_DOCUMENT = gql`
  mutation($companyId: ID!, $stakeholderId: ID!, $data: JSON!, $status: String, $file: Upload) {
    createKycDocument(input: { companyId: $companyId, stakeholderId: $stakeholderId, data: $data, status: $status, file: $file }) {
      kycDocument { id status data fileUrl }
      errors
    }
  }
`;

export const UPDATE_KYC_DOCUMENT = gql`
  mutation($id: ID!, $data: JSON, $status: String, $file: Upload) {
    updateKycDocument(input: { id: $id, data: $data, status: $status, file: $file }) {
      kycDocument { id status data fileUrl }
      errors
    }
  }
`;

export const DELETE_KYC_DOCUMENT = gql`
  mutation($id: ID!) {
    deleteKycDocument(input: { id: $id }) {
      success
      errors
    }
  }
`; 