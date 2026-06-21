import { BrowserRouter, Routes, Route } from "react-router";

import './assets/css/App.css'
import DefaultLayout from "./layouts/DefaultLayout";
import Homepage from "./pages/HomePage";

export default function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route Component={DefaultLayout}>
          <Route path="/" element={<Homepage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}