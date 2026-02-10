import db from '../db/index.js'
import {UsersTable} from '../models/user.model.js'
import {hashSaltPassword} from '../utils/hash.js'
 import { eq } from 'drizzle-orm';


export async function getUserByEmail(email) {
      const [existingUser] = await db
           .select({ id: UsersTable.id ,
            firstName:UsersTable.firstName,
            lastName:UsersTable.lastName,
            email:UsersTable.email,
            salt:UsersTable.salt,
            password:UsersTable.password,
           })
           .from(UsersTable)
           .where(eq(UsersTable.email, email));
           return existingUser;
}

export async function createNewUser(firstName,lastName,email,password) {
    const {salt,password:hashedPassword}=hashSaltPassword(password);
     const [user] = await db
      .insert(UsersTable)
      .values({
         firstName,
         lastName,
        email,
        password: hashedPassword,
        salt,
      })
      .returning({ id: UsersTable.id });

      return user;
}

