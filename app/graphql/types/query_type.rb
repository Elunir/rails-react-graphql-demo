# frozen_string_literal: true

module Types
  class QueryType < Types::BaseObject
    field :node, Types::NodeType, null: true, description: "Fetches an object given its ID." do
      argument :id, ID, required: true, description: "ID of the object."
    end

    def node(id:)
      context.schema.object_from_id(id, context)
    end

    field :nodes, [ Types::NodeType, null: true ], null: true, description: "Fetches a list of objects given a list of IDs." do
      argument :ids, [ ID ], required: true, description: "IDs of the objects."
    end

    def nodes(ids:)
      ids.map { |id| context.schema.object_from_id(id, context) }
    end

    # Add root-level fields here.
    # They will be entry points for queries on your schema.

    # TODO: remove me
    field :test_field, String, null: false,
      description: "An example field added by the generator"
    def test_field
      "Hello World!"
    end

    field :company, Types::CompanyType, null: true do
      argument :id, ID, required: true
    end
    def company(id:)
      Company.find_by(id: id)
    end

    field :optionGrants, [ Types::OptionGrantType ], null: false
    def optionGrants
      OptionGrant.all
    end

    field :vestingEvents, [ Types::VestingEventType ], null: false
    def vestingEvents
      VestingEvent.all
    end

    field :kycDocuments, [ Types::KycDocumentType ], null: false
    def kycDocuments
      KycDocument.all
    end

    field :companies, [ Types::CompanyType ], null: false
    def companies
      Company.all
    end

    field :stakeholders, [ Types::StakeholderType ], null: false
    def stakeholders
      Stakeholder.all
    end
  end
end
