import { type ReactNode } from "react";

export function MainLayout({ children }: { children: ReactNode }) {

    return (
        <div className="main-layout">
            <main className="main-content">
                {children}
            </main>
        </div>
    );
}
