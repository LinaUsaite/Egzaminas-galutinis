const AppError = require("../utils/AppError");

function validate(schema) {
  return (req, res, next) => {
    // Kiekviena Zod schema tikisi objekto su body/params/query.
    // Taip tas pats middleware tinka POST body, :id params ir query filtrams.
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const message = result.error.issues[0]?.message || "Validation error";
      return next(new AppError(message, 400));
    }

    // Zod gali pakeisti reikšmes, pvz. email -> lowercase arba id string -> number.
    // Todėl į req įrašome jau sutvarkytus duomenis.
    req.body = result.data.body || req.body;
    req.params = result.data.params || req.params;
    req.query = result.data.query || req.query;

    return next();
  };
}

module.exports = validate;
