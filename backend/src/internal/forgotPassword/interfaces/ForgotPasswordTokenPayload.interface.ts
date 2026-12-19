interface ForgotPasswordTokenPayload {
  email: string
  userId: string
  recordId: string
  exp: number //Used to avoid receiving an "expired" exception from the jwt class
}

export default ForgotPasswordTokenPayload;