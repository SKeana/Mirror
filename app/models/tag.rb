class Tag < ApplicationRecord
  has_many :time_blocks, dependent: :nullify

  validates :name,  presence: true, uniqueness: { case_sensitive: false }
  validates :color, presence: true

  def self.find_or_create_by_name(name, default_color: "#6b7280")
    return nil if name.blank?
    where("LOWER(name) = ?", name.downcase.strip).first ||
      create!(name: name.strip, color: default_color)
  end
end
