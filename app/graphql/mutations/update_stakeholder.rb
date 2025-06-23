module Mutations
  class UpdateStakeholder < BaseMutation
    argument :id, ID, required: true
    argument :name, String, required: false
    argument :email, String, required: false

    field :stakeholder, Types::StakeholderType, null: true
    field :errors, [ String ], null: false

    def resolve(id:, name: nil, email: nil)
      stakeholder = Stakeholder.find_by(id: id)
      return { stakeholder: nil, errors: [ "Stakeholder not found" ] } unless stakeholder
      stakeholder.name = name if name
      stakeholder.email = email if email
      if stakeholder.save
        { stakeholder: stakeholder, errors: [] }
      else
        { stakeholder: nil, errors: stakeholder.errors.full_messages }
      end
    end
  end
end
