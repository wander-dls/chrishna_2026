"use client"

import ContactForm from "./ContactForm"
import useContactForm from "@/hooks/useContactForm"
import Link from "next/link"
import Image from "next/image"

import { CONTACT_CONTENT } from "@/constants/website/contact"

export default function ContactSection() {

    const { information, socials, hero } = CONTACT_CONTENT

    const {
        formData,
        errors,
        isSubmitting,
        isSubmitted,
        handleChange,
        handleSubmit,
        submitError,
    } = useContactForm()

    return (
        <section className="mx-auto max-w-7xl">
            <div className="grid items-stretch gap-12 lg:grid-cols-2 lg:gap-20">
                {/* Left side Image */}
                <div className="relative lg:h-176.5 overflow-hidden  min-h-112.5 md:h-162.5">
                    <Image 
                        src={hero.image}
                        alt={hero.imageAlt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"/>
                </div>
                {/* rightr info and Contact Form */}
                <div className="flex flex-col justify-center">
                    <div className="mb-10 text-center">
                        <p className="mb-5 text-xs tracking-[0.3em] text-accent">
                            {information.eyebrow}
                        </p>
                        <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                            {information.heading}
                        </h2>
                        <p className="mt-6 text-sm leading-8 text-muted-foreground">
                            {information.description}
                        </p>
                    </div>
                        {
                            isSubmitted && (
                                <p role="status" className="mb-6 border border-green-700 bg-green-100 text-center p-4 text-sm text-green-700">
                                    Thank you! Your inquiry has been submitted successfully.
                                    We&apos;ll be in touch soon.
                                </p>
                            )
                        }
                        <ContactForm 
                            formData={formData}
                            errors={errors}
                            onChange={handleChange}
                            onSubmit={handleSubmit}
                            isSubmitting={isSubmitting}
                            submitError={submitError}
                        />
                    </div>
                </div>
                {/* social links */}
                <div className="mt-16 border-t border-border pt-8">
                    <ul className="flex gap-7 justify-center">
                        {
                            socials.map(social => (
                                <li
                                    key={social.label}>
                                        <Link 
                                            href={social.href} 
                                            aria-label={social.label}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex text-foreground transition-colors hover:text-accent">
                                            <svg
                                                role="img"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                aria-label={social.icon.title}
                                                width={24}
                                                height={24}
                                            >
                                                <path d={social.icon.path} />
                                            </svg>
                                        </Link>
                                    </li>
                            ))
                        }
                    </ul>
                </div>
        </section>

    )
}