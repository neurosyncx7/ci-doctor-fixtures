class SearchSession {
  constructor() {
    this.latestResult = null;
    this.searchVersion = 0;
  }

  async search(query, fetchResults) {
    const version = ++this.searchVersion;
    const result = await fetchResults(query);

    if (version === this.searchVersion) {
      this.latestResult = result;
    }

    return result;
  }
}

module.exports = { SearchSession };
