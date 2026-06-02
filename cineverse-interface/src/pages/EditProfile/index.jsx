import { useEffect, useState } from "react";

import {
  getProfile,
  updateProfile,
  uploadAvatar,
} from "../../services/profile.service";

import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

import "./style.css";

export default function EditProfile() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  const [profilePicture, setProfilePicture] = useState("");
  const [preview, setPreview] = useState("");

  const [file, setFile] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await getProfile(user.id);

        setName(profile.name || "");
        setBio(profile.bio || "");
        setProfilePicture(profile.profilePicture || "");
        setPreview(profile.profilePicture || "");
      } catch (error) {
        console.log(error);
      }
    };

    loadProfile();
  }, [user.id]);

  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let avatarUrl = profilePicture;

      if (file) {
        const result = await uploadAvatar(user.id, file);
        avatarUrl = result.profilePicture;
      }

      await updateProfile(user.id, {
        name,
        bio,
        profilePicture: avatarUrl,
      });

      updateUser({
        name,
        bio,
        profilePicture: avatarUrl,
      });

      alert("Perfil atualizado!");
      navigate("/profile");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.api ||
          "Erro ao atualizar perfil"
      );
    }
  };

  return (
    <div className="edit-profile">
      <form className="edit-card" onSubmit={handleSubmit}>
        <h1>Editar Perfil</h1>

        {preview && (
          <img
            src={preview}
            alt="avatar"
            className="preview"
          />
        )}

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const selectedFile = e.target.files[0];

            if (!selectedFile) return;

            setFile(selectedFile);

            const url = URL.createObjectURL(selectedFile);
            setPreview(url);
          }}
        />

        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Sua bio..."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}