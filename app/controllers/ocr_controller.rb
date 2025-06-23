# app/controllers/ocr_controller.rb
class OcrController < ApplicationController
  skip_before_action :verify_authenticity_token

  def extract
    file      = params.require(:file)
    doc_type  = (params[:doc_type] || "generic").to_sym

    # File type/size validation (same as model)
    allowed_types = %w[image/jpeg image/png application/pdf]
    max_size = 5.megabytes
    unless allowed_types.include?(file.content_type)
      return render json: { error: "File must be a PDF, JPG, or PNG" }, status: :unprocessable_entity
    end
    if file.size > max_size
      return render json: { error: "File must be less than 5MB" }, status: :unprocessable_entity
    end

    raw_text  = RTesseract.new(file.path).to_s
    extractor = OcrExtractors.fetch(doc_type).new(raw_text)
    payload   = extractor.call

    render json: { raw_text: raw_text, data: payload }
  rescue OcrExtractors::UnknownTypeError => e
    render json: { error: e.message }, status: :unprocessable_entity
  end
end
