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
        <div>
            <header className="flex items-center justify-center order-b p-4">
                <form action={logout}>
                    <Button type="submit" variant="default">Sign Out</Button>
                </form>
            </header>
            <main>
                {children}
            </main>
        </div>
    )
}