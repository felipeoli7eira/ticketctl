import { UI_APP_SLUG, UI_ICON_DEFAULT_SIZE } from "@/const/ui";
import Link from "next/link";
import { FiLogOut, FiUser } from "react-icons/fi";

export default function AppHeaderComponent() {
    return (<header className="w-full bg-base-200 shadow-sm">
        <div className="container mx-auto p-3 flex justify-between items-center">
            <nav>
                <Link href="/">
                    <h1 className="text-3xl font-black">{UI_APP_SLUG}</h1>
                </Link>
            </nav>

            <nav className="flex gap-2">
                <Link href={'/app'} className="btn btn-primary flex items-center gap-2">
                    <FiUser size={UI_ICON_DEFAULT_SIZE} /> Painel
                </Link>

                <Link href={'/logout'} className="btn btn-neutral flex items-center gap-2">
                    <FiLogOut size={UI_ICON_DEFAULT_SIZE} /> Sair
                </Link>
            </nav>
        </div>
    </header>)
}
