import {AboutPage, ContactsPage, GamePage} from '@pages';
import { Header } from '@widgets';
import './styles/globals.scss'
import { Routes, Route } from 'react-router-dom';

function App() {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<GamePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contacts" element={<ContactsPage />} />
            </Routes>
        </>
    );
}

export default App
