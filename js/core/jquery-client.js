function getJQuery() {
  const jquery = window.jQuery || window.$;

  if (!jquery) {
    throw new Error("jQuery is required before using the Clock API client.");
  }

  return jquery;
}

function normalizeError(jqXHR, textStatus, errorThrown) {
  const responseJSON = jqXHR?.responseJSON;
  const responseText = jqXHR?.responseText;

  return {
    status: jqXHR?.status || 0,
    statusText: jqXHR?.statusText || textStatus || "error",
    message:
      responseJSON?.error ||
      errorThrown ||
      responseText ||
      "Request failed.",
    body: responseJSON || responseText || null,
  };
}

export function ajaxRequest(options) {
  const $ = getJQuery();

  return new Promise((resolve, reject) => {
    $.ajax({
      ...options,
      success(data, _textStatus, jqXHR) {
        resolve({
          data,
          status: jqXHR.status,
          headers: jqXHR.getAllResponseHeaders(),
        });
      },
      error(jqXHR, textStatus, errorThrown) {
        reject(normalizeError(jqXHR, textStatus, errorThrown));
      },
    });
  });
}
