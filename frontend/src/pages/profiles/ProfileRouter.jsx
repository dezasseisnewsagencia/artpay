import { useParams, Navigate } from "react-router-dom";
import ArtistProfile from "./ArtistProfile";
import ListenerProfile from "./ListenerProfile";
import ProducerProfile from "./ProducerProfile";
import BeatmakerProfile from "./BeatmakerProfile";

export default function ProfileRouter() {
  const { tipo } = useParams();

  switch (tipo) {
    case "artist":
      return <ArtistProfile />;
    case "listener":
      return <ListenerProfile />;
    case "producer":
      return <ProducerProfile />;
    case "beatmaker":
      return <BeatmakerProfile />;
    default:
      // Redireciona para o dashboard se a rota não existir
      return <Navigate to="/dashboard" replace />;
  }
}
