class CreateKycDocuments < ActiveRecord::Migration[8.0]
  def change
    create_table :kyc_documents do |t|
      t.references :stakeholder, null: false, foreign_key: true
      t.string :doc_type
      t.string :status, default: "pending"
      t.jsonb :metadata, default: {}

      t.timestamps
    end
  end
end
