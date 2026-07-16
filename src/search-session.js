class SearchSession {
  constructor() {
    this.latestResult = null;
    this.latestRequestId = 0;
  }

  async search(query, fetchResults) {
    const requestId = ++this.latestRequestId;
    const result = await fetchResults(query);
    if (requestId === this.latestRequestId) {
      this.latestResult = result;
    }
    return result;
  }
}

module.exports = { SearchSession };

