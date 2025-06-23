module Mutations
  class UpdateCompany < BaseMutation
    argument :id, ID, required: true
    argument :name, String, required: false

    field :company, Types::CompanyType, null: true
    field :errors, [ String ], null: false

    def resolve(id:, name: nil)
      company = Company.find_by(id: id)
      return { company: nil, errors: [ "Company not found" ] } unless company
      company.name = name if name
      if company.save
        { company: company, errors: [] }
      else
        { company: nil, errors: company.errors.full_messages }
      end
    end
  end
end
