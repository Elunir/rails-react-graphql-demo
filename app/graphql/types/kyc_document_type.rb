module Types
  class KycDocumentType < Types::BaseObject
    field :id, ID, null: false
    field :doc_type, String, null: false
    field :status, String, null: false
    field :data, GraphQL::Types::JSON, null: false, method: :metadata
    field :stakeholder, Types::StakeholderType, null: false
    field :company, Types::CompanyType, null: false
    field :file_url, String, null: true

    def company
      object.stakeholder.company
    end

    def file_url
      Rails.application.routes.url_helpers.rails_blob_url(object.file, only_path: true) if object.file.attached?
    end
  end
end 