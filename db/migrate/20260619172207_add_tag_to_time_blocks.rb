class AddTagToTimeBlocks < ActiveRecord::Migration[8.1]
  def change
    add_reference :time_blocks, :tag, null: true, foreign_key: true
  end
end
