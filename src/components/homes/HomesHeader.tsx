import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function HomesHeader() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-white shadow-sm sticky top-0 z-50">
      <Link className="flex items-center justify-center gap-2" href="/homes">
        <Image src="/logo.png" alt="Neighbit Logo" width={32} height={32} />
        <span className="font-bold text-xl">Neighbit <span className="text-primary font-semibold">Homes</span></span>
      </Link>
      <nav className="ml-auto flex items-center gap-4 sm:gap-6">
        <Button asChild variant="ghost">
          <Link href="/homes/sign-in">Sign In</Link>
        </Button>
        <Button asChild>
          <Link href="/homes/dashboard/list-property">List a Property</Link>
        </Button>
      </nav>
    </header>
  )
}
