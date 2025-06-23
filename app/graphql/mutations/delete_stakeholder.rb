module Mutations
  class DeleteStakeholder < BaseMutation
    argument :id, ID, required: true

    field :success, Boolean, null: false
    field :errors, [ String ], null: false

    def resolve(id:)
      stakeholder = Stakeholder.find_by(id: id)
      return { success: false, errors: [ "Stakeholder not found" ] } unless stakeholder
      if stakeholder.destroy
        { success: true, errors: [] }
      else
        { success: false, errors: stakeholder.errors.full_messages }
      end
    end
  end
end
