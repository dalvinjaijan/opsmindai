import jwt from "jsonwebtoken";

//  Access Token
export const generateAccessToken = (res, user) => {
  const token = jwt.sign(
    { id: user._id, role: user.role, name: user.name },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: "60m" } // short expiry
  );

  res.cookie("accessToken", token, {
    httpOnly: true,
    sameSite: "strict",
    maxAge: 60 * 60 * 1000
  });

  return token;
};

export const generateRefreshToken = (res, user) => {
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("refreshToken", token, {
    httpOnly: true,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  return token;
};