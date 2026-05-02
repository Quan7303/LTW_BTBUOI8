"use server";

import { registrationSchema } from "@/lib/schema";

export async function registerUser(data: unknown) {
  const result = registrationSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      message: "Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));

  console.log("Server received valid data:", result.data);

  return {
    success: true,
    message: "Đăng ký thành công!",
  };
}
