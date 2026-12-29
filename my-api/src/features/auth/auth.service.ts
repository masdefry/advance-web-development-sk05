import { User } from "../../../generated/prisma/client";
import { UserCreateInput } from "../../../generated/prisma/models";
import { prisma } from "../../connection/prisma.connection";
import { Bcrypt } from "../../lib/bcrypt.lib";

export async function AuthRegisterService({email, password}: UserCreateInput){
    const hashedPassword = await Bcrypt.hashPassword(password); 

    await prisma.user.create({
        data: {
            email, 
            password: hashedPassword
        }
    })
}


// Hash -> One way 
// Encypt & Decrypt -> Two way