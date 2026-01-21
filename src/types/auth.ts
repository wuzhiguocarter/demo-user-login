export interface LoginFormState {
  errors?: {
    email?: string[]
    password?: string[]
  }
  message?: string
  success?: boolean
}

export interface LoginFormData {
  email: string
  password: string
}
