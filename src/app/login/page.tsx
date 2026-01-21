"use client"

import { useActionState } from "react"
import { login } from "@/app/actions/login"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-bold tracking-tight">
            欢迎回来
          </CardTitle>
          <CardDescription className="text-base">
            登录 Vibe Coding 在线培训平台
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                邮箱或手机号
              </Label>
              <Input
                id="email"
                name="email"
                type="text"
                placeholder="请输入邮箱或手机号"
                autoComplete="email"
                required
                className="h-11"
                aria-describedby={state?.errors?.email ? "email-error" : undefined}
              />
              {state?.errors?.email && (
                <p
                  id="email-error"
                  className="text-sm text-destructive font-medium"
                >
                  {state.errors.email[0]}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                密码
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="请输入密码"
                autoComplete="current-password"
                required
                className="h-11"
                aria-describedby={state?.errors?.password ? "password-error" : undefined}
              />
              {state?.errors?.password && (
                <div id="password-error" className="space-y-1">
                  {state.errors.password.map((error) => (
                    <p
                      key={error}
                      className="text-sm text-destructive font-medium"
                    >
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {state?.message && (
              <div
                className={`p-3 rounded-md text-sm ${
                  state.success
                    ? "bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-400 border border-green-200 dark:border-green-800"
                    : "bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-400 border border-red-200 dark:border-red-800"
                }`}
              >
                {state.message}
              </div>
            )}

            <Button
              type="submit"
              disabled={pending}
              className="w-full h-11 text-base font-medium"
            >
              {pending ? "登录中..." : "登录"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Vibe Coding 在线培训 SaaS 平台</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
