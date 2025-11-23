"use client"

import { UI_APP_SLUG, UI_ICON_DEFAULT_SIZE } from "@/const/ui";
import Link from "next/link";
import { FiLogOut, FiUser, FiLoader, FiLock } from "react-icons/fi";

import { signIn, signOut, useSession } from "next-auth/react"
import React from "react";

export default function AppHeaderComponent() {
    const { status } = useSession()

    console.log(status)

    async function handleSignIn() {
        await signIn()
    }

    async function handleSignOut() {
        await signOut()
    }

    return (<header className="w-full bg-base-200 shadow-sm">
        <div className="container mx-auto p-3 flex justify-between items-center">
            <nav>
                <Link href="/">
                    <h1 className="text-3xl font-black">{UI_APP_SLUG}</h1>
                </Link>
            </nav>

            <nav className="flex gap-2">
                {status === "authenticated" && (<React.Fragment>
                    <Link href={'/app'} className="btn btn-primary flex items-center gap-2">
                        <FiUser size={UI_ICON_DEFAULT_SIZE} /> Painel
                    </Link>

                    <button type="button" onClick={handleSignOut} className="btn btn-neutral flex items-center gap-2">
                        <FiLogOut size={UI_ICON_DEFAULT_SIZE} /> Sair
                    </button>
                </React.Fragment>)}

                {status === "unauthenticated" && (
                    <button type="button" onClick={handleSignIn} className="btn btn-primary flex items-center gap-2">
                        <FiLock size={UI_ICON_DEFAULT_SIZE} /> Painel
                    </button>
                )}

                {status === "loading" && (
                    <button type="button" disabled className="btn btn-primary flex items-center gap-2">
                        <FiLoader size={UI_ICON_DEFAULT_SIZE} className="animate-spin" /> Autenticando...
                    </button>
                )}
            </nav>
        </div>
    </header>)
}
