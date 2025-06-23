require 'rails_helper'

RSpec.describe OptionGrant, type: :model do
  let(:company) { Company.create!(name: 'TestCo') }
  let(:stakeholder) { Stakeholder.create!(name: 'Alice', email: 'alice@example.com', company: company) }

  it 'is valid with required attributes' do
    grant = OptionGrant.new(stakeholder: stakeholder, company: company, shares: 100, price_cents: 1000, vested_shares: 0)
    expect(grant).to be_valid
  end

  it 'is invalid without a stakeholder' do
    grant = OptionGrant.new(stakeholder: nil, company: company, shares: 100, price_cents: 1000)
    expect(grant).not_to be_valid
  end
end 