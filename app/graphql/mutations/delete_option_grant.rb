module Mutations
  class DeleteOptionGrant < BaseMutation
    argument :id, ID, required: true

    field :success, Boolean, null: false
    field :errors, [ String ], null: false

    def resolve(id:)
      option_grant = OptionGrant.find_by(id: id)
      return { success: false, errors: [ "OptionGrant not found" ] } unless option_grant
      if option_grant.destroy
        { success: true, errors: [] }
      else
        { success: false, errors: option_grant.errors.full_messages }
      end
    end
  end
end
