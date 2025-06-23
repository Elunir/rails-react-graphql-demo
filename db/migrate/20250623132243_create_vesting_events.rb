class CreateVestingEvents < ActiveRecord::Migration[8.0]
  def change
    create_table :vesting_events do |t|
      t.references :option_grant, null: false, foreign_key: true
      t.date :vested_on
      t.integer :shares

      t.timestamps
    end
  end
end
