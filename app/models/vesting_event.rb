class VestingEvent < ApplicationRecord
  belongs_to :option_grant
  has_paper_trail
  validates :option_grant, :vested_on, :shares, presence: true
end
