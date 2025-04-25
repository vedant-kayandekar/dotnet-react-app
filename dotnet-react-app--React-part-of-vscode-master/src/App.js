import logo from './logo.svg';
import './App.css';
import { store } from "./actions/store";
import { Provider } from 'react-redux';
import CrmCandidate from './components/CrmCandidate';
import { Container } from "@mui/material";
function App() {
  return (
    <Provider store={store}>
      <Container maxWidth="lg">
        <CrmCandidate />
      </Container>
    </Provider>

  );
}

export default App;
