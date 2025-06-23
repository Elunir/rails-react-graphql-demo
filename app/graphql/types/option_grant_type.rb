module Types
  class OptionGrantType < Types::BaseObject
    field :id, ID, null: false
    field :shares, Integer, null: false
    field :price_cents, Integer, null: false
    field :vested_shares, Integer, null: false
    field :stakeholder, Types::StakeholderType, null: false
    field :company, Types::CompanyType, null: false
    field :vesting_events, [ Types::VestingEventType ], null: true
  end
end
