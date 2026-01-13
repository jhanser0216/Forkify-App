class SearchView {
  #parentEl = document.querySelector('.search');

  getQuery() {
    const query = this.#parentEl.querySelector('.search__field').value;
    this.#clearInput();

    return query;
  }

  #clearInput() {
    this.#parentEl.querySelector('.search__field').value = '';
  }

  addHandlerSearch(hadler) {
    this.#parentEl.addEventListener('submit', function (e) {
      e.preventDefault();
      hadler();
    });
  }
}

export default new SearchView();
