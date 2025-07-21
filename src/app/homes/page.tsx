import { HomesHeader } from "@/components/homes/HomesHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Link from "next/link";

export default function HomesLandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <HomesHeader />
      <main className="flex-1">
        <section className="relative w-full h-[60vh] flex items-center justify-center">
          <img
            src="https://placehold.co/1200x600?text=Beautiful+Apartment"
            alt="Hero background"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
          <div className="absolute inset-0 bg-black/50 z-10" />
          <div className="container px-4 md:px-6 z-20 text-center text-white">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Find Your Next Home
              </h1>
              <p className="max-w-[700px] mx-auto md:text-xl">
                The easiest way to find, rent, or sell properties in your community and beyond.
              </p>
              <div className="w-full max-w-2xl mx-auto p-4 bg-white/20 backdrop-blur-sm rounded-lg">
                <div className="flex items-center gap-2 bg-white rounded-md p-2">
                  <Search className="text-gray-500" />
                  <Input
                    className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-black"
                    placeholder="Search by city, society, or pincode..."
                  />
                  <Button size="lg">Search</Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
