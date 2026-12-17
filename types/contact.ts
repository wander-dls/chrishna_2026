import { SubmitEvent } from "react"


export interface ContactFormData {
    name: string
    email: string
    phone: string
    service: string
    subject: string
    message: string
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>

export interface ContactFormProps {
    formData: ContactFormData
    errors: ContactFormErrors
    submitError: string | null
    onChange: (field: keyof ContactFormData, value: string) => void
    onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void
    isSubmitting: boolean
  
}

export interface UseContactFormReturn {
    formData: ContactFormData
    errors: ContactFormErrors
    isSubmitting: boolean
    isSubmitted: boolean
    submitError: string | null
    handleChange: (field: keyof ContactFormData, value: string) => void
    handleSubmit: (event: SubmitEvent<HTMLFormElement>) => Promise<void>
}