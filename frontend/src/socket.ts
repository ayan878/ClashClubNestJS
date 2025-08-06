import io from "socket.io-client";
// import Cookies from "js-cookie";

// const token = Cookies.get("auth_token"); // Token from secure login

const token = "user_123";
const socket = io("http://localhost:3000", {
  query: { token },
});

export default socket;
