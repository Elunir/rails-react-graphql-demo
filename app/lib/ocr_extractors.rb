# app/lib/ocr_extractors.rb
module OcrExtractors
    class UnknownTypeError < StandardError; end
  
    def self.fetch(type)
      const_get("#{type.to_s.camelize}Extractor")
    rescue NameError
      raise UnknownTypeError, "Unsupported document type: #{type}"
    end
  
    # Shared helpers
    class Base
      attr_reader :text
  
      def initialize(text)
        @text = text
      end
  
      def call
        raise NotImplementedError
      end
  
      private
  
      # Fast regex helper (returns first capture group or nil)
      def grab(regex, idx = 1)
        text[regex, idx]
      end
    end
  end
  