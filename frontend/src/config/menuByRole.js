import {
  Home,
  Music,
  Upload,
  ShoppingCart,
  Wallet,
  Users,
} from "lucide-react";

export const menuByRole = {
  LISTENER: [
    { label: "Dashboard", path: "/dashboard", icon: Home },
    { label: "Biblioteca", path: "/library", icon: Music },
    { label: "Minhas Compras", path: "/purchases", icon: ShoppingCart },
  ],

  MUSICIAN: [
    { label: "Dashboard", path: "/artist/dashboard", icon: Home },
    { label: "Minhas Músicas", path: "/musics", icon: Music },
    { label: "Upload Música", path: "/upload", icon: Upload },
    { label: "Carteira", path: "/wallet", icon: Wallet },
  ],

  BEATMAKER: [
    { label: "Dashboard", path: "/dashboard", icon: Home },
    { label: "Meus Beats", path: "/beats", icon: Music },
    { label: "Upload Beat", path: "/upload", icon: Upload },
    { label: "Carteira", path: "/wallet", icon: Wallet },
  ],

  PRODUCER: [
    { label: "Dashboard", path: "/dashboard", icon: Home },
    { label: "Produções", path: "/productions", icon: Music },
    { label: "Upload Música", path: "/upload", icon: Upload },
    { label: "Carteira", path: "/wallet", icon: Wallet },
  ],

  ADMIN: [
    { label: "Dashboard", path: "/dashboard", icon: Home },
    { label: "Utilizadores", path: "/admin/users", icon: Users },
    { label: "Conteúdos", path: "/admin/content", icon: Music },
  ],
};