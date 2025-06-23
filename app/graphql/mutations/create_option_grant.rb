module Mutations
  class CreateOptionGrant < BaseMutation
    argument :stakeholder_id, ID, required: true
    argument :company_id, ID, required: true
    argument :shares, Integer, required: true
    argument :price_cents, Integer, required: true
    argument :vested_shares, Integer, required: false, default_value: 0

    field :option_grant, Types::OptionGrantType, null: true
    field :errors, [ String ], null: false

    def resolve(stakeholder_id:, company_id:, shares:, price_cents:, vested_shares: 0)
      option_grant = OptionGrant.new(
        stakeholder_id: stakeholder_id,
        company_id: company_id,
        shares: shares,
        price_cents: price_cents,
        vested_shares: vested_shares
      )
      if option_grant.save
        { option_grant: option_grant, errors: [] }
      else
        { option_grant: nil, errors: option_grant.errors.full_messages }
      end
    end
  end
end
