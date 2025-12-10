import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";

export default function LoginPage(){
  return (
    <>
      <Navbar />
      <div className="max-w-md mx-auto mt-12">
        <LoginModal onClose={() => window.location.href = '/'} onLogin={() => window.location.href = '/products'} />
      </div>
    </>
  );
}
