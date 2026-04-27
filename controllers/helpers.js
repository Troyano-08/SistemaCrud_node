function buildFormData(body, fields) {
  return fields.reduce((acc, field) => {
    acc[field] = body[field] || '';
    return acc;
  }, {});
}

function isMissing(value) {
  return value === undefined || value === null || String(value).trim() === '';
}

module.exports = { buildFormData, isMissing };
