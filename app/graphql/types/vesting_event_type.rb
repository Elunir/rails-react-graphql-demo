module Types
  class VestingEventType < Types::BaseObject
    field :id, ID, null: false
    field :vested_on, GraphQL::Types::ISO8601Date, null: false
    field :shares, Integer, null: false
    field :option_grant, Types::OptionGrantType, null: false
  end
end
