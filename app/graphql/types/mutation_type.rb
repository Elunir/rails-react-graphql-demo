# frozen_string_literal: true

module Types
  class MutationType < Types::BaseObject
    # TODO: remove me
    field :test_field, String, null: false,
      description: "An example field added by the generator"
    def test_field
      "Hello World"
    end

    field :create_option_grant, mutation: Mutations::CreateOptionGrant
    field :update_option_grant, mutation: Mutations::UpdateOptionGrant
    field :approve_kyc, mutation: Mutations::ApproveKyc
    field :create_vesting_event, mutation: Mutations::CreateVestingEvent

    field :create_company, mutation: Mutations::CreateCompany
    field :update_company, mutation: Mutations::UpdateCompany
    field :delete_company, mutation: Mutations::DeleteCompany

    field :create_stakeholder, mutation: Mutations::CreateStakeholder
    field :update_stakeholder, mutation: Mutations::UpdateStakeholder
    field :delete_stakeholder, mutation: Mutations::DeleteStakeholder

    field :delete_option_grant, mutation: Mutations::DeleteOptionGrant

    field :delete_vesting_event, mutation: Mutations::DeleteVestingEvent

    field :create_kyc_document, mutation: Mutations::CreateKycDocument
    field :update_kyc_document, mutation: Mutations::UpdateKycDocument
    field :delete_kyc_document, mutation: Mutations::DeleteKycDocument
  end
end
