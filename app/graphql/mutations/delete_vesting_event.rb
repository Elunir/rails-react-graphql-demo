module Mutations
  class DeleteVestingEvent < BaseMutation
    argument :id, ID, required: true

    field :success, Boolean, null: false
    field :errors, [ String ], null: false

    def resolve(id:)
      vesting_event = VestingEvent.find_by(id: id)
      return { success: false, errors: [ "VestingEvent not found" ] } unless vesting_event
      if vesting_event.destroy
        { success: true, errors: [] }
      else
        { success: false, errors: vesting_event.errors.full_messages }
      end
    end
  end
end
