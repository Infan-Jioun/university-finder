"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Rocket, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Find Universities", href: "#finder" },
    { name: "Why Choose Us", href: "#features" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);
    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleScrolls = () => {
        const section = document.getElementById("finder");
        section?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full transition-all duration-300 border-b",
                scrolled
                    ? "bg-white/80 backdrop-blur-md border-gray-200/50 shadow-sm"
                    : "bg-transparent border-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">

                <Link href="/" className="flex items-center space-x-2 group">
                    <div className="bg-green-500 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                        <Rocket className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                        UniFinder
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-green-500 hover:after:w-full after:transition-all"
                        >
                            {item.name}
                        </Link>
                    ))}

                    <Button onClick={() => handleScrolls()}
                        className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 shadow-md hover:shadow-green-200 transition-all gap-2"
                    >
                        Get Started
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </nav>

                {/* Mobile Menu Trigger */}
                <div className="md:hidden">
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="hover:bg-green-50">
                                <Menu className="h-6 w-6 text-gray-700" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] border-l-green-100">
                            <SheetHeader className="text-left border-b pb-4">
                                <SheetTitle className="flex items-center gap-2">
                                    <Rocket className="h-5 w-5 text-green-500" />
                                    <span>University Finder</span>
                                </SheetTitle>
                            </SheetHeader>

                            <div className="flex flex-col gap-6 mt-8">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className="text-lg font-semibold text-gray-700 hover:text-green-600 hover:pl-2 transition-all"
                                    >
                                        {item.name}
                                    </Link>
                                ))}

                                <hr className="border-gray-100" />

                                <Button
                                    className="w-full bg-green-500 hover:bg-green-700 text-white py-6 text-lg"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Get Started Today
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}