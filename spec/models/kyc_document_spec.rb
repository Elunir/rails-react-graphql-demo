require 'rails_helper'

RSpec.describe KycDocument, type: :model do
  let(:company) { Company.create!(name: 'TestCo') }
  let(:stakeholder) { Stakeholder.create!(name: 'Alice', email: 'alice@example.com', company: company) }

  it 'is valid with required attributes' do
    doc = KycDocument.new(stakeholder: stakeholder, doc_type: 'passport', status: 'pending', metadata: { foo: 'bar' })
    expect(doc).to be_valid
  end

  it 'is invalid without a stakeholder' do
    doc = KycDocument.new(stakeholder: nil, doc_type: 'passport', status: 'pending', metadata: { foo: 'bar' })
    expect(doc).not_to be_valid
  end
end 