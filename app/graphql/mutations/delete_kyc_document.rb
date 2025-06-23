module Mutations
  class DeleteKycDocument < BaseMutation
    argument :id, ID, required: true

    field :success, Boolean, null: false
    field :errors, [ String ], null: false

    def resolve(id:)
      kyc_document = KycDocument.find_by(id: id)
      return { success: false, errors: [ "KycDocument not found" ] } unless kyc_document
      if kyc_document.destroy
        { success: true, errors: [] }
      else
        { success: false, errors: kyc_document.errors.full_messages }
      end
    end
  end
end
