import { toast } from "@/components/ui/use-toast";
import React from "react";

const ToastConfirmation = ({
    title = "Are you sure?",
    description = "Do you want to proceed?",
    confirmText = "CONFIRM",
    onConfirm,
    onCancel
}) => {
    const handleConfirm = async () => {
        try {
            const result = await onConfirm();  // Execute the confirm callback function
            if (result?.message) {

                toast({
                    title: result?.message,
                });
            } else {

                toast({
                    title: 'Action Successful 🥰',
                });
            }
        } catch (error) {
            console.error("Failed to complete action:", error);
            // toast({
            //     variant: 'destructive',
            //     title: "Action failed",
            //     description: "Please try again later.",
            // });
        }
    };

    return toast({
        title: title,
        description: description,
        action: (
            <div className="flex space-x-2">
                <button
                    onClick={handleConfirm}
                    className="bg-thardary text-white px-3 py-1 rounded"
                >
                    {confirmText}
                </button>
                {onCancel && (
                    <button
                        onClick={onCancel}
                        className="bg-gray-500 text-white px-3 py-1 rounded"
                    >
                        Cancel
                    </button>
                )}
            </div>
        ),
    });
};

export default ToastConfirmation;
