"use client";

import { useEffect, useRef, useState } from "react";

export default function NotificationDropdown() {
    const [isOpen, setIsOpen] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        function handleOutsideClick(event: PointerEvent) {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape" && isOpen) {
                setIsOpen(false);
                buttonRef.current?.focus();
            }
        }

        document.addEventListener("pointerdown", handleOutsideClick);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    return (
        <div ref={containerRef} className="relative">

            <button
                ref={buttonRef}
                type="button"
                aria-label="Notifications, 2 unread"
                aria-expanded={isOpen}
                aria-controls="notification-panel"
                onClick={() => setIsOpen((previous) => !previous)}
                className="relative grid size-10 place-items-center rounded-full bg-gray-100 text-xl hover:bg-gray-200"
            >
                🔔

                <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-red-600 text-xs font-bold text-white">
                    2
                </span>
            </button>

            <div
                id="notification-panel"
                hidden={!isOpen}
                className="absolute right-0 top-full z-20 mt-3 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl sm:w-80"
            >
                <div className="border-b border-gray-200 p-4">
                    <h2 className="font-bold text-gray-900">
                        Notifications
                    </h2>
                </div>

                <div className="max-h-64 overflow-y-auto">

                    <div className="border-b p-4 hover:bg-gray-50">
                        <p className="text-sm font-semibold">
                            New products available
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Premium mango trees are now in stock.
                        </p>
                    </div>

                    <div className="p-4 hover:bg-gray-50">
                        <p className="text-sm font-semibold">
                            Special discount
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Get discounts on indoor plants.
                        </p>
                    </div>
                    <div className="p-4 hover:bg-gray-50">
                        <p className="text-sm font-semibold">
                            Special discount
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Get discounts on indoor plants.
                        </p>
                    </div>
                    <div className="p-4 hover:bg-gray-50">
                        <p className="text-sm font-semibold">
                            Special discount
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Get discounts on indoor plants.
                        </p>
                    </div>
                    <div className="p-4 hover:bg-gray-50">
                        <p className="text-sm font-semibold">
                            Special discount
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Get discounts on indoor plants.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}