import RunesList from "./components/RunesList";
import RuneForm from "./components/RuneForm";
import "./App.scss";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div>
      <RunesList />
      <RuneForm />
    </div>
  );
}

export default App;
