require 'rails_helper'

RSpec.describe Stakeholder, type: :model do
  let(:company) { Company.create!(name: 'TestCo') }

  it 'is valid with a name, email, and company' do
    stakeholder = Stakeholder.new(name: 'Alice', email: 'alice@example.com', company: company)
    expect(stakeholder).to be_valid
  end

  it 'is invalid without a name' do
    stakeholder = Stakeholder.new(name: nil, email: 'alice@example.com', company: company)
    expect(stakeholder).not_to be_valid
  end
end
