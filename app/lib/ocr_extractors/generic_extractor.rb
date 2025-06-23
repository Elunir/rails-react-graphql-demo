# app/lib/ocr_extractors/generic_extractor.rb
module OcrExtractors
    class GenericExtractor < Base
      DATE_RGX  = %r{(\d{2}[\/\-]\d{2}[\/\-]\d{2,4})}
      MONEY_RGX = /([₹$€]\s?\d[\d,]*(?:\.\d{2})?)/
  
      def call
        {
          vendor:     vendor,
          invoice_no: grab(/invoice\s*(?:no\.?|#)\s*[:\-]?\s*([A-Z0-9\-]+)/i),
          date:       parse_date,
          total:      money(:total) || money(:amount) || money(:balance),
          line_items: line_items
        }
      end
  
      private
  
      def vendor
        # first non-empty line often holds the merchant name
        text.lines.map(&:strip).reject(&:blank?).first
      end
  
      def parse_date
        Date.parse(grab(DATE_RGX)) rescue nil
      end
  
      def money(keyword)
        grab(/#{keyword}\s*[:\-]?\s*#{MONEY_RGX}/i)
      end
  
      def line_items
        text.scan(/(\d+)\s*x?\s+(.+?)\s+#{MONEY_RGX}/i).map do |qty, desc, price|
          { quantity: qty.to_i, description: desc.strip, price: price_to_f(price) }
        end
      end
  
      def price_to_f(str)
        str.gsub(/[^\d\.]/, "").to_f
      end
    end
  end
  