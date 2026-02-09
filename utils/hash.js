import crypto from "crypto";

export const hashSaltPassword=(password,userSalt=undefined)=>{
      const salt = userSalt ?? crypto.randomBytes(16).toString("hex");
        const hashedPassword = crypto
          .createHmac("sha256", salt)
          .update(password)
          .digest("hex");
          return {salt,password:hashedPassword};
}