class Stakeholder < ApplicationRecord
  belongs_to :company
  validates :name, :email, :company, presence: true
end
