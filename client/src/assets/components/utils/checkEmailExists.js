
// Checks if email exists by calling backend API
export const checkEmailExists = async (email) => {
  try {
    const res = await fetch("http://localhost:8500/api/auth/check-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    return data.exists;
  } catch (error) {
    return false;
  }
};
