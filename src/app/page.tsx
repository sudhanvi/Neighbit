import { Header } from "@/components/landing/Header";
import { Button } from "@/components/ui/button";
import { Megaphone, ShoppingCart, ShieldCheck, Wrench, Building, Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Your Community, Connected.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Neighbit is the all-in-one platform for modern housing societies. Manage complaints, discover local services, and enhance security, all in one place.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/sign-up">Get Started for Free</Link>
                  </Button>
                </div>
              </div>
              <Image
                src="/pic.png"
                width="600"
                height="400"
                alt="Neighbit App Screenshot"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 space-y-12">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything Your Society Needs</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From daily needs to security, Neighbit simplifies community living.
                </p>
              </div>
            </div>
            <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
              <div className="grid gap-1">
                <div className="flex items-center gap-2"><Megaphone className="h-6 w-6 text-primary" /><h3 className="text-lg font-bold">Notice Board</h3></div>
                <p className="text-sm text-muted-foreground">Keep all residents informed with digital notices and announcements.</p>
              </div>
              <div className="grid gap-1">
                 <div className="flex items-center gap-2"><Wrench className="h-6 w-6 text-primary" /><h3 className="text-lg font-bold">Complaint Management</h3></div>
                <p className="text-sm text-muted-foreground">Log and track maintenance issues with our AI-powered categorization system.</p>
              </div>
              <div className="grid gap-1">
                 <div className="flex items-center gap-2"><ShoppingCart className="h-6 w-6 text-primary" /><h3 className="text-lg font-bold">Local Marketplace</h3></div>
                <p className="text-sm text-muted-foreground">Discover and order from verified local vendors and service providers.</p>
              </div>
              <div className="grid gap-1">
                 <div className="flex items-center gap-2"><ShieldCheck className="h-6 w-6 text-primary" /><h3 className="text-lg font-bold">Visitor Security</h3></div>
                <p className="text-sm text-muted-foreground">Digital gatekeeping with live visitor logs and resident approval notifications.</p>
              </div>
              <div className="grid gap-1">
                 <div className="flex items-center gap-2"><Building className="h-6 w-6 text-primary" /><h3 className="text-lg font-bold">Property Listings</h3></div>
                <p className="text-sm text-muted-foreground">Find, rent, or sell properties within your community with Neighbit Homes.</p>
              </div>
               <div className="grid gap-1">
                 <div className="flex items-center gap-2"><Users className="h-6 w-6 text-primary" /><h3 className="text-lg font-bold">Community Directory</h3></div>
                <p className="text-sm text-muted-foreground">A secure directory of all residents, owners, and society committee members.</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
            <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
                <div className="space-y-3">
                    <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                        Ready to Transform Your Community?
                    </h2>
                    <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Join hundreds of societies simplifying their management with Neighbit.
                    </p>
                </div>
                <Button asChild className="mx-auto" size="lg">
                    <Link href="/sign-up">
                        Get Started for Free
                    </Link>
                </Button>
            </div>
        </section>

      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2025 Neighbit Inc. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
