import type { StatCardProps } from "@/types/dashboard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"


export default function StatCard({title, value}: StatCardProps) {
    return (
        <Card className="gap-3 border-border/70 shadow-sm transition-shadow duration-300 hover:shadow-md">
            <CardHeader className="pb-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-semibold tracking-tight">{value}</p>
            </CardContent>
        </Card>
    )
}