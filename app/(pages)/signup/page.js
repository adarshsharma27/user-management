import { SignUp } from "@clerk/nextjs";
import PublicNav from "../../../components/PublicNav";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f5] dark:bg-zinc-950">
      <PublicNav />
      <div className="px-4 py-10">
        <div className="grid place-items-center">
          <SignUp
            routing="path"
            path="/signup"
            signInUrl="/login"
            fallbackRedirectUrl="/users"
          />
        </div>
      </div>
    </main>
  );
}
