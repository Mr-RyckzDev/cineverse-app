import { useState } from "react";
import { login } from "../../services/auth.service";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

import "./style.css";

export default function Login() {
  const { signIn } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");
/*
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const user = await login({
        email,
        password,
      });

      signIn(user);

      navigate("/home");
    } catch (error) {
      alert(
        error.response?.data?.api ||
          "Erro ao fazer login"
      );
    }
  };
*/

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const user = await login({
      email,
      password,
    });

    console.log("1 - Login OK", user);

    signIn(user);

    console.log("2 - SignIn OK");

    navigate("/home");

    console.log("3 - Navigate OK");
  } catch (error) {
    console.log("ERRO:", error);

    alert(
      error.response?.data?.api ||
      error.message
    );
  }
};
  return (
    <div className="login-container">
      <form
        className="login-card"
        onSubmit={handleLogin}
      >
        <h1>CineVerse</h1>

        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Sua senha"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button type="submit">
          Entrar
        </button>

        <Link to="/register">
          Criar Conta
        </Link>
      </form>
    </div>
  );
}