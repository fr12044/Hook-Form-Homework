import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import RegistrationForm from './components/RegistrationForm/RegistrationForm';
import SubmittedData from './components/SubmittedData/SubmittedData';

function App() {
  const [submittedData, setSubmittedData] = useState(null)

  return (
    <div className="App">
      <div className="app__container">
        <h1 className="app__title">Форма регистрации</h1>
        <RegistrationForm setSubmittedData={setSubmittedData} />
        {submittedData && <SubmittedData submittedData={submittedData} />}
      </div>
      <ToastContainer />
    </div>
  );
}

export default App;