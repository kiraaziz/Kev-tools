import { workspaceState } from "@/store/workspaceState"
import Logo from "../global/Logo"

export default function OpenDocument() {

    const {
        selectedCollection,
        selectedDocument,
    } = workspaceState()

    if (selectedCollection && !selectedDocument) return <div className="p-10 flex items-center justify-center flex-col gap-1 h-full">
        <Logo />
        <h1 className="text-3xl">Under contarction</h1>
    </div>

    return (
        <div>
            I WILL 
        </div>
    )
}
