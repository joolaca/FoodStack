import { LoginForm } from "@/features/auth/components/LoginForm";
import { Navbar } from "@/features/shared/components/Navbar";

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card" style={{ maxWidth: 480, margin: "40px auto" }}>
          <h1>Login</h1>
          <p className="small">Login with your existing user.</p>
          <LoginForm />
        </div>
      </div>
    </>
  );
}
