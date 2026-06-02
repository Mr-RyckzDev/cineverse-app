import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { register } from "../../services/user.service";

import "./style.css";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await register({
        name,
        email,
        password,
      });

      alert("Conta criada!");

      navigate("/");
    } /*catch (error) {
      alert(
        error.response?.data?.api ||
          "Erro ao cadastrar"
      );
    }
    */
   catch (error) {
  console.log(error);
  console.log(error.response?.data);

  alert(
    error.response?.data?.api ||
    error.message
  );
}
  };

  return (
    <div className="register-container">
      <form
        className="register-card"
        onSubmit={handleRegister}
      >
        <h1>Criar Conta</h1>

        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button type="submit">
          Criar Conta
        </button>

        <Link to="/">
          Já possui conta?
        </Link>
      </form>
    </div>
  );
}