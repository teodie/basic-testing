import * as React from 'react';
import { LoginForm } from './components/LoginForm';
import { SafeAreaView } from 'react-native-safe-area-context'
import { Home } from './components/Home';

const App = () => {
  const [user, setUser] = React.useState<string | null>(null);

  return (
    <SafeAreaView>
      {user == null ? <LoginForm onLoginSuccess={setUser} /> : <Home user={user} />}
    </SafeAreaView>
  );
};

export default App;
