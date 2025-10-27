import { useGoogleLogin } from "@react-oauth/google";
import axiosClient from "../../axiosClient";

export default function GoogleLoginPage() {
  const googleResponse = async (authResponse) => {
    try {
      if (authResponse.code) {
        // alert(`code is: ${authResponse.code}`)
        const result = await axiosClient.post(`/auth/google/login`,{code:authResponse.code});
        console.log("result: ",result)
        const { emailId, name, avatar } = result.data.reply;

        console.log(result.data.reply);
      }
      console.log(authResponse);
    } catch (error) {
      console.error("Error while requesting google code for login: ", error);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: googleResponse,
    onError: googleResponse,
    flow: "auth-code",
  });

  return (
    <div>
      <button onClick={googleLogin}>Login</button>
    </div>
  );
}
