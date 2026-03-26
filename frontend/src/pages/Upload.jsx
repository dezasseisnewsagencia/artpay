import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import UploadForm from "../components/UploadForm";

export default function Upload() {
  return (
    <div className="app-flex">
      <Sidebar />

      <div className="main-area">
        <Header />

        <div className="content">
          <h1>Upload de Música / Beat</h1>
          <UploadForm />
        </div>
      </div>
    </div>
  );
}
