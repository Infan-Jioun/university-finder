"use client";

import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

export default function Footer() {
    return (
        <section className="bg-white text-gray-900 py-16 px-6 border-t">
            <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-4">

                {/* Brand */}
                <div>
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="bg-green-500 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                            <Rocket className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                            UniFinder
                        </span>
                    </Link>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li><Link href="#finder" className="hover:text-green-600">Find Universities</Link></li>
                        <li><Link href="#featured" className="hover:text-green-600">Featured</Link></li>
                        <li><Link href="#features" className="hover:text-green-600">Why Choose Us</Link></li>
                        <li><Link href="#testimonials" className="hover:text-green-600">Testimonials</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="font-semibold mb-4">Contact</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li>Email: support@universityfinder.com</li>
                        <li>Phone: +1 234 567 890</li>
                        <li>Location: Global Platform</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h4 className="font-semibold mb-4">Subscribe</h4>
                    <p className="text-sm text-gray-600 mb-4">
                        Get updates on new universities and scholarships.
                    </p>
                    <div className="flex gap-2">
                        <Input
                            placeholder="Enter your email"
                            className="bg-gray-50 border-gray-300"
                        />
                        <Button className="bg-green-600 hover:bg-green-700 text-white">
                            Join
                        </Button>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t mt-12 pt-6 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} University Finder. All rights reserved.
            </div>
        </section>
    );
}
