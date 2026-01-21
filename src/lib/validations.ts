import { z } from "zod"

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "请输入邮箱或手机号" })
    .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^1[3-9]\d{9}$/.test(value), {
      message: "请输入有效的邮箱地址或手机号",
    }),
  password: z
    .string()
    .min(6, { message: "密码至少需要6个字符" })
    .max(100, { message: "密码不能超过100个字符" }),
})

export type LoginFormInput = z.infer<typeof loginSchema>
