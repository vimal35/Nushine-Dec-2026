import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Enquiry from "./pages/Enquiry";
import Clients from "./pages/Clients";
import Blog from "./pages/blog";
import Gallery from "./pages/gallery";
import BlogManager from "./pages/blogmanager";
import GalleryManager from "./pages/gallerymanager";
import ProjectManager from "./pages/projectmanager";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog/:slug" element={<Blog />} />
        <Route path="/blog-manager" element={<BlogManager />} />
        <Route path="/blogManager" element={<BlogManager />} />
        <Route path="/galleryManager" element={<GalleryManager />} />
        <Route path="/project-manager" element={<ProjectManager />} />
        <Route path="/projectManager" element={<ProjectManager />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
export default App;