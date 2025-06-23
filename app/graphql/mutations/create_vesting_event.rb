module Mutations
  class CreateVestingEvent < BaseMutation
    argument :option_grant_id, ID, required: true
    argument :vested_on, GraphQL::Types::ISO8601Date, required: true
    argument :shares, Integer, required: true

    field :vesting_event, Types::VestingEventType, null: true
    field :errors, [ String ], null: false

    def resolve(option_grant_id:, vested_on:, shares:)
      vesting_event = VestingEvent.new(
        option_grant_id: option_grant_id,
        vested_on: vested_on,
        shares: shares
      )
      if vesting_event.save
        { vesting_event: vesting_event, errors: [] }
      else
        { vesting_event: nil, errors: vesting_event.errors.full_messages }
      end
    end
  end
end
