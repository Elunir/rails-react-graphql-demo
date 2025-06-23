module Types
  class CompanyType < Types::BaseObject
    field :id, ID, null: false
    field :name, String, null: false
    field :stakeholders, [ Types::StakeholderType ], null: true
    field :option_grants, [ Types::OptionGrantType ], null: true
  end
end
