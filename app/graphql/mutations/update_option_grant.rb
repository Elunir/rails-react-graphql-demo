module Mutations
  class UpdateOptionGrant < BaseMutation
    argument :id, ID, required: true
    argument :shares, Integer, required: false
    argument :price_cents, Integer, required: false
    argument :vested_shares, Integer, required: false

    field :option_grant, Types::OptionGrantType, null: true
    field :errors, [ String ], null: false

    def resolve(id:, shares: nil, price_cents: nil, vested_shares: nil)
      option_grant = OptionGrant.find_by(id: id)
      return { option_grant: nil, errors: [ "OptionGrant not found" ] } unless option_grant

      option_grant.shares = shares if shares
      option_grant.price_cents = price_cents if price_cents
      option_grant.vested_shares = vested_shares if vested_shares

      if option_grant.save
        { option_grant: option_grant, errors: [] }
      else
        { option_grant: nil, errors: option_grant.errors.full_messages }
      end
    end
  end
end
