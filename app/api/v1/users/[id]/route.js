import { NextResponse } from "next/server";
import { dbConnect } from "../../../../lib/dbConnect";
import { User } from "../../../../models/User";
export async function GET(req, { params }) {
  try {
    const { id } = await params;
    await dbConnect();
    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    } else {
      return NextResponse.json(
        { success: true, message: "User fetched successfully", data: user },
        { status: 200 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error },
      { status: 500 },
    );
  }
}
export async function DELETE(req, { params }) {
  const { id } = await params;
  try {
    await dbConnect();
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    } else {
      return NextResponse.json(
        { success: true, message: "User deleted successfully", data: user },
        { status: 200 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error },
      { status: 500 },
    );
  }
}
export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const requestBody = await req.json();
    await dbConnect();
    if (
      !requestBody.name ||
      !requestBody.email ||
      !requestBody.role ||
      !requestBody.status
    ) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 },
      );
    }
    const updatedUser = await User.findByIdAndUpdate(id, requestBody, {
      new: true,
      runValidators: true,
    });
    if (!updatedUser) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 500 },
      );
    }
    return NextResponse.json(
      {
        success: true,
        message: "User updated successfully",
        data: updatedUser,
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error },
      { status: 500 },
    );
  }
}
