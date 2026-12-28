// An error returned by the company that makes the videos (Replicate or Meta).
class ProviderError extends Error {
  constructor(provider, message, status, code) {
    super(message);
    this.provider = provider; // name shown to the user
    this.status = status;
    this.code = code;
  }
}

module.exports = { ProviderError };
