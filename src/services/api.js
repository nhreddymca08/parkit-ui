const BASE_URL = ""; // use relative path so Next.js rewrites/proxy handle backend

function getAuthHeader(puser) {
  const email = puser && puser.email ? puser.email : sessionStorage.getItem("email");
  const password = puser && puser.password ? puser.password : sessionStorage.getItem("password");

  if (!email || !password) return {};

  const encoded = btoa(`${email}:${password}`);
  return {
    Authorization: `Basic ${encoded}`,
  };
}

export async function apiRequest(endpoint, options = {}) {
  const { headers: optionHeaders, puser, ...restOptions } = options;

  const headers = {
    "Content-Type": "application/json",
    ...getAuthHeader(puser),
    ...(optionHeaders || {}),
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...restOptions,
    headers,
  });

  if (response.status === 401) {
    logoutClient();
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}

export function logoutClient() {
  sessionStorage.clear();
  window.location.href = "/login";
}