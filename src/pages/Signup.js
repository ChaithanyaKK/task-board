import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup successful");
      navigate("/login"); // Go to login after signup
    } catch (error) {
      // 🔴 Email already exists
      if (error.code === "auth/email-already-in-use") {
        alert("Account already exists. Please login.");
        navigate("/login");
      }
      // 🔴 Weak password
      else if (error.code === "auth/weak-password") {
        alert("Password should be at least 6 characters.");
      }
      // 🔴 Invalid email
      else if (error.code === "auth/invalid-email") {
        alert("Please enter a valid email address.");
      }
      // 🔴 Other errors
      else {
        alert(error.message);
      }
    }
  };

  return (
    <div>
      <h2>Signup</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={signup}>Signup</button>
    </div>
  );
}

export default Signup;
