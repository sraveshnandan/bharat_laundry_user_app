import { IAddressPayload, UpdateProfilePayload } from "@/types";
import { api } from "../api";

const sendOtp = async (phone: string) => {
  try {
    const { data } = await api.post("/auth/signIn", { phone });
    console.log("send otp data", data);
    return data;
  } catch (error) {
    console.log("send otp err", error);
    return "Unable to send otp at this moment.";
  }
};

const VerifyOtp = async ({ phone, otp }: { phone: string; otp: number }) => {
  try {
    const { data } = await api.post("/auth/verify_otp", { phone, otp });
    return data;
  } catch (error) {
    console.log("verify otp err", error);
    return "Unable to verify otp at this moment.";
  }
};

const UpdateProfile = async (payload: UpdateProfilePayload) => {
  try {
    const { data } = await api.post("/auth/update_profile", { ...payload });
    return data;
  } catch (error) {
    console.log("verify otp err", error);
    return "Unable to verify otp at this moment.";
  }
};

const addAddress = async (payload: IAddressPayload) => {
  try {
    const { data } = await api.post("/address", { ...payload });
    return data;
  } catch (error) {
    return "Unable to add address at this moment.";
  }
};

export { addAddress, sendOtp, UpdateProfile, VerifyOtp };
