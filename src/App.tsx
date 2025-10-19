import * as React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AlexFreeBook from "./pages/AlexFreeBook";
import TypFreeBook from "./pages/TypFreeBook";
import Typ99Meeting from "./pages/Typ99Meeting";
import NotFound from "./pages/NotFound";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/alex-free-book" element={<AlexFreeBook />} />
        <Route path="/typ-free-book" element={<TypFreeBook />} />
        <Route path="/typ-99meeting" element={<Typ99Meeting />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
