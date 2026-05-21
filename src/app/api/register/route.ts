import { NextResponse } from "next/server";
import { findUserByEmail, addUser } from "@/lib/users";

// POST /api/register - Register a new user
export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = await request.json() as {
      name?: string;
      email?: string;
      password?: string;
    };

    const { name, email, password } = body;

    // Check if all fields are provided
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    // Check if password is at least 4 characters
    if (password.length < 4) {
      return NextResponse.json(
        { message: "Password must be at least 4 characters" },
        { status: 400 }
      );
    }

    // Check if email is already registered
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { message: "This email is already registered" },
        { status: 409 }
      );
    }

    // Add the new user
    const newUser = addUser(name, email, password);

    return NextResponse.json(
      { message: "Registration successful! You can now login.", userId: newUser.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
