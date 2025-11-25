import z from "zod"
 
 export const User = z.object( {
    id: z.string().min(1),
    username: z.string().min(1),
    email: z.string(),
    name: z.string(),
    age: z.number().int().nullable(),
  });
export type User = z.infer<typeof User>;