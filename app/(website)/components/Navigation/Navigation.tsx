import Link from "next/link"
import Image from "next/image"

import Logo from "@/public/images/logos/chrishna-logo-horizontal.svg"

// data
import { PUBLIC_NAVIGATION } from "@/constants/navigation"

export default function Navigation() {

    return (
       <header className="w-full bg-background h-25 -mt-6  mb-1 *:border-b border-border">
            <nav className="mx-auto flex max-w-7xl items-center justify-between p-6">
                <Link href="/" className="font-serif text-2xl trascking-wide text-foreground">
                    <Image src={Logo} alt="Chrishna Logo" width={350} height={350} />
                </Link>
                <div className="flex items-center gap-10 md:flex">
                    {
                        PUBLIC_NAVIGATION.map(({label, href}) => (
                            <Link key={href} href={href} className="text-sm tracking-wide text-foreground transition-colors hover:text-primary">
                                {label}
                            </Link>
                        ))
                    }
                </div>
                <Link href="/client/login" className="border border-foreground px-5 py-2.5 text-xs tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background rounded-md">
                    Client Login
                </Link>
            </nav>
       </header> 
    )
}