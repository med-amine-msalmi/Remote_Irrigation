export const validate =
  ({ body, params, query }) =>
  (req, res, next) => {
    req.valid = {};
    if (body) req.valid.body = body.parse(req.body);
    if (params) req.valid.params = params.parse(req.params);
    if (query) req.valid.query = query.parse(req.query);
    next();
  };
