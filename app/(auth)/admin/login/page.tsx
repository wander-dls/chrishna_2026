import LoginForm from "@/app/admin/components/forms/LoginForm"

import { AUTH_ROUTES } from "@/constants/auth"

export default function LogingPage() {


  return (
    <section>
      <div>
        <LoginForm redirectTo={AUTH_ROUTES.ADMIN_DASHBOARD}/>
      </div>
    </section>
  )
}