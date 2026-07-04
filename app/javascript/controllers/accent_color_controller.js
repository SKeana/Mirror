import { Controller } from "@hotwired/stimulus"

// Lets the user pick the app's accent color (today highlight etc.).
// The choice is stored in localStorage and re-applied on every load,
// mirroring how dark mode persistence works.
export default class extends Controller {
  connect() {
    const saved = localStorage.getItem("accentColor")
    if (saved) {
      document.documentElement.style.setProperty("--accent", saved)
      this.element.value = saved
    }
  }

  change() {
    const color = this.element.value
    document.documentElement.style.setProperty("--accent", color)
    localStorage.setItem("accentColor", color)
  }
}
