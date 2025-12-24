import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "lucide-react";
import { useState } from "react";
import { useSignInWithPassword } from "@/hooks/mutation/use-sign-in-with-password";
import gitHubLogo from "@/assets/github-mark.svg"
import { useSignInWithOAuth } from "@/hooks/mutation/use-sign-in-with-oauth";
import { toast } from "sonner";
import { generateErrorMessage } from "@/lib/error";

export default function SignInPage(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {mutate: signInWithPassword, isPending: isSignInWithPasswordPending} = useSignInWithPassword({
    onError: (error) => {
      const message = generateErrorMessage(error);
      toast.error(message, {
        position: "top-center",
      });
      setPassword("");
    }
  });
  const {mutate: signInWithOAuth, isPending: isSignInWithOAuthPending } = useSignInWithOAuth({
    onError: (error) => {
      const message = generateErrorMessage(error);
      toast.error(message, {
        position: "top-center",
      });
    },
  });

  const handleSignInClick = () => {
    if(email.trim() === "") return;
    if(password.trim() === "") return;

    signInWithPassword({
        email,
        password,
    });
  }

  const handleSignInWithOAuthClick = () => {
    signInWithOAuth("github");
  }

  const isSignInPending = isSignInWithPasswordPending || isSignInWithOAuthPending;

    return(
      <div className="flex flex-col gap-8">
        <div className="text-xl font-bold">로그인</div>
        <div className="flex flex-col gap-2">
          <Input disabled={isSignInPending} value={email} onChange={(e) => setEmail(e.target.value)} className="py-6" type="email" placeholder="example@gmail.com" />
          <Input disabled={isSignInPending} value={password} onChange={(e) => setPassword(e.target.value)} className="py-6" type="password" placeholder="password" />
        </div>
        <div className="flex flex-col gap-2">
          <Button disabled={isSignInPending} className="w-full" onClick={handleSignInClick}>로그인</Button>
          <Button className="w-full" variant={'outline'} onClick={handleSignInWithOAuthClick}>
            <img src={gitHubLogo} className="w-4 h-4" alt="" />
            GITHUB 계정으로 로그인
          </Button>
        </div>
        <div>
          <Link className="text-muted-foreground hover:underline" to={"/sign-up"}>계정이 없다면? 회원가입</Link>
        </div>
      </div>
    )
}