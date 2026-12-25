const schedule = import.meta.env.VITE_WORKSHOP_SCHEDULE
const checkout = import.meta.env.VITE_CHECKOUT_URL
if (schedule) {
  document.querySelectorAll('[data-schedule]').forEach(node => { node.textContent = schedule })
}

const dialog = document.querySelector('#book-dialog')
for (const button of document.querySelectorAll('[data-book]')) {
  button.addEventListener('click', () => {
    if (schedule && checkout?.startsWith('https://')) {
      location.assign(checkout)
      return
    }
    dialog.showModal()
  })
}
dialog.addEventListener('click', event => {
  if (event.target === dialog || event.target.closest('.close, [data-dismiss]')) dialog.close()
})
