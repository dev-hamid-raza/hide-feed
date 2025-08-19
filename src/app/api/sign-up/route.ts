import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/user.model";
import bcrypt from "bcryptjs";

import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";

export async function POST(request:Request) {
    await dbConnect()
    try {

    } catch (error) {
        console.error('Error registering user ', error)
        return Response.json(
            {
                success: false,
                message: "Unable to register this user"
            },
            {
                status: 500
            }
        )
    }
}