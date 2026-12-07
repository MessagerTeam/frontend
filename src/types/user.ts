
type generateTypeUser<T> = {
    "userId": string,
    "username": string,
    "displayName": string,
    "avatarUrl": string | null,
    "email": string
}

export type UserSummary = generateTypeUser<{}>

export type UserProfile = generateTypeUser<{
  "bio": string | null,
  "createdAt": string,
}>

export type UserMe = generateTypeUser<{
   email: string,
   bio: string,
   createdAt: string,
}>