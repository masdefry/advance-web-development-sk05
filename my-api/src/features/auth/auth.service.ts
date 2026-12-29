import { User } from "../../../generated/prisma/client";
import { UserCreateInput } from "../../../generated/prisma/models";
import { prisma } from "../../connection/prisma.connection";
import { Bcrypt } from "../../lib/bcrypt.lib";
import { JSONWebToken } from "../../lib/jwt.lib";

export async function AuthRegisterService({email, password}: UserCreateInput){
    const hashedPassword = await Bcrypt.hashPassword(password); 

    await prisma.user.create({
        data: {
            email, 
            password: hashedPassword
        }
    })
}

export async function AuthLoginService({email, password}: UserCreateInput){
    // Step-01: Validasi apakah email dan password nya sesuai? 
    const user = await prisma.user.findUnique({
        where: {
            email, 
        }
    }); 

    if(!user) throw new Error('Email or password doesnt exist'); 

    const isComparePassword = await Bcrypt.comparePassword(password, user?.password);
    
    if(!isComparePassword) throw new Error('Email or password doesnt exist'); 

    // Step-02: Generate token (jangan generate token yang berisikan data-data sensitif)
    const {password: _password, createdAt, updatedAt, deletedAt, ...userWithoutPassword} = user; 
    
    const token = JSONWebToken.create(userWithoutPassword, {expiresIn: '1h'}); 

    return {
        token, 
        userWithoutPassword
    }
}


// Hash -> One way 
// Encypt & Decrypt -> Two way