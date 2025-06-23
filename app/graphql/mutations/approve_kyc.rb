module Mutations
  class ApproveKyc < BaseMutation
    argument :document_id, ID, required: true

    field :kyc_document, Types::KycDocumentType, null: true
    field :errors, [ String ], null: false

    def resolve(document_id:)
      kyc_document = KycDocument.find_by(id: document_id)
      return { kyc_document: nil, errors: [ "KycDocument not found" ] } unless kyc_document

      kyc_document.status = "approved"
      if kyc_document.save
        { kyc_document: kyc_document, errors: [] }
      else
        { kyc_document: nil, errors: kyc_document.errors.full_messages }
      end
    end
  end
end
