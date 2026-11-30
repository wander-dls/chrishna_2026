import  LoginForm  from "@/components/forms/LoginForm"

export const instant = false

function HomePage() {
  return (
    <div>
      <LoginForm redirectTo="/admin/login/"/>
    </div>
  )
}
export default HomePage