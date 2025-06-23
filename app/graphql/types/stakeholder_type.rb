module Types
  class StakeholderType < Types::BaseObject
    field :id, ID, null: false
    field :name, String, null: false
    field :email, String, null: false
    field :company, Types::CompanyType, null: false
    field :option_grants, [ Types::OptionGrantType ], null: true
    field :kyc_documents, [ Types::KycDocumentType ], null: true
  end
end
