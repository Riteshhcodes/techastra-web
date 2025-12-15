import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/icons/Logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LoginPage() {
  const loginImages = PlaceHolderImages.filter(img => img.id.startsWith('login-image'));

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
                <Logo className="h-10 w-10" />
                <h1 className="text-3xl font-bold tracking-tight text-primary">TechAstra</h1>
            </div>
            <p className="text-balance text-muted-foreground">
              Enter your email below to login to your account
            </p>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="/forgot-password"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot your password?
                </Link>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full" asChild>
              <Link href="/dashboard">Login</Link>
            </Button>
            <Button variant="outline" className="w-full">
              Login with Google
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="#" className="underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        <div className="grid grid-cols-2 gap-4 p-8 h-full">
            <div className="col-span-2">
                <Image
                    src={loginImages.find(img => img.id === 'login-image-2')?.imageUrl || ''}
                    alt="Truck driver using app"
                    width={600}
                    height={400}
                    className="rounded-lg object-cover w-full h-full"
                    data-ai-hint="driver using app"
                />
            </div>
            <div>
                 <Image
                    src={loginImages.find(img => img.id === 'login-image-1')?.imageUrl || ''}
                    alt="Happy Indian truck driver"
                    width={600}
                    height={800}
                    className="rounded-lg object-cover w-full h-full"
                    data-ai-hint="happy indian driver"
                />
            </div>
            <div>
                <Image
                    src={loginImages.find(img => img.id === 'login-image-3')?.imageUrl || ''}
                    alt="Loading truck"
                    width={600}
                    height={800}
                    className="rounded-lg object-cover w-full h-full"
                    data-ai-hint="loading truck"
                />
            </div>
        </div>
      </div>
    </div>
  );
}
