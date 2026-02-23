export const findOne = async ({
  model = "",
  select = "",
  filter = {},
  options = {},
} = {}) => {
  const doc = model.findOne(filter).select(select);
  // if (options.lean) {
  //   doc.lean()
  // }
  // if (options.populate) {
  //   doc.populate()
  // }

  return await doc.exec();
};

export const create = async ({
  model = "",
  data = [{}],
  options = { validateBeforeSave: true },
} = {}) => {
  const docs = Array.isArray(data) ? data : [data];

  return await model.create(docs, options);
};
