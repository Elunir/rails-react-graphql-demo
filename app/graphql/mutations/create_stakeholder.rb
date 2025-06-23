module Mutations
  class CreateStakeholder < BaseMutation
    argument :company_id, ID, required: true
    argument :name, String, required: true
    argument :email, String, required: true

    field :stakeholder, Types::StakeholderType, null: true
    field :errors, [ String ], null: false

    def resolve(company_id:, name:, email:)
      stakeholder = Stakeholder.new(company_id: company_id, name: name, email: email)
      if stakeholder.save
        { stakeholder: stakeholder, errors: [] }
      else
        { stakeholder: nil, errors: stakeholder.errors.full_messages }
      end
    end
  end
end
