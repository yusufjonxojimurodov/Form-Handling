import { createRoot } from "react-dom/client";
import "./assets/styles/index.css";
import BookPage from "./pages/BookPage";

createRoot(document.getElementById("root")).render(
  <>
    <BookPage />
  </>
);
