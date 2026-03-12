"use client"
import { Icon } from "@iconify/react";

import {
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";


const ToolTipButton = ({
    text,
    onClick,
    variant,
    color,
    icon,
    isDisable = false,
    size = "icon",
    className = "h-9 w-9 mr-2",
}) => {

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        onClick={onClick}
                        size={size}
                        variant={variant}
                        color={color}
                        className={className}
                        disabled={isDisable}
                    >
                        <Icon icon={icon} className="h-6 w-6" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent color={color}>
                    <p>{text}</p>
                    <TooltipArrow className={`fill-${color}`} />
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}

export default ToolTipButton;