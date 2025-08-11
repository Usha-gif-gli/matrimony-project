import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import AddProfile from './pages/AddProfile';

const App: React.FC = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/add-profile" component={AddProfile} />
      </Switch>
    </Router>
  );
};

export default App;