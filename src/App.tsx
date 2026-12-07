import {Routes, Route} from "react-router-dom";
import "./App.css";
import Calendar from "./Calendar.tsx";
import EventPage from "./EventPage.tsx";
import {MainLayout} from "./MainLayout.tsx";

function App() {

    return (
        <MainLayout>
            <Routes>
                <Route path="/" element={<Calendar />} />
                <Route path="/event/:eventId" element={<EventPage />} />
            </Routes>
        </MainLayout>
    );
}

export default App;
