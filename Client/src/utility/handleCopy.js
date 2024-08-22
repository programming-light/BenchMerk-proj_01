import { toast } from "@/components/ui/use-toast";

const useHandleCopy = () => {
    const handleCopy = (selectedText) => {
        navigator.clipboard.writeText(selectedText)
        toast({ title: "Copied " + selectedText, description: "Now, you can past " + selectedText })
    }
    return { handleCopy }
};

export default useHandleCopy;