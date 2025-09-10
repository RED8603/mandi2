import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Typography } from "../ui/typography";
import { cn } from "../../lib/utils";

export const MarketCard = ({ title, titleUrdu, value, icon: Icon, trend, className, ...props }) => {
    return (
        <Card
            className={cn("transition-all duration-200 hover:shadow-lg hover:border-primary/50", className)}
            {...props}
        >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div>
                    <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                    {titleUrdu && (
                        <CardTitle className="text-sm font-medium text-muted-foreground urdu-text">
                            {titleUrdu}
                        </CardTitle>
                    )}
                </div>
                {Icon && (
                    <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-4 w-4 text-primary" />
                    </div>
                )}
            </CardHeader>
            <CardContent>
                <Typography variant="h3" className="font-bold">
                    {value}
                </Typography>
                {trend && (
                    <div className="flex items-center mt-2">
                        <Typography
                            variant="small"
                            className={cn("font-medium", trend > 0 ? "text-green-600" : "text-red-600")}
                        >
                            {trend > 0 ? "+" : ""}
                            {trend}%
                        </Typography>
                        <Typography variant="small" className="text-muted-foreground ml-2">
                            from last month
                        </Typography>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
