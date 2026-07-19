class SearchSession {
  constructor() {
    this.latestResult = null;
    this.requestId = 0;
  }

  async search(query, fetchResults) {
    const requestId = ++this.requestId;
    const result = await fetchResults(query);

    if (requestId === this.requestId) {
      this.latestResult = result;
    }

    return result;
  }
}

module.exports = { SearchSession };
