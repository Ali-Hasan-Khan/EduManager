import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { DemoLoginForm } from "@/components/auth/demo-login-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogIn, PlayCircle } from "lucide-react";

const LoginPage = () => {
  return (
    <Tabs defaultValue="login" className="w-full">
      <div className="top-0">
        <TabsList className="w-full grid grid-cols-2 rounded-full">
          <TabsTrigger
            value="login"
            className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold"
          >
            <LogIn className="h-4 w-4" />
            <span>Account Login</span>
          </TabsTrigger>
          <TabsTrigger
            value="demo"
            className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold"
          >
            <PlayCircle className="h-4 w-4" />
            <span>Try Demo</span>
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="login" className="mt-4">
        <Suspense fallback={<div className="flex justify-center items-center p-8 text-zinc-500">Loading...</div>}>
          <LoginForm />
        </Suspense>
      </TabsContent>

      <TabsContent value="demo" className="mt-4">
        <DemoLoginForm />
      </TabsContent>
    </Tabs>
  );
};

export default LoginPage;
