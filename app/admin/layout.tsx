export const instant = false

import type { ReactNode } from "react"
import { logout } from "../(auth)/admin/actions/actions"
import { Button } from "@/components/ui/button"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"


export default async function AdminLayout({ children, }: { children: ReactNode }){

    const session = await auth()

    if(!session?.user) redirect("/admin/login/")
    if(session.user.role !== "ADMIN") redirect("/client")

    

    return (
        <div className="min-h-screen">
            <header className="mx-auto flex w-full max-w-7xl justify-end px-6 pt-6 md:px-8">
                <form action={logout}>
                    <Button type="submit" variant="outline" size="sm">Sign Out</Button>
                </form>
            </header>
            <main>
                {children}
            </main>
        </div>
    )
}