// Simple search algorithm for user data
export function searchUsers(users, query) {
  if (!query) return [];
  const lowerQuery = query.toLowerCase();
  return users.filter(user =>
    user.name.toLowerCase().includes(lowerQuery) ||
    user.email.toLowerCase().includes(lowerQuery)
  );
}
