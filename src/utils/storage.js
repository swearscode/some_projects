// Normalize username to avoid case or space mismatches
const normalizeUsername = (username) => {
  return username?.trim().toLowerCase() || null;
};

// Signup a new user by saving their details to localStorage
export const signupUser = (username, details) => {
  const normUser = normalizeUsername(username);
  if (!normUser) return false;
  localStorage.setItem(normUser, JSON.stringify(details));
  return true;
};

// Login an existing user by checking their presence in localStorage
export const loginUser = (username) => {
  const normUser = normalizeUsername(username);
  if (!normUser) return false;

  if (localStorage.getItem(normUser)) {
    localStorage.setItem("currentUser", normUser);
    return true;
  }
  return false;
};

// Logout the current user
export const logoutUser = () => {
  localStorage.removeItem("currentUser");
};

// Get the currently logged-in user
export const getCurrentUser = () => {
  return localStorage.getItem("currentUser");
};

// Fetch stored user details by username
export const getUserData = (username) => {
  const normUser = normalizeUsername(username);
  const userDetails = localStorage.getItem(normUser);
  return userDetails ? JSON.parse(userDetails) : null;
};

// Update existing user data
export const updateUserData = (username, details) => {
  const normUser = normalizeUsername(username);
  if (!normUser) return false;
  localStorage.setItem(normUser, JSON.stringify(details));
  return true;
};

// Delete a user’s data from localStorage
export const deleteUserData = (username) => {
  const normUser = normalizeUsername(username);
  if (!normUser) return false;
  localStorage.removeItem(normUser);
  return true;
};
