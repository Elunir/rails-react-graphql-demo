require 'rails_helper'

RSpec.describe VestingEvent, type: :model do
  let(:company) { Company.create!(name: 'TestCo') }
  let(:stakeholder) { Stakeholder.create!(name: 'Alice', email: 'alice@example.com', company: company) }
  let(:grant) { OptionGrant.create!(stakeholder: stakeholder, company: company, shares: 100, price_cents: 1000, vested_shares: 0) }

  it 'is valid with required attributes' do
    event = VestingEvent.new(option_grant: grant, vested_on: Date.today, shares: 10)
    expect(event).to be_valid
  end

  it 'is invalid without an option_grant' do
    event = VestingEvent.new(option_grant: nil, vested_on: Date.today, shares: 10)
    expect(event).not_to be_valid
  end
end
