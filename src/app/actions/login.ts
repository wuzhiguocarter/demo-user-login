"use server"

import { loginSchema } from "@/lib/validations"
import type { LoginFormState } from "@/types/auth"

export async function login(
  _prevState: LoginFormState | undefined,
  formData: FormData
): Promise<LoginFormState> {
  // 1. 验证表单数据
  const validatedFields = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })

  // 2. 如果验证失败,返回错误
  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors
    return {
      errors: {
        email: fieldErrors.email as string[] | undefined,
        password: fieldErrors.password as string[] | undefined,
      },
      message: "登录失败,请检查输入信息",
    }
  }

  const { email, password } = validatedFields.data

  // 3. 模拟用户验证(实际项目中应该连接数据库或认证服务)
  // 演示用:允许任何符合格式的邮箱和密码登录
  // 在实际项目中,这里应该连接数据库验证用户
  try {
    // 模拟API延迟
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // 模拟验证逻辑
    if (email && password.length >= 6) {
      // 登录成功
      // 在实际项目中,这里应该:
      // 1. 创建会话或生成JWT token
      // 2. 设置cookie
      // 3. 重定向到仪表板

      return {
        success: true,
        message: "登录成功!正在跳转...",
      }
    }

    // 登录失败
    return {
      message: "邮箱或密码错误",
    }
  } catch (error) {
    return {
      message: "登录过程中出现错误,请稍后重试",
    }
  }
}
