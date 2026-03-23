import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Landing from "./pages/Landing";
import Catalog from "./pages/Catalog";
import Feedback from "./pages/Feedback";

// Existing Forms
import ReviewForm from "./pages/ReviewForm";
import RefForm from "./pages/RefForm";

// ✅ NEW HOOK COMPONENTS
import ReducerDemo from "./components/ReducerDemo";
import MemoDemo from "./components/MemoDemo";
import CallbackDemo from "./components/CallbackDemo";
import ContextDemo from "./components/ContextDemo";
import EffectDemo from "./components/EffectDemo";
import CustomHookDemo from "./components/CustomHookDemo";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        {/* <Route path="/" element={<Landing />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/feedback" element={<Feedback />} /> */}

        {/* Forms */}
        {/* <Route path="/review-form" element={<ReviewForm />} />
        <Route path="/ref-form" element={<RefForm />} /> */}

        {/* ✅ NEW HOOK ROUTES */}
        <Route path="/reducer" element={<ReducerDemo />} />
        <Route path="/memo" element={<MemoDemo />} />
        <Route path="/callback" element={<CallbackDemo />} />
        <Route path="/context" element={<ContextDemo />} />
        <Route path="/effect" element={<EffectDemo />} />
        <Route path="/custom-hook" element={<CustomHookDemo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


	