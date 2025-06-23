require 'rails_helper'

describe 'GraphQL createOptionGrant mutation', type: :request do
  let!(:company) { Company.create!(name: 'TestCo') }
  let!(:stakeholder) { Stakeholder.create!(name: 'Alice', email: 'alice@example.com', company: company) }

  it 'creates an option grant' do
    mutation = <<~GQL
      mutation {
        createOptionGrant(input: {
          stakeholderId: #{stakeholder.id},
          companyId: #{company.id},
          shares: 100,
          priceCents: 1000
        }) {
          optionGrant {
            id
            shares
            priceCents
            vestedShares
          }
          errors
        }
      }
    GQL

    post '/graphql', params: { query: mutation }
    json = JSON.parse(response.body)
    data = json['data']['createOptionGrant']
    expect(data['optionGrant']['shares']).to eq(100)
    expect(data['optionGrant']['priceCents']).to eq(1000)
    expect(data['errors']).to be_empty
  end
end
