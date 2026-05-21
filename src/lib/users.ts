// This file stores all users in an array (in-memory)
// Default users are always available
// New users are added when someone registers
// Note: Registered users will reset when the server restarts (no database)

export interface AppUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

// Default users that are always available
const users: AppUser[] = [
  { id: "1", name: "Admin User", email: "admin@example.com", password: "admin123" },
  { id: "2", name: "John Doe", email: "user@example.com", password: "user123" },
];

// Find a user by email and password (used during login)
export function findUser(email: string, password: string): AppUser | undefined {
  return users.find((u) => u.email === email && u.password === password);
}

// Check if an email is already taken (used during registration)
export function findUserByEmail(email: string): AppUser | undefined {
  return users.find((u) => u.email === email);
}

// Add a new user (used during registration)
export function addUser(name: string, email: string, password: string): AppUser {
  const newUser: AppUser = {
    id: String(users.length + 1),
    name,
    email,
    password,
  };
  users.push(newUser);
  return newUser;
}
