import { Controller } from "@hotwired/stimulus"

// When the tag input matches an existing tag name, prefill the
// color field with that tag's color. Typing a new name leaves the
// color field alone so it can become the new tag's color.
export default class extends Controller {
  static targets = ["color"]
  static values  = { map: Object }

  sync(event) {
    const name = event.target.value.trim().toLowerCase()
    if (!name) return
    const match = Object.entries(this.mapValue)
      .find(([n]) => n.toLowerCase() === name)
    if (match && this.hasColorTarget) {
      this.colorTarget.value = match[1]
    }
  }
}
