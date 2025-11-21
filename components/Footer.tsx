import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-[#0a2540] text-white px-4 py-12 md:px-6 lg:py-16">
            <div className="container grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-4">
                    <h3 className="text-lg font-bold">Revolutionary independent filmmaking by connecting creative professionals worldwide.</h3>
                    <div className="flex gap-4">
                        <Instagram className="h-5 w-5" />
                        <Twitter className="h-5 w-5" />
                        <Linkedin className="h-5 w-5" />
                        <Github className="h-5 w-5" />
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="font-bold">Platform</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li><Link href="#">Discover</Link></li>
                        <li><Link href="#">Projects</Link></li>
                        <li><Link href="#">Talent</Link></li>
                        <li><Link href="#">Resources</Link></li>
                        <li><Link href="#">Blog</Link></li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h4 className="font-bold">Support</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li><Link href="#">Help Center</Link></li>
                        <li><Link href="#">FAQ</Link></li>
                        <li><Link href="#">Contact Us</Link></li>
                        <li><Link href="#">Community Guidelines</Link></li>
                        <li><Link href="#">Submit Feedback</Link></li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h4 className="font-bold">Legal</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li><Link href="#">Terms of Service</Link></li>
                        <li><Link href="#">Privacy Policy</Link></li>
                        <li><Link href="#">Cookie Policy</Link></li>
                        <li><Link href="#">Copyright</Link></li>
                    </ul>
                </div>
            </div>
            <div className="container mt-12 border-t border-white/10 pt-8 text-center text-xs text-gray-400">
                © 2024 FilmCrew Connect. All rights reserved.
            </div>
        </footer>
    );
}
