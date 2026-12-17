"use client"

import {useEffect, useState } from "react"

import type { ContactFormData, ContactFormErrors, UseContactFormReturn } from "@/types/contact"

const initialFormData: ContactFormData = {
    name: '',
    email: '',
    phone: '',
    service: '',
    subject: '',
    message: ''
}

export default function useContactForm(): UseContactFormReturn {
    const [formData, setFormData] = useState<ContactFormData>(initialFormData)
    const [errors, setErrors] = useState<ContactFormErrors>({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [submitError, setSubmitError] = useState<string | null>(null)

    useEffect(() => {

        if(!isSubmitted) return

        const timeout = setTimeout(() => {
            setIsSubmitted(false)
        }, 1000)

        return () => clearTimeout(timeout)

    }, [isSubmitted])

    const handleChange = (
        field: keyof ContactFormData,
        value: string
    ) => {
        setFormData(current => ({
            ...current,
            [field]: value
        }))
        setErrors(current => ({
            ...current,
            [field]: undefined
        }))
        setIsSubmitted(false)
        setSubmitError(null)
    }

    const validateForm = (): boolean => {
        const newErrors: ContactFormErrors = {}

        if(!formData.name.trim()) newErrors.name = "Please enter yourt name."

        if(!formData.email.trim()) {
            newErrors.email = "Please enter your email address."
        } else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address."
        }

        if(!formData.service) newErrors.service = "Please select a photography service."

        if(!formData.message.trim()) newErrors.message = "Please tell us a little about your inquiry."

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const handleSubmit: UseContactFormReturn["handleSubmit"] = async (
        e
    ) => {
        e.preventDefault()

        setSubmitError(null)

        if(!validateForm()) return

        setIsSubmitting(true)
        

        // API submission
        try {
            const response = await fetch("/api/inquiries", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })

            const result = await response.json()

            if(!response.ok) {
                throw new Error(
                    result.message || "Unable to submit your inquiry."
                )
            }

            setFormData(initialFormData)
            setErrors({})
            setIsSubmitted(true)
        } catch (error) {
            setSubmitError(
                error instanceof Error ? error.message : "Something went wrong. Please try again."
            )
        } finally {
            setIsSubmitting(false)
        }

    }

    return {
        formData,
        errors,
        isSubmitting,
        isSubmitted,
        handleChange,
        handleSubmit,
        submitError
    }
}