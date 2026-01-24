// import { hashPassword } from "~/server/modules/bcrypt"
// import prisma from "~/utils/script-prisma"

// export default defineEventHandler(async (e) => {
//     const { email, password } = await readBody(e)
//     const userExist = await prisma.user.findUnique({
//         where: {
//             email: email
//         }
//     })

//     if (userExist)
//         throw createError({
//             statusCode: 400,
//             message: "This email is already ERxist"
//         })

//     const hashPwd = await hashPassword(password)

//     const user = await prisma.user.create({
//         email: email,
//         password: hashPwd
//     })
//     return { message: "User Created Successfuly", user }
// })
