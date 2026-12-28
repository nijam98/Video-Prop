// Errors carry a message key so they can be shown in the user's dialect.
class HttpError extends Error {
  constructor(status, key, vars) {
    super(key);
    this.status = status;
    this.key = key;
    this.vars = vars;
  }
}

// A platform (TikTok, Threads, Facebook) refused something or could not be reached.
// key: message for the user. detail: the platform's own words.
// retryable: nothing was published and trying again later may work.
class SocialError extends Error {
  constructor(key, detail, { retryable = false, status } = {}) {
    super(detail || key);
    this.key = key;
    this.detail = detail || null;
    this.retryable = retryable;
    this.status = status;
  }
}

module.exports = { HttpError, SocialError };
