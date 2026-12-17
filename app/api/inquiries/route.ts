import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { SERVICES_PAGE } from "@/constants/website/services"

export async function POST(request: Request) {
    
    try {
        const body = await request.json()

        const { name, email, phone, service, subject, message } = body

        // Validate required Fields
        if(
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof service !== "string" ||
            typeof message !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !service.trim() ||
            !message.trim()
        ) {
            return NextResponse.json(
                {message: "please cpmple all required fields."},
                { status: 400}
            )
        }

        // Validate Email
         const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

         if(!emailPattern.test(email.trim())) {
            return NextResponse.json(
                {message: "Please provide a valid email address."},
                {status: 400}
            )
         }

        //  Validate Selected Service
        const validServices = SERVICES_PAGE.services.some(item => item.title === service)

        if(!validServices) {
            return NextResponse.json(
                {message: "Please Select a Valid Photography Service."},
                {status: 400}
            )
        }

        // Create Inquiry
        const inquiry = await prisma.inquiry.create({
            data: {
                name: name.trim(),
                email: email.trim().toLocaleLowerCase(),
                phone: typeof phone === "string" ? phone.trim() || null : null,
                service,
                subject: typeof subject === "string" ? subject.trim() || null : null,
                message: message.trim()
            },
            select: {
                id: true,
                createdAt: true
            }
        })

        return NextResponse.json(
            {
                message: "Your inquiry has been submitted successfully.",
                inquiry
            },
            { status: 201 }
        )
    } catch (error) {
        console.error(":Inquiry submission failed: ", error)

        return NextResponse.json(
            { message: "Something went wrong. Please try again later."},
            { status: 500 }
        )
    }
}