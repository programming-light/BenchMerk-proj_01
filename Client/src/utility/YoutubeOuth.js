import { useGetYoutubeOauthMutation } from "@/redux/features/addProject/addProjectApi";
import { useState } from "react";

const useYoutubeOauth = () => {
    const [getYoutubeOauth, { isLoading, data: OauthData }] = useGetYoutubeOauthMutation();
    const [error, setError] = useState(null);

    const handleOauth = async () => {
        try {
            const data = await getYoutubeOauth();
            console.log("🚀 ~ handleOauth ~ data:", data);

            if (data?.error?.data) {
                window.location.href = data?.error?.data;
            }
        } catch (err) {
            console.error('Error initiating OAuth flow:', err);
            setError(err);
        }
    };

    return { handleOauth, isLoading, OauthData, error };
};

export default useYoutubeOauth;
