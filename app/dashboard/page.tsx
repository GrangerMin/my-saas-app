'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [role, setRole] = useState<string>('加载中...')
  const router = useRouter()

  useEffect(() => {
    const getUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)

      const { data } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (data) {
        setRole(data.role)
      } else {
        setRole('user')
      }
    }

    getUserData()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (!user) return <div className="p-8 text-center">加载中...</div>

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow-md">
        <div className="flex items-center justify-between border-b pb-4">
          <h1 className="text-2xl font-bold text-gray-800">用户控制台 (User Dashboard)</h1>
          <button
            onClick={handleLogout}
            className="rounded-md bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
          >
            退出登录
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-lg bg-gray-50 p-4 border border-gray-200">
            <p className="text-sm text-gray-500">当前账号邮箱</p>
            <p className="text-lg font-semibold text-gray-800">{user.email}</p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4 border border-gray-200">
            <p className="text-sm text-gray-500">用户权限角色 (Role)</p>
            <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold ${
              role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
            }`}>
              {role === 'admin' ? '超级管理员 (Admin)' : '普通用户 (Standard User)'}
            </span>
          </div>

          <div className="mt-8 rounded-lg bg-blue-50 p-6 border border-blue-100">
            <h3 className="text-lg font-medium text-blue-900">欢迎来到你的 SaaS 平台！</h3>
            <p className="mt-2 text-sm text-blue-700">
              这里是普通用户的主界面，核心业务功能之后都将呈现在这里。
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}