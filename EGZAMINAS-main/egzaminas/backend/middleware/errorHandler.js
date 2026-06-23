function errorHandler(err, req, res, next) {
  // Express error middleware turi turėti 4 argumentus: err, req, res, next.
  // Net jei next nenaudojame, be jo Express šios funkcijos nelaikys error handleriu.
  void next;

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    message: err.message || "Server error",
  });
}

module.exports = errorHandler;
