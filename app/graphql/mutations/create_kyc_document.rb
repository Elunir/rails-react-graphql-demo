module Mutations
  class CreateKycDocument < BaseMutation
    argument :company_id, ID, required: true
    argument :stakeholder_id, ID, required: true
    argument :data, GraphQL::Types::JSON, required: true
    argument :status, String, required: false
    argument :file, ApolloUploadServer::Upload, required: false

    field :kyc_document, Types::KycDocumentType, null: true
    field :errors, [ String ], null: false

    def resolve(company_id:, stakeholder_id:, data:, status: "pending", file: nil)
      kyc_document = KycDocument.new(company_id: company_id, stakeholder_id: stakeholder_id, metadata: data, status: status)
      kyc_document.file.attach(file) if file
      if kyc_document.save
        { kyc_document: kyc_document, errors: [] }
      else
        { kyc_document: nil, errors: kyc_document.errors.full_messages }
      end
    end
  end
end
