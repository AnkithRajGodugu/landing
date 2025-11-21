import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Hexagon } from "lucide-react";

export function Navbar() {
  return (
    <nav className="w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Hexagon className="h-5 w-5 fill-current" />
          </div>
          <span className="text-lg font-bold">Logo</span>
        </div>
        <div className="hidden gap-6 md:flex">
          <Link className="text-sm font-medium hover:text-primary" href="#">
            Home
          </Link>
          <Link className="text-sm font-medium text-muted-foreground hover:text-primary" href="#">
            Discover
          </Link>
          <Link className="text-sm font-medium text-muted-foreground hover:text-primary" href="#">
            Resources
          </Link>
          <Link className="text-sm font-medium text-muted-foreground hover:text-primary" href="#">
            Marketplace
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Button className="rounded-full px-6">Get Started →</Button>
        </div>
      </div>
    </nav>
  );
}
