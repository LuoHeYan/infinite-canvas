import type { ScopeBinding } from "@infinite-canvas/plugin-sdk/runtime";
import { UserStatusActions } from "@workbench/components/layout/user-status-actions";
import { Ellipsis } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@infinite-canvas/plugin-sdk/ui/popover";

export function CanvasTopBar({ canvasScope }: { canvasScope: ScopeBinding }) {
    return <div className="pointer-events-none absolute left-0 right-0 top-0 z-50 flex h-16 items-center justify-between pl-1 pr-4">
        <div className="pointer-events-auto flex min-w-0 flex-1 items-center gap-2">
            <UserStatusActions variant="canvas" region="canvas-leading" canvasScope={canvasScope} />
        </div>
        <div className="pointer-events-auto hidden shrink-0 items-center gap-1.5 lg:flex">
            <UserStatusActions variant="canvas" canvasScope={canvasScope} />
        </div>
        <Popover>
            <PopoverTrigger asChild>
                <button type="button" aria-label="更多操作" className="pointer-events-auto grid size-11 shrink-0 place-items-center rounded-md hover:bg-black/5 dark:hover:bg-white/10 lg:hidden"><Ellipsis className="size-5" /></button>
            </PopoverTrigger>
            <PopoverContent align="end" sideOffset={4} className="z-[1000] w-72 max-w-[calc(100dvw-1rem)] [&_[data-slot=user-status-actions]]:flex-wrap [&_button]:min-h-11 [&_button]:min-w-11 [&_a]:min-h-11 [&_a]:min-w-11">
                <UserStatusActions variant="canvas" canvasScope={canvasScope} />
            </PopoverContent>
        </Popover>
    </div>;
}
