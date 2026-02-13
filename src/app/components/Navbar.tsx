"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
    { name: "Find Universities", href: "#finder" },
    { name: "Featured", href: "#featured" },
    { name: "Why Choose Us", href: "#features" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur">
            <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                    <Rocket className="h-6 w-6 text-green-500" />
                    <span className="text-xl font-bold tracking-tight text-gray-800">
                        University Finder
                    </span>
                </Link>


                <nav className="hidden md:flex items-center gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="font-bold   hover:text-green-500 transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}

                    <Button
                        variant="default"
                        size="sm"
                        className="ml-4 bg-green-500 text-white hover:bg-green-600"
                    >
                        Get Started
                    </Button>
                </nav>


                <div className="md:hidden">
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6 " />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[250px] sm:w-[300px]">
                            <div className="flex flex-col gap-4 mt-8">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className="text-lg font-medium  hover:text-green-500 transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                ))}


                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
