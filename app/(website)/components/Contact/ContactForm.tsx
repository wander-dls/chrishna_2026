"use client"

import { SERVICES_PAGE } from "@/constants/website/services"
import { Send } from "lucide-react"

// Shadcn
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// types
import type { ContactFormProps } from "@/types/contact"

export default function ContactForm({
    formData,
    errors,
    onChange,
    onSubmit,
    isSubmitting,
    submitError,
}: ContactFormProps) {

    return (
        <section className="m-5">
            <form onSubmit={onSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input 
                            id="name"
                            name="name"
                            autoComplete="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={e => onChange("name", e.target.value)}
                            aria-invalid={!!errors.name}
                            aria-describedby={errors.name ? "name-error" : undefined}
                            className="rounded-none"
                        />
                            {
                                errors.name && (
                                    <p id="name-error" className="text-sm text-destructive">{errors.name}</p>
                                )
                            }
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input 
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={e => onChange("email", e.target.value)}
                            aria-invalid={!!errors.email}
                            aria-describedby={errors.email ? "email-error" : undefined}
                            className="rounded-none"
                        />
                        {
                            errors.email && (
                                <p id="email-error" className="text-sm text-destructive">{errors.email}</p>
                            )
                        }
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number <span className="text-muted-foreground">(Optinal)</span></Label>
                        <Input 
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={e => onChange("phone", e.target.value)}
                            className="rounded-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="service">Photography Service</Label>
                        <Select
                            value={ formData.service}
                            onValueChange={value => onChange("service", value ?? "")}>
                            <SelectTrigger
                                id="service"
                                aria-invalid={!!errors.service}
                                aria-describedby={errors.service ? "service-error" : undefined}
                                className="w-full rounded-none">
                                <SelectValue placeholder="Select a service"/>
                            </SelectTrigger>
                            <SelectContent>
                                {
                                    SERVICES_PAGE.services.map(service => (
                                        <SelectItem 
                                            key={service.id}
                                            value={service.title}>
                                                {service.title}
                                        </SelectItem>
                                    ))
                                }
                            </SelectContent>
                        </Select>
                        {
                            errors.service && (
                                <p id="service-error" className="text-sm text-destructive">{errors.service}</p>
                            )
                        }
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="subject">Subject <span className="text-muted-foreground">(Optional)</span></Label>
                    <Input 
                        id="subject"
                        name="subject"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={e => onChange("subject", e.target.value)}
                        className="rounded-none"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="message">Tell Us About Your Vision</Label>
                    <Textarea 
                        id="message"
                        name="message"
                        placeholder="Your Message"
                        rows={6}
                        value={formData.message}
                        onChange={e => onChange("message", e.target.value)}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className="min-h36 resize-y rounded-none"
                    />
                    {
                        errors.message && (
                            <p id="message-error" className="text-sm text-destructive">{errors.message}</p>
                        )
                    }
                </div>
                {
                    submitError && (
                        <p role="alert" className="text-sm text-destructive">{submitError}</p>
                    )
                }
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-auto rounded-none px-8 py-4 text-xs tracking-[0.2em] w-full"
                >
                    {
                        isSubmitting ? (
                            "SENDING..."
                        ) : (
                            <>SEND INQUIRY <Send /></>
                        )
                    }
                </Button>
            </form>
        </section>
    )
}