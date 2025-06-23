class OptionGrant < ApplicationRecord
  belongs_to :stakeholder
  belongs_to :company
  has_paper_trail
  validates :stakeholder, :company, :shares, :price_cents, presence: true
end
