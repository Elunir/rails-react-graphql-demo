require 'active_record/enum'

class KycDocument < ApplicationRecord
  belongs_to :stakeholder
  STATUSES = %w[pending approved rejected].freeze
  validates :status, inclusion: { in: STATUSES }
  has_paper_trail
  validates :stakeholder, :doc_type, :status, :metadata, presence: true
  has_one_attached :file

  ALLOWED_DOC_TYPES = %w[
    pan_card aadhaar_front aadhaar_back passport drivers_license voter_id address_proof
    incorporation_certificate company_pan board_resolution directors_list gst_certificate moa_aoa
  ].freeze

  ALLOWED_FILE_TYPES = %w[image/jpeg image/png application/pdf].freeze
  MAX_FILE_SIZE = 5.megabytes

  validates :doc_type, inclusion: { in: ALLOWED_DOC_TYPES }
  validate :acceptable_file

  def acceptable_file
    return unless file.attached?
    unless ALLOWED_FILE_TYPES.include?(file.content_type)
      errors.add(:file, "must be a PDF, JPG, or PNG")
    end
    if file.byte_size > MAX_FILE_SIZE
      errors.add(:file, "must be less than 5MB")
    end
  end
end
