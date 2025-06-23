module Mutations
  class DeleteCompany < BaseMutation
    argument :id, ID, required: true

    field :success, Boolean, null: false
    field :errors, [ String ], null: false

    def resolve(id:)
      company = Company.find_by(id: id)
      return { success: false, errors: [ "Company not found" ] } unless company
      if company.destroy
        { success: true, errors: [] }
      else
        { success: false, errors: company.errors.full_messages }
      end
    end
  end
end
