import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { Navbar } from "@/features/shared/components/Navbar";

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card" style={{ maxWidth: 480, margin: "40px auto" }}>
          <h1>Register</h1>
          <RegisterForm />
        </div>
      </div>
    </>
  );
}
