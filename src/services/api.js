export const setAuthToken = (token) => {
  // no backend, token stored in localStorage
  if (token) localStorage.setItem("token", token);
  else localStorage.removeItem("token");
};

export default {};
