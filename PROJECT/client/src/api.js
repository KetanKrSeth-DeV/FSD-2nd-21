async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error || 'Something went wrong. Please try again.');
  return data;
}

const write = (method, path, body) => request(path, {
  method, ...(body === undefined ? {} : { body: JSON.stringify(body) }),
});

export const api = {
  workspace: () => request('/workspace'),
  create: (collection, body) => write('POST', `/${collection}`, body),
  update: (collection, id, body) => write('PATCH', `/${collection}/${encodeURIComponent(id)}`, body),
  remove: (collection, id) => write('DELETE', `/${collection}/${encodeURIComponent(id)}`),
};
