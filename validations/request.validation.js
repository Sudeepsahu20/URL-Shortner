import {  z } from "zod";

export const Reqpostvalidation = z.object({
firstName: z.string().min(2).trim(),
  lastName: z.string().optional(),
email: z.string().email().toLowerCase(),
password: z.string().min(6),

});


export const ReqPostValidationlogin=z.object({
 email: z.string().email().toLowerCase(),
password: z.string().min(6),
})

export const shortenPostBodySchema=z.object({
  url:z.string().url(),
  code:z.string().optional()
})