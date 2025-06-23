module Mutations
  class UpdateKycDocument < BaseMutation
    argument :id, ID, required: true
    argument :data, GraphQL::Types::JSON, required: false
    argument :status, String, required: false
    argument :file, ApolloUploadServer::Upload, required: false

    field :kyc_document, Types::KycDocumentType, null: true
    field :errors, [ String ], null: false

    def resolve(id:, data: nil, status: nil, file: nil)
      kyc_document = KycDocument.find_by(id: id)
      return { kyc_document: nil, errors: [ "KycDocument not found" ] } unless kyc_document
      kyc_document.metadata = data if data
      kyc_document.status = status if status
      kyc_document.file.attach(file) if file
      if kyc_document.save
        { kyc_document: kyc_document, errors: [] }
      else
        { kyc_document: nil, errors: kyc_document.errors.full_messages }
      end
    end
  end
end
