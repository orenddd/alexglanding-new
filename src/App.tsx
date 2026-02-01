// Last build verification: 2026-02-01 08:10
import * as React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AlexFreeBook from "./pages/AlexFreeBook";
import Alex99Meeting from "./pages/Alex99Meeting";
import AlexMeetingV2 from "./pages/AlexMeetingV2";
import FreeLesson from "./pages/FreeLesson";
import ThankYou99Meeting from "./pages/ThankYou99Meeting";
import TypFreeBook from "./pages/TypFreeBook";
import Typ99Meeting from "./pages/Typ99Meeting";
import TypFreeLesson from "./pages/TypFreeLesson";
import TypWantsCall from "./pages/TypWantsCall";
import Salesman from "./pages/Salesman";
import SalesmanOrg from "./pages/Salesman-org";
import TypSalesman from "./pages/TypSalesman";
import AlexWebinar from "./pages/AlexWebinar";
import TypAlexWebinar from "./pages/TypAlexWebinar";
import Webinarentrence from "./pages/Webinarentrence";
import BestSellerOTO from "./pages/BestSellerOTO";
import BestSeller from "./pages/BestSeller";
import TypBestSeller from "./pages/TypBestSeller";
import YtBestSeller from "./pages/YtBestSeller";
import FBbestseller from "./pages/FBbestseller";
import TypFBbestseller from "./pages/TypFBbestseller";
import B2BOren from "./pages/B2BOren";
import TypB2BOren from "./pages/TypB2BOren";
import ObjectionsMastery from "./pages/ObjectionsMastery";
import TypTom from "./pages/TypTom";
import Test from "./pages/Test";
import NotFound from "./pages/NotFound";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/alex-free-book" element={<AlexFreeBook />} />
        <Route path="/alex-99meeting" element={<Alex99Meeting />} />
        <Route path="/alex-meetingV2" element={<AlexMeetingV2 />} />
        <Route path="/free-lesson" element={<FreeLesson />} />
        <Route path="/thank-you-99meeting" element={<ThankYou99Meeting />} />
        <Route path="/typ-free-book" element={<TypFreeBook />} />
        <Route path="/typ-99meeting" element={<Typ99Meeting />} />
        <Route path="/typ-free-lesson" element={<TypFreeLesson />} />
        <Route path="/typ-wants-call" element={<TypWantsCall />} />
        <Route path="/salesman" element={<Salesman />} />
        <Route path="/salesman-org" element={<SalesmanOrg />} />
        <Route path="/typ-salesman" element={<TypSalesman />} />
        <Route path="/alex-webinar" element={<AlexWebinar />} />
        <Route path="/typ-alex-webinar" element={<TypAlexWebinar />} />
        <Route path="/webinarentrence" element={<Webinarentrence />} />
        <Route path="/lp-best-seller" element={<BestSeller />} />
        <Route path="/best-seller-one-time-offer" element={<BestSellerOTO />} />
        <Route path="/best-seller" element={<TypBestSeller />} />
        <Route path="/yt-best-seller" element={<YtBestSeller />} />
        <Route path="/FBbestseller" element={<FBbestseller />} />
        <Route path="/typ-fb-bestseller" element={<TypFBbestseller />} />
        <Route path="/b2b-oren" element={<B2BOren />} />
        <Route path="/typ-b2b-oren" element={<TypB2BOren />} />
        <Route path="/objections-mastery" element={<ObjectionsMastery />} />
        <Route path="/typ-tom" element={<TypTom />} />
        <Route path="/test" element={<Test />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
