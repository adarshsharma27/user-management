import { User } from "../../../models/User";
import { NextResponse } from "next/server";
import { dbConnect } from "../../../lib/dbConnect";
export async function GET(req) {
  try {
    await dbConnect();
    const Users = await User.find();
    return NextResponse.json(
      { success: true, message: "Users fetched successfully", data: Users },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch users",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
export async function POST(req) {
  try {
    const requestBody = await req.json();
    console.log(requestBody);
    const { name, email, role, status } = await requestBody;
    if (!name || !email || !role || !status) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 },
      );
    }
    await dbConnect();
    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "User with this email already exists" },
        { status: 409 },
      );
    }
    const user = await User.create({ name, email, role, status });
    if (user) {
      return NextResponse.json(
        { success: true, message: "User created successfully", data: user },
        { status: 201 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create user",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
