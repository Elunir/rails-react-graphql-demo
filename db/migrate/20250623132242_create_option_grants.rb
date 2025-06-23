class CreateOptionGrants < ActiveRecord::Migration[8.0]
  def change
    create_table :option_grants do |t|
      t.references :stakeholder, null: false, foreign_key: true
      t.references :company, null: false, foreign_key: true
      t.integer :shares
      t.integer :price_cents
      t.integer :vested_shares, default: 0

      t.timestamps
    end
  end
end
